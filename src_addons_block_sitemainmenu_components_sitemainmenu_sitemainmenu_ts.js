"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_block_sitemainmenu_components_sitemainmenu_sitemainmenu_ts"],{

/***/ 77820
/*!*******************************************************************************!*\
  !*** ./src/addons/block/sitemainmenu/components/sitemainmenu/sitemainmenu.ts ***!
  \*******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBlockSiteMainMenuComponent: () => (/* binding */ AddonBlockSiteMainMenuComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _features_sitehome_services_sitehome__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/sitehome/services/sitehome */ 70526);
/* harmony import */ var _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/course/services/module-prefetch-delegate */ 8979);
/* harmony import */ var _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/block/classes/base-block-component */ 3484);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_components_module_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/course/components/module/module */ 98054);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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














const _forTrack0 = ($index, $item) => $item.id;
function AddonBlockSiteMainMenuComponent_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 3)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const block_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", block_r1.summary)("contextInstanceId", ctx_r1.siteHomeId());
  }
}
function AddonBlockSiteMainMenuComponent_Conditional_6_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "core-course-module", 5);
  }
  if (rf & 2) {
    const modOrSubsection_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("module", modOrSubsection_r3)("section", ctx_r1.mainMenuBlock);
  }
}
function AddonBlockSiteMainMenuComponent_Conditional_6_For_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, AddonBlockSiteMainMenuComponent_Conditional_6_For_3_Conditional_0_Template, 1, 2, "core-course-module", 5);
  }
  if (rf & 2) {
    const modOrSubsection_r3 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.isModule(modOrSubsection_r3) ? 0 : -1);
  }
}
function AddonBlockSiteMainMenuComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-list", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](1, AddonBlockSiteMainMenuComponent_Conditional_6_Conditional_1_Template, 3, 2, "ion-item", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeaterCreate"](2, AddonBlockSiteMainMenuComponent_Conditional_6_For_3_Template, 1, 1, null, null, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const block_r1 = ctx;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](block_r1.summary ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeater"](block_r1.contents);
  }
}
/**
 * Component to render a site main menu block.
 */
class AddonBlockSiteMainMenuComponent extends _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_7__.CoreBlockBaseComponent {
  constructor() {
    super(...arguments);
    this.mainMenuBlock = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "mainMenuBlock"
    }] : []));
    this.siteHomeId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(_services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteHomeId(), ...(ngDevMode ? [{
      debugName: "siteHomeId"
    }] : []));
    this.isModule = _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.sectionContentIsModule;
    this.fetchContentDefaultError = 'Error getting main menu data.';
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const siteHomeId = _this.siteHomeId();
      const mainMenuBlock = _this.mainMenuBlock();
      const promises = [];
      promises.push(_features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.invalidateSections(siteHomeId));
      promises.push(_features_sitehome_services_sitehome__WEBPACK_IMPORTED_MODULE_5__.CoreSiteHome.invalidateNewsForum(siteHomeId));
      if (mainMenuBlock?.contents.length) {
        // Invalidate modules prefetch data.
        promises.push(_features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_6__.CoreCourseModulePrefetchDelegate.invalidateModules(_features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.getSectionsModules([mainMenuBlock]), siteHomeId));
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const siteHomeId = _this2.siteHomeId();
      const sections = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.getSections(siteHomeId, false, true);
      const mainMenuBlock = sections.find(section => section.section === 0);
      if (!mainMenuBlock) {
        return;
      }
      const result = yield _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_4__.CoreCourseHelper.addHandlerDataForModules([mainMenuBlock], siteHomeId, undefined, undefined, true);
      _this2.mainMenuBlock.set(result.sections[0]);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonBlockSiteMainMenuComponent_BaseFactory;
    return function AddonBlockSiteMainMenuComponent_Factory(__ngFactoryType__) {
      return (ɵAddonBlockSiteMainMenuComponent_BaseFactory || (ɵAddonBlockSiteMainMenuComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetInheritedFactory"](AddonBlockSiteMainMenuComponent)))(__ngFactoryType__ || AddonBlockSiteMainMenuComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: AddonBlockSiteMainMenuComponent,
    selectors: [["addon-block-sitemainmenu"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵInheritDefinitionFeature"]],
    decls: 7,
    vars: 7,
    consts: [[3, "sticky"], ["placeholderType", "column", "placeholderHeight", "48px", 3, "hideUntil", "placeholderLimit"], [1, "core-course-module-list-wrapper", "list-item-limited-width"], [1, "ion-text-wrap"], ["contextLevel", "course", 3, "text", "contextInstanceId"], [3, "module", "section"]],
    template: function AddonBlockSiteMainMenuComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item-divider", 0)(1, "ion-label")(2, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](6, AddonBlockSiteMainMenuComponent_Conditional_6_Template, 4, 1, "ion-list", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        let tmp_4_0;
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("sticky", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 5, "addon.block_sitemainmenu.pluginname"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("hideUntil", ctx.loaded)("placeholderLimit", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"]((tmp_4_0 = ctx.mainMenuBlock()) ? 6 : -1, tmp_4_0);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_8__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonList, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__.CoreLoadingComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_13__.CoreFormatTextDirective, _features_course_components_module_module__WEBPACK_IMPORTED_MODULE_9__.CoreCourseModuleComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_block_sitemainmenu_components_sitemainmenu_sitemainmenu_ts.js.map