"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_block_activitymodules_components_activitymodules_activitymodules_ts"],{

/***/ 6003
/*!****************************************************************************************!*\
  !*** ./src/addons/block/activitymodules/components/activitymodules/activitymodules.ts ***!
  \****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBlockActivityModulesComponent: () => (/* binding */ AddonBlockActivityModulesComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/services/module-delegate */ 37315);
/* harmony import */ var _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/block/classes/base-block-component */ 3484);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _addons_mod_constants__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @addons/mod/constants */ 16578);
/* harmony import */ var _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/course/services/course-module-helper */ 95384);
/* harmony import */ var _features_course_services_course_overview__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/course/services/course-overview */ 5248);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/mod-icon/mod-icon */ 32572);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;

















const _forTrack0 = ($index, $item) => $item.modName;
function AddonBlockActivityModulesComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonBlockActivityModulesComponent_For_7_Template_ion_item_click_0_listener() {
      const entry_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r2.gotoCoureListModType(entry_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "core-mod-icon", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const entry_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("modicon", entry_r2.icon)("modname", entry_r2.iconModName)("showAlt", false)("colorize", false)("isBranded", entry_r2.branded);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](entry_r2.name);
  }
}
/**
 * Component to render an "activity modules" block.
 */
class AddonBlockActivityModulesComponent extends _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_3__.CoreBlockBaseComponent {
  constructor() {
    super(...arguments);
    this.entries = [];
    this.fetchContentDefaultError = 'Error getting activity modules data.';
  }
  /**
   * Perform the invalidate content function.
   *
   * @returns Resolved when done.
   */
  invalidateContent() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.invalidateSections(_this.instanceId);
    })();
  }
  /**
   * Fetch the data to render the block.
   *
   * @returns Promise resolved when done.
   */
  fetchContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const sections = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getSections(_this2.getCourseId(), false, true);
      _this2.entries = [];
      const archetypes = {};
      const modIcons = {};
      let modFullNames = {};
      const brandedIcons = {};
      const modules = _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getSectionsModules(sections, {
        ignoreSection: section => !_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_7__.CoreCourseHelper.canUserViewSection(section),
        ignoreModule: module => !_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_7__.CoreCourseHelper.canUserViewModule(module) || !_features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_11__.CoreCourseModuleHelper.moduleHasView(module)
      });
      modules.forEach(mod => {
        if (archetypes[mod.modname] !== undefined) {
          return;
        }
        // Get the archetype of the module type.
        archetypes[mod.modname] = _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreCourseModuleDelegate.supportsFeature(mod.modname, "mod_archetype" /* ModFeature.MOD_ARCHETYPE */, 0 /* ModArchetype.OTHER */);
        // Get the full name of the module type.
        if (archetypes[mod.modname] === 1 /* ModArchetype.RESOURCE */) {
          // All resources are gathered in a single "Resources" option.
          if (!modFullNames[_addons_mod_constants__WEBPACK_IMPORTED_MODULE_10__.RESOURCE_ARCHETYPE_NAME]) {
            modFullNames[_addons_mod_constants__WEBPACK_IMPORTED_MODULE_10__.RESOURCE_ARCHETYPE_NAME] = _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.resources');
          }
        } else {
          modFullNames[mod.modname] = mod.modplural;
        }
        brandedIcons[mod.modname] = mod.branded;
        // If this is not a theme image, leave it undefined to avoid having specific activity icons.
        if (_static_url__WEBPACK_IMPORTED_MODULE_8__.CoreUrl.isThemeImageUrl(mod.modicon)) {
          modIcons[mod.modname] = mod.modicon;
        }
      });
      // Sort the modnames alphabetically.
      modFullNames = _static_object__WEBPACK_IMPORTED_MODULE_6__.CoreObject.sortValues(modFullNames);
      for (const modName in modFullNames) {
        const iconModName = modName === _addons_mod_constants__WEBPACK_IMPORTED_MODULE_10__.RESOURCE_ARCHETYPE_NAME ? 'page' : modName;
        const icon = yield _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreCourseModuleDelegate.getModuleIconSrc(iconModName, modIcons[iconModName]);
        _this2.entries.push({
          icon,
          iconModName,
          name: modFullNames[modName],
          modName,
          branded: brandedIcons[iconModName]
        });
      }
    })();
  }
  /**
   * Obtain the appropiate course id for the block.
   *
   * @returns Course id.
   */
  getCourseId() {
    if (this.contextLevel === "course" /* ContextLevel.COURSE */) {
      return this.instanceId;
    }
    return _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getCurrentSiteHomeId();
  }
  /**
   * Navigate to the activity list.
   *
   * @param entry Selected entry.
   */
  gotoCoureListModType(entry) {
    _features_course_services_course_overview__WEBPACK_IMPORTED_MODULE_12__.CoreCourseOverview.navigateToCourseOverview(this.getCourseId(), entry.modName, entry.name);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonBlockActivityModulesComponent_BaseFactory;
    return function AddonBlockActivityModulesComponent_Factory(__ngFactoryType__) {
      return (ɵAddonBlockActivityModulesComponent_BaseFactory || (ɵAddonBlockActivityModulesComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetInheritedFactory"](AddonBlockActivityModulesComponent)))(__ngFactoryType__ || AddonBlockActivityModulesComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: AddonBlockActivityModulesComponent,
    selectors: [["addon-block-activitymodules"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵInheritDefinitionFeature"]],
    decls: 8,
    vars: 6,
    consts: [[3, "sticky"], ["placeholderType", "column", "placeholderHeight", "48px", 3, "hideUntil", "placeholderLimit"], ["button", "", 1, "ion-text-wrap", 3, "detail"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["slot", "start", 3, "modicon", "modname", "showAlt", "colorize", "isBranded"]],
    template: function AddonBlockActivityModulesComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item-divider", 0)(1, "ion-label")(2, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrepeaterCreate"](6, AddonBlockActivityModulesComponent_For_7_Template, 4, 7, "ion-item", 2, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("sticky", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 4, "addon.block_activitymodules.pluginname"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hideUntil", ctx.loaded)("placeholderLimit", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrepeater"](ctx.entries);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_9__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonLabel, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_16__.CoreLoadingComponent, _core_components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_17__.CoreModIconComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   core-mod-icon[_ngcontent-%COMP%] {\n  --margin-vertical: 0px;\n  --margin-end: 12px;\n  --module-icon-size: 24px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvYmxvY2svYWN0aXZpdHltb2R1bGVzL2NvbXBvbmVudHMvYWN0aXZpdHltb2R1bGVzL2FjdGl2aXR5bW9kdWxlcy5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNJO0VBQ0ksc0JBQUE7RUFDQSxrQkFBQTtFQUNBLHdCQUFBO0FBQVIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgY29yZS1tb2QtaWNvbiB7XG4gICAgICAgIC0tbWFyZ2luLXZlcnRpY2FsOiAwcHg7XG4gICAgICAgIC0tbWFyZ2luLWVuZDogMTJweDtcbiAgICAgICAgLS1tb2R1bGUtaWNvbi1zaXplOiAyNHB4O1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_block_activitymodules_components_activitymodules_activitymodules_ts.js.map