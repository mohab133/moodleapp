"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_settings_pages_index_index_ts"],{

/***/ 21879
/*!************************************************************************!*\
  !*** ./src/core/features/settings/classes/settings-sections-source.ts ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSettingsSectionsSource: () => (/* binding */ CoreSettingsSectionsSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _features_sharedfiles_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/sharedfiles/constants */ 33984);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../constants */ 50395);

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




/**
 * Provides a collection of setting sections.
 */
class CoreSettingsSectionsSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  /**
   * @inheritdoc
   */
  loadPageItems() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const sections = [{
        name: 'core.settings.general',
        path: _constants__WEBPACK_IMPORTED_MODULE_4__.CORE_SETTINGS_GENERAL_PAGE_NAME,
        icon: 'fas-wrench'
      }, {
        name: 'core.settings.spaceusage',
        path: _constants__WEBPACK_IMPORTED_MODULE_4__.CORE_SETTINGS_SPACE_USAGE_PAGE_NAME,
        icon: 'fas-list-check'
      }, {
        name: 'core.settings.synchronization',
        path: _constants__WEBPACK_IMPORTED_MODULE_4__.CORE_SETTINGS_SYNC_PAGE_NAME,
        icon: "fas-rotate" /* CoreSyncIcon.SYNC */
      }];
      if (_services_platform__WEBPACK_IMPORTED_MODULE_3__.CorePlatform.isIOS()) {
        sections.push({
          name: 'core.sharedfiles.sharedfiles',
          path: `${_features_sharedfiles_constants__WEBPACK_IMPORTED_MODULE_2__.SHAREDFILES_PAGE_NAME}/list/root`,
          icon: 'fas-folder',
          params: {
            manage: true
          }
        });
      }
      sections.push({
        name: 'core.settings.about',
        path: _constants__WEBPACK_IMPORTED_MODULE_4__.CORE_SETTINGS_ABOUT_PAGE_NAME,
        icon: 'fas-id-card'
      });
      return {
        items: sections
      };
    })();
  }
  /**
   * @inheritdoc
   */
  getItemPath(section) {
    return section.path;
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams(section) {
    return section.params || {};
  }
}

/***/ },

/***/ 34470
/*!*********************************************************!*\
  !*** ./src/core/features/settings/pages/index/index.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSettingsIndexPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../components/split-view/split-view */ 29492);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _features_settings_classes_settings_sections_source__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/settings/classes/settings-sections-source */ 21879);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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













function CoreSettingsIndexPage_ion_item_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-item", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CoreSettingsIndexPage_ion_item_13_Template_ion_item_click_0_listener() {
      const section_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresetView"](ctx_r2.sections.select(section_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "ion-icon", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "ion-label", 6)(3, "p", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const section_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-current", ctx_r2.sections.getItemAriaCurrent(section_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("name", section_r2.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](5, 4, section_r2.name));
  }
}
class CoreSettingsIndexPage {
  constructor() {
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_2__.CoreSplitViewComponent);
    const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_5__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_features_settings_classes_settings_sections_source__WEBPACK_IMPORTED_MODULE_4__.CoreSettingsSectionsSource, []);
    this.sections = new _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_3__.CoreListItemsManager(source, CoreSettingsIndexPage);
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.sections.load();
      yield _this.sections.start(_this.splitView());
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.sections.destroy();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSettingsIndexPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSettingsIndexPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
    type: CoreSettingsIndexPage,
    selectors: [["page-core-settings-index"]],
    viewQuery: function CoreSettingsIndexPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_2__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryAdvance"]();
      }
    },
    decls: 14,
    vars: 7,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], ["button", "", 3, "detail", "click", 4, "ngFor", "ngForOf"], ["button", "", 3, "click", "detail"], ["slot", "start", "aria-hidden", "true", 3, "name"], [1, "ion-text-wrap"], [1, "item-heading"]],
    template: function CoreSettingsIndexPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](9, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "ion-content")(11, "core-split-view")(12, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](13, CoreSettingsIndexPage_ion_item_13_Template, 6, 6, "ion-item", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](4, 3, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](8, 5, "core.settings.appsettings"));
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.sections.items);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_9__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonBackButton, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_2__.CoreSplitViewComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_11__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_12__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_settings_pages_index_index_ts.js.map