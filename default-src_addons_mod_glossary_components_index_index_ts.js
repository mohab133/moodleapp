"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_glossary_components_index_index_ts"],{

/***/ 92010
/*!********************************************************************!*\
  !*** ./src/addons/mod/glossary/classes/glossary-entries-source.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModGlossaryEntriesSource: () => (/* binding */ AddonModGlossaryEntriesSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _services_glossary__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/glossary */ 21113);
/* harmony import */ var _services_glossary_offline__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/glossary-offline */ 20119);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../constants */ 59829);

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
 * Provides a collection of glossary entries.
 */
class AddonModGlossaryEntriesSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  constructor(courseId, cmId, glossaryPathPrefix) {
    super();
    this.isSearch = false;
    this.hasSearched = false;
    this.onlineEntries = [];
    this.offlineEntries = [];
    this.courseId = courseId;
    this.cmId = cmId;
    this.glossaryPathPrefix = glossaryPathPrefix;
  }
  /**
   * Type guard to infer entry objects.
   *
   * @param entry Item to check.
   * @returns Whether the item is an offline entry.
   */
  isOnlineEntry(entry) {
    return 'id' in entry;
  }
  /**
   * Type guard to infer entry objects.
   *
   * @param entry Item to check.
   * @returns Whether the item is an offline entry.
   */
  isOfflineEntry(entry) {
    return !this.isOnlineEntry(entry);
  }
  /**
   * @inheritdoc
   */
  getItemPath(entry) {
    if (this.isOfflineEntry(entry)) {
      return `${this.glossaryPathPrefix}entry/new-${entry.timecreated}`;
    }
    return `${this.glossaryPathPrefix}entry/${entry.id}`;
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams() {
    return {
      cmId: this.cmId,
      courseId: this.courseId
    };
  }
  /**
   * @inheritdoc
   */
  getPagesLoaded() {
    if (this.items === null) {
      return 0;
    }
    return Math.ceil(this.onlineEntries.length / this.getPageLength());
  }
  /**
   * Start searching.
   */
  startSearch() {
    this.isSearch = true;
    this.setDirty(true);
  }
  /**
   * Stop searching and restore unfiltered collection.
   *
   * @param cachedOnlineEntries Cached online entries.
   * @param hasMoreOnlineEntries Whether there were more online entries.
   */
  stopSearch(cachedOnlineEntries, hasMoreOnlineEntries) {
    if (!this.fetchMode) {
      return;
    }
    this.isSearch = false;
    this.hasSearched = false;
    this.onlineEntries = cachedOnlineEntries;
    this.hasMoreItems = hasMoreOnlineEntries;
    this.setDirty(true);
  }
  /**
   * Set search query.
   *
   * @param query Search query.
   */
  search(query) {
    if (!this.glossary) {
      return;
    }
    const glossaryId = this.glossary.id;
    this.fetchFunction = options => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.getEntriesBySearch(glossaryId, query, true, options);
    this.fetchInvalidate = () => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.invalidateEntriesBySearch(glossaryId, query, true);
    this.hasSearched = true;
    this.setDirty(true);
  }
  /**
   * Load glossary.
   */
  loadGlossary() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.glossary = yield _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.getGlossary(_this.courseId, _this.cmId);
    })();
  }
  /**
   * Invalidate glossary cache.
   *
   * @param invalidateGlossary Whether to invalidate the entire glossary or not
   */
  invalidateCache() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (invalidateGlossary = true) {
      yield Promise.all([_this2.fetchInvalidate && _this2.fetchInvalidate(), invalidateGlossary && _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.invalidateCourseGlossaries(_this2.courseId), invalidateGlossary && _this2.glossary && _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.invalidateCategories(_this2.glossary.id)]);
    }).apply(this, arguments);
  }
  /**
   * Change fetch mode.
   *
   * @param mode New mode.
   */
  switchMode(mode) {
    if (!this.glossary) {
      throw new Error('Can\'t switch entries mode without a glossary!');
    }
    const glossaryId = this.glossary.id;
    this.fetchMode = mode;
    this.isSearch = false;
    this.setDirty(true);
    switch (mode) {
      case 'author_all':
        // Browse by author.
        this.viewMode = 'author';
        this.fetchFunction = options => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.getEntriesByAuthor(glossaryId, options);
        this.fetchInvalidate = () => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.invalidateEntriesByAuthor(glossaryId);
        break;
      case 'cat_all':
        // Browse by category.
        this.viewMode = 'cat';
        this.fetchFunction = options => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.getEntriesByCategory(glossaryId, options);
        this.fetchInvalidate = () => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.invalidateEntriesByCategory(glossaryId);
        break;
      case 'newest_first':
        // Newest first.
        this.viewMode = 'date';
        this.fetchFunction = options => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.getEntriesByDate(glossaryId, 'CREATION', options);
        this.fetchInvalidate = () => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.invalidateEntriesByDate(glossaryId, 'CREATION');
        break;
      case 'recently_updated':
        // Recently updated.
        this.viewMode = 'date';
        this.fetchFunction = options => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.getEntriesByDate(glossaryId, 'UPDATE', options);
        this.fetchInvalidate = () => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.invalidateEntriesByDate(glossaryId, 'UPDATE');
        break;
      case 'letter_all':
      default:
        // Consider it is 'letter_all'.
        this.viewMode = 'letter';
        this.fetchMode = 'letter_all';
        this.fetchFunction = options => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.getEntriesByLetter(glossaryId, options);
        this.fetchInvalidate = () => _services_glossary__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossary.invalidateEntriesByLetter(glossaryId);
        break;
    }
  }
  /**
   * @inheritdoc
   */
  loadPageItems(page) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const glossary = _this3.glossary;
      const fetchFunction = _this3.fetchFunction;
      if (!glossary || !fetchFunction) {
        throw new Error('Can\'t load entries without glossary or fetch function');
      }
      const entries = [];
      if (page === 0) {
        const offlineEntries = yield _services_glossary_offline__WEBPACK_IMPORTED_MODULE_3__.AddonModGlossaryOffline.getGlossaryOfflineEntries(glossary.id);
        offlineEntries.sort((a, b) => a.concept.localeCompare(b.concept));
        entries.push(...offlineEntries);
      }
      const from = page * _this3.getPageLength();
      const pageEntries = yield fetchFunction({
        from,
        cmId: _this3.cmId
      });
      entries.push(...pageEntries.entries);
      return {
        items: entries,
        hasMoreItems: from + pageEntries.entries.length < pageEntries.count
      };
    })();
  }
  /**
   * @inheritdoc
   */
  getPageLength() {
    return _constants__WEBPACK_IMPORTED_MODULE_4__.ADDON_MOD_GLOSSARY_LIMIT_ENTRIES;
  }
  /**
   * @inheritdoc
   */
  setItems(entries, hasMoreItems) {
    this.onlineEntries = [];
    this.offlineEntries = [];
    entries.forEach(entry => {
      this.isOnlineEntry(entry) && this.onlineEntries.push(entry);
      this.isOfflineEntry(entry) && this.offlineEntries.push(entry);
    });
    super.setItems(entries, hasMoreItems);
  }
  /**
   * @inheritdoc
   */
  reset() {
    this.onlineEntries = [];
    this.offlineEntries = [];
    super.reset();
  }
}

/***/ },

/***/ 14198
/*!***********************************************************!*\
  !*** ./src/addons/mod/glossary/components/index/index.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModGlossaryIndexComponent: () => (/* binding */ AddonModGlossaryIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../core/components/split-view/split-view */ 29492);
/* harmony import */ var _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/course/classes/main-activity-component */ 69006);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/rating/services/rating */ 87326);
/* harmony import */ var _features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/rating/services/rating-offline */ 32440);
/* harmony import */ var _features_rating_services_rating_sync__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/rating/services/rating-sync */ 82308);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _classes_glossary_entries_source__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../classes/glossary-entries-source */ 92010);
/* harmony import */ var _services_glossary__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../services/glossary */ 21113);
/* harmony import */ var _services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../services/handlers/prefetch */ 88712);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../constants */ 59829);
/* harmony import */ var _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/overlays/popovers */ 24813);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _features_search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @features/search/components/search-box/search-box */ 75357);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../../core/components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_directives_fab__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../../core/directives/fab */ 19858);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;











































function AddonModGlossaryIndexComponent_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("click", function AddonModGlossaryIndexComponent_Conditional_1_Conditional_0_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.openModePicker($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelement"](2, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](1, 1, "addon.mod_glossary.browsemode"));
  }
}
function AddonModGlossaryIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditionalCreate"](0, AddonModGlossaryIndexComponent_Conditional_1_Conditional_0_Template, 3, 3, "ion-button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](1, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("click", function AddonModGlossaryIndexComponent_Conditional_1_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.toggleSearch());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelement"](3, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditional"](ctx_r2.glossary.browsemodes && ctx_r2.glossary.browsemodes.length > 1 ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](2, 2, "addon.mod_glossary.bysearch"));
  }
}
function AddonModGlossaryIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "ion-button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("click", function AddonModGlossaryIndexComponent_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelement"](2, "ion-icon", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModGlossaryIndexComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("action", function AddonModGlossaryIndexComponent_Conditional_3_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModGlossaryIndexComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "core-search-box", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("searchTextChange", function AddonModGlossaryIndexComponent_Conditional_8_Template_core_search_box_searchTextChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.search($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("searchArea", _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵinterpolate1"]("AddonModGlossary-", ctx_r2.module.id))("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](1, 5, "addon.mod_glossary.searchquery"))("autoFocus", true)("lengthCheck", 2);
  }
}
function AddonModGlossaryIndexComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "core-course-module-info", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("completionChanged", function AddonModGlossaryIndexComponent_Conditional_10_Template_core_course_module_info_completionChanged_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.onCompletionChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("module", ctx_r2.module)("description", ctx_r2.description)("component", ctx_r2.component)("componentId", ctx_r2.componentId)("courseId", ctx_r2.courseId)("hasDataToSync", ctx_r2.hasOffline);
  }
}
function AddonModGlossaryIndexComponent_Conditional_11_ion_item_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "ion-item", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("click", function AddonModGlossaryIndexComponent_Conditional_11_ion_item_6_Template_ion_item_click_0_listener() {
      const entry_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.entries.select(entry_r9));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](1, "ion-label")(2, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelement"](3, "ion-icon", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelement"](5, "core-format-text", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const entry_r9 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵattribute"]("aria-current", ctx_r2.entries.getItemAriaCurrent(entry_r9));
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](4, 7, "core.notsent"));
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("text", entry_r9.concept)("contextInstanceId", ctx_r2.glossary.coursemodule)("courseId", ctx_r2.courseId)("sanitize", true);
  }
}
function AddonModGlossaryIndexComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "ion-list", 7)(1, "ion-item-divider")(2, "ion-label")(3, "h2", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵtemplate"](6, AddonModGlossaryIndexComponent_Conditional_11_ion_item_6_Template, 6, 9, "ion-item", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](5, 2, "addon.mod_glossary.entriestobesynced"));
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("ngForOf", ctx_r2.entries.offlineEntries);
  }
}
function AddonModGlossaryIndexComponent_Conditional_12_ng_container_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "ion-item-divider")(1, "ion-label")(2, "h2", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const entry_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵtextInterpolate"](ctx_r2.getDivider(entry_r11));
  }
}
function AddonModGlossaryIndexComponent_Conditional_12_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditionalCreate"](1, AddonModGlossaryIndexComponent_Conditional_12_ng_container_1_Conditional_1_Template, 4, 1, "ion-item-divider");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](2, "ion-item", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("click", function AddonModGlossaryIndexComponent_Conditional_12_ng_container_1_Template_ion_item_click_2_listener() {
      const entry_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r10).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.entries.select(entry_r11));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](3, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelement"](4, "core-format-text", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const entry_r11 = ctx.$implicit;
    const index_r12 = ctx.index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditional"](ctx_r2.getDivider && ctx_r2.showDivider(entry_r11, ctx_r2.entries.onlineEntries[index_r12 - 1]) ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵattribute"]("aria-current", ctx_r2.entries.getItemAriaCurrent(entry_r11));
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("text", entry_r11.concept)("contextInstanceId", ctx_r2.glossary.coursemodule)("courseId", ctx_r2.courseId);
  }
}
function AddonModGlossaryIndexComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵtemplate"](1, AddonModGlossaryIndexComponent_Conditional_12_ng_container_1_Template, 5, 6, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("ngForOf", ctx_r2.entries.onlineEntries);
  }
}
function AddonModGlossaryIndexComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelement"](0, "core-empty-box", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](1, 2, "addon.mod_glossary.noentriesfound"));
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵattribute"]("role", ctx_r2.hasSearched ? "alert" : null);
  }
}
function AddonModGlossaryIndexComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "ion-fab", 11)(1, "ion-fab-button", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("click", function AddonModGlossaryIndexComponent_Conditional_16_Template_ion_fab_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.openNewEntry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelement"](3, "ion-icon", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](4, "span", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](2, 2, "addon.mod_glossary.addentry"));
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](6, 4, "addon.mod_glossary.addentry"));
  }
}
/**
 * Component that displays a glossary entry page.
 */
class AddonModGlossaryIndexComponent extends _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_8__.CoreCourseModuleMainActivityComponent {
  constructor() {
    super();
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__.CoreSplitViewComponent);
    this.component = _constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_GLOSSARY_COMPONENT_LEGACY;
    this.pluginName = 'glossary';
    this.canAdd = false;
    this.loadMoreError = false;
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_3__.ActivatedRoute);
    this.hasOfflineEntries = false;
    this.hasOfflineRatings = false;
    this.syncEventName = _constants__WEBPACK_IMPORTED_MODULE_22__.GLOSSARY_AUTO_SYNCED;
    this.fetchedEntriesCanLoadMore = false;
    this.fetchedEntries = [];
    this.checkCompletionAfterLog = false; // Use CoreListItemsManager log system instead.
    this.showDivider = () => false;
    this.loadingMessage = _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('core.loading');
    this.promisedEntries = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_6__.CorePromisedValue();
  }
  get entries() {
    return this.promisedEntries.value;
  }
  get glossary() {
    return this.entries?.getSource().glossary;
  }
  get isSearch() {
    return this.entries?.getSource().isSearch ?? false;
  }
  get hasSearched() {
    return this.entries?.getSource().hasSearched ?? false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _superprop_getNgOnInit().call(_this);
      // Initialize entries manager.
      const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_5__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_classes_glossary_entries_source__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossaryEntriesSource, [_this.courseId, _this.module.id, _this.courseContentsPage ? `${_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_GLOSSARY_PAGE_NAME}/` : '']);
      _this.promisedEntries.resolve(new AddonModGlossaryEntriesManager(source, _this));
      _this.sourceUnsubscribe = source.addListener({
        onItemsUpdated: items => {
          _this.hasOfflineEntries = !!items.find(item => source.isOfflineEntry(item));
          _this.hasOffline = _this.hasOfflineEntries || _this.hasOfflineRatings;
        }
      });
      // When an entry is added, we reload the data.
      _this.observers = [_static_events__WEBPACK_IMPORTED_MODULE_17__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_GLOSSARY_ENTRY_ADDED, ({
        glossaryId
      }) => {
        if (_this.glossary?.id !== glossaryId) {
          return;
        }
        // Check completion since it could be configured to complete once the user adds a new entry.
        _this.checkCompletion();
        _this.showLoadingAndRefresh(false);
      }), _static_events__WEBPACK_IMPORTED_MODULE_17__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_GLOSSARY_ENTRY_UPDATED, ({
        glossaryId
      }) => {
        if (_this.glossary?.id !== glossaryId) {
          return;
        }
        _this.showLoadingAndRefresh(false);
      }), _static_events__WEBPACK_IMPORTED_MODULE_17__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_GLOSSARY_ENTRY_DELETED, ({
        glossaryId
      }) => {
        if (_this.glossary?.id !== glossaryId) {
          return;
        }
        _this.showLoadingAndRefresh(false);
      })];
      // Listen for offline ratings saved and synced.
      _this.observers.push(_static_events__WEBPACK_IMPORTED_MODULE_17__.CoreEvents.on(_features_rating_services_rating__WEBPACK_IMPORTED_MODULE_10__.CoreRatingProvider.RATING_SAVED_EVENT, data => {
        if (_this.glossary && data.component === 'mod_glossary' && data.ratingArea === 'entry' && data.contextLevel === "module" /* ContextLevel.MODULE */ && data.instanceId == _this.glossary.coursemodule) {
          _this.hasOfflineRatings = true;
          _this.hasOffline = true;
        }
      }));
      _this.observers.push(_static_events__WEBPACK_IMPORTED_MODULE_17__.CoreEvents.on(_features_rating_services_rating_sync__WEBPACK_IMPORTED_MODULE_12__.CoreRatingSyncProvider.SYNCED_EVENT, data => {
        if (_this.glossary && data.component === 'mod_glossary' && data.ratingArea === 'entry' && data.contextLevel === "module" /* ContextLevel.MODULE */ && data.instanceId == _this.glossary.coursemodule) {
          _this.hasOfflineRatings = false;
          _this.hasOffline = _this.hasOfflineEntries;
        }
      }));
    })();
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const entries = yield _this2.promisedEntries;
      yield _this2.loadContent(false, true);
      yield entries.start(_this2.splitView());
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false, sync = false, showErrors = false) {
      const entries = yield _this3.promisedEntries;
      yield entries.getSource().loadGlossary();
      if (!_this3.glossary) {
        return;
      }
      _this3.description = _this3.glossary.intro || _this3.description;
      _this3.canAdd = !!_this3.glossary.canaddentry || false;
      _this3.dataRetrieved.emit(_this3.glossary);
      if (!entries.getSource().fetchMode) {
        _this3.switchMode('letter_all');
      }
      if (sync) {
        // Try to synchronize the glossary.
        yield _this3.syncActivity(showErrors);
      }
      const [hasOfflineRatings] = yield Promise.all([_features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_11__.CoreRatingOffline.hasRatings('mod_glossary', 'entry', "module" /* ContextLevel.MODULE */, _this3.glossary.coursemodule), refresh ? entries.reload() : entries.load()]);
      _this3.hasOfflineRatings = hasOfflineRatings;
      _this3.hasOffline = _this3.hasOfflineEntries || _this3.hasOfflineRatings;
      if (_this3.isSearch && _this3.logSearch) {
        _this3.logSearch();
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this4.entries?.getSource().invalidateCache();
    })();
  }
  /**
   * @inheritdoc
   */
  sync() {
    return _services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_20__.AddonModGlossaryPrefetchHandler.sync(this.module, this.courseId);
  }
  /**
   * Compares sync event data with current data to check if refresh content is needed.
   *
   * @param syncEventData Data receiven on sync observer.
   * @returns True if refresh is needed, false otherwise.
   */
  isRefreshSyncNeeded(syncEventData) {
    return !!this.glossary && syncEventData.glossaryId == this.glossary.id && syncEventData.userId == _services_sites__WEBPACK_IMPORTED_MODULE_14__.CoreSites.getCurrentSiteUserId();
  }
  /**
   * Change fetch mode.
   *
   * @param mode New mode.
   */
  switchMode(mode) {
    this.entries?.getSource().switchMode(mode);
    switch (mode) {
      case 'author_all':
        // Browse by author.
        this.getDivider = entry => entry.userfullname;
        this.showDivider = (entry, previous) => !previous || entry.userid != previous.userid;
        break;
      case 'cat_all':
        {
          // Browse by category.
          const getDivider = entry => entry.categoryname || '';
          this.getDivider = getDivider;
          this.showDivider = (entry, previous) => !previous || getDivider(entry) != getDivider(previous);
          break;
        }
      case 'newest_first':
        // Newest first.
        this.getDivider = undefined;
        this.showDivider = () => false;
        break;
      case 'recently_updated':
        // Recently updated.
        this.getDivider = undefined;
        this.showDivider = () => false;
        break;
      case 'letter_all':
      default:
        {
          // Consider it is 'letter_all'.
          const getDivider = entry => {
            // Try to get the first letter without HTML tags.
            const noTags = _static_text__WEBPACK_IMPORTED_MODULE_15__.CoreText.cleanTags(entry.concept);
            return (noTags || entry.concept).charAt(0).toUpperCase();
          };
          this.getDivider = getDivider;
          this.showDivider = (entry, previous) => !previous || getDivider(entry) != getDivider(previous);
          break;
        }
    }
  }
  /**
   * Convenience function to load more entries.
   *
   * @param infiniteComplete Infinite scroll complete function. Only used from core-infinite-loading.
   * @returns Promise resolved when done.
   */
  loadMoreEntries(infiniteComplete) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const entries = yield _this5.promisedEntries;
      try {
        _this5.loadMoreError = false;
        yield entries.load();
      } catch (error) {
        _this5.loadMoreError = true;
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_24__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('addon.mod_glossary.errorloadingentries')
        });
      } finally {
        infiniteComplete && infiniteComplete();
      }
    })();
  }
  /**
   * Show the mode picker menu.
   *
   * @param event Event.
   */
  openModePicker(event) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.glossary) {
        return;
      }
      const {
        AddonModGlossaryModePickerPopoverComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_glossary_components_mode-picker_mode-picker_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../mode-picker/mode-picker */ 3454));
      const entries = yield _this6.promisedEntries;
      const previousMode = entries.getSource().fetchMode;
      const newMode = yield _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_23__.CorePopovers.open({
        component: AddonModGlossaryModePickerPopoverComponent,
        componentProps: {
          browseModes: _this6.glossary.browsemodes,
          selectedMode: _this6.isSearch ? '' : previousMode
        },
        event
      });
      if (!newMode) {
        return;
      }
      if (newMode !== previousMode) {
        _this6.changeFetchMode(newMode);
        return;
      }
      if (_this6.isSearch) {
        _this6.toggleSearch();
        return;
      }
    })();
  }
  /**
   * Toggles between search and fetch mode.
   */
  toggleSearch() {
    if (!this.entries) {
      return;
    }
    if (this.isSearch) {
      const fetchMode = this.entries.getSource().fetchMode;
      fetchMode && this.switchMode(fetchMode);
      this.entries.getSource().stopSearch(this.fetchedEntries, this.fetchedEntriesCanLoadMore);
      return;
    }
    // Search for entries. The fetch function will be set when searching.
    this.fetchedEntries = this.entries.getSource().onlineEntries;
    this.fetchedEntriesCanLoadMore = !this.entries.completed;
    this.getDivider = undefined;
    this.showDivider = () => false;
    this.entries.reset();
    this.entries.getSource().startSearch();
  }
  /**
   * Change fetch mode.
   *
   * @param mode Mode.
   */
  changeFetchMode(mode) {
    this.loadingMessage = _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('core.loading');
    this.content?.scrollToTop();
    this.switchMode(mode);
    this.showLoading = true;
    this.loadContent();
  }
  /**
   * Opens new entry editor.
   */
  openNewEntry() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_GLOSSARY_PAGE_NAME}/${this.courseId}/${this.module.id}/entry/new`);
  }
  /**
   * Search entries.
   *
   * @param query Text entered on the search box.
   */
  search(query) {
    if (query.trim() === '') {
      this.toggleSearch();
      return;
    }
    this.loadingMessage = _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('core.searching');
    this.showLoading = true;
    this.logSearch = _static_time__WEBPACK_IMPORTED_MODULE_21__.CoreTime.once(() => this.performLogSearch(query));
    this.entries?.getSource().search(query);
    this.loadContent();
  }
  /**
   * Log search.
   *
   * @param query Text entered on the search box.
   */
  performLogSearch(query) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this7.analyticsLogEvent('mod_glossary_get_entries_by_search', {
        data: {
          mode: 'search',
          hook: query,
          fullsearch: 1
        }
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.observers?.forEach(observer => observer.off());
    this.sourceUnsubscribe?.call(null);
    this.entries?.destroy();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModGlossaryIndexComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModGlossaryIndexComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵdefineComponent"]({
    type: AddonModGlossaryIndexComponent,
    selectors: [["addon-mod-glossary-index"]],
    viewQuery: function AddonModGlossaryIndexComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵqueryAdvance"]();
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵInheritDefinitionFeature"]],
    decls: 17,
    vars: 20,
    consts: [["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "placeholder", "autoFocus", "lengthCheck", "searchArea"], [3, "hideUntil", "message"], [3, "module", "description", "component", "componentId", "courseId", "hasDataToSync"], [1, "addon-mod-glossary-index--offline-entries"], ["icon", "fas-list", 3, "message"], [3, "action", "enabled", "error"], ["collapsible-footer", "", 3, "hidden", "courseId", "currentModuleId"], ["slot", "fixed", "core-fab", "", "vertical", "bottom", "horizontal", "end"], ["fill", "clear", 3, "ariaLabel"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-magnifying-glass", "slot", "icon-only", "aria-hidden", "true"], ["name", "fas-sort", "slot", "icon-only", "aria-hidden", "true"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], [3, "searchTextChange", "placeholder", "autoFocus", "lengthCheck", "searchArea"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId", "hasDataToSync"], [1, "big"], ["button", "", 3, "detail", "click", 4, "ngFor", "ngForOf"], ["button", "", 3, "click", "detail"], [1, "addon-mod-glossary-index--offline-entry"], ["name", "fas-clock", 1, "ion-margin-end"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId", "sanitize"], [4, "ngFor", "ngForOf"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], [3, "click"], ["name", "fas-plus", "aria-hidden", "true"], [1, "sr-only"]],
    template: function AddonModGlossaryIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditionalCreate"](1, AddonModGlossaryIndexComponent_Conditional_1_Template, 4, 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditionalCreate"](2, AddonModGlossaryIndexComponent_Conditional_2_Template, 3, 3, "ion-button", 1)(3, AddonModGlossaryIndexComponent_Conditional_3_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](4, "core-split-view")(5, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("ionRefresh", function AddonModGlossaryIndexComponent_Template_ion_refresher_ionRefresh_5_listener($event) {
          return ctx.doRefresh($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelement"](6, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditionalCreate"](8, AddonModGlossaryIndexComponent_Conditional_8_Template, 2, 7, "core-search-box", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](9, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditionalCreate"](10, AddonModGlossaryIndexComponent_Conditional_10_Template, 1, 6, "core-course-module-info", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditionalCreate"](11, AddonModGlossaryIndexComponent_Conditional_11_Template, 7, 4, "ion-list", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditionalCreate"](12, AddonModGlossaryIndexComponent_Conditional_12_Template, 2, 1, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditionalCreate"](13, AddonModGlossaryIndexComponent_Conditional_13_Template, 2, 4, "core-empty-box", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementStart"](14, "core-infinite-loading", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵlistener"]("action", function AddonModGlossaryIndexComponent_Template_core_infinite_loading_action_14_listener($event) {
          return ctx.loadMoreEntries($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelement"](15, "core-course-module-navigation", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditionalCreate"](16, AddonModGlossaryIndexComponent_Conditional_16_Template, 7, 6, "ion-fab", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditional"](!ctx.showLoading && ctx.glossary ? 1 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditional"](!ctx.courseContentsPage ? 2 : 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("disabled", ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵpipeBind1"](7, 18, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditional"](ctx.isSearch ? 8 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("hideUntil", !ctx.showLoading)("message", ctx.loadingMessage);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditional"](!ctx.isSearch ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditional"](!ctx.isSearch && ctx.entries && ctx.entries.offlineEntries.length > 0 ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditional"](ctx.entries && ctx.entries.onlineEntries.length > 0 ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditional"]((!ctx.entries || !ctx.entries.hasEntries) && (!ctx.isSearch || ctx.hasSearched) ? 13 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("enabled", ctx.entries && !ctx.entries.completed && (!ctx.isSearch || ctx.hasSearched))("error", ctx.loadMoreError);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵproperty"]("hidden", ctx.showLoading)("courseId", ctx.courseId)("currentModuleId", ctx.module.id);
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_29__["ɵɵconditional"](ctx.canAdd && !ctx.showLoading ? 16 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_28__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_30__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_31__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_31__.IonFab, _ionic_angular__WEBPACK_IMPORTED_MODULE_31__.IonFabButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_31__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_31__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_31__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_31__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_31__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_31__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_31__.IonRefresherContent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_32__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_33__.CoreContextMenuItemComponent, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_34__.CoreEmptyBoxComponent, _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_35__.CoreInfiniteLoadingComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_36__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_37__.CoreNavBarButtonsComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__.CoreSplitViewComponent, _core_directives_fab__WEBPACK_IMPORTED_MODULE_38__.CoreFabDirective, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_39__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_40__.CoreFormatTextDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_41__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_42__.CoreUpdateNonReactiveAttributesDirective, _features_search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_27__.CoreSearchBoxComponent, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_26__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_25__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_43__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .addon-mod-glossary-index--offline-entries[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--stroke);\n}\n[_nghost-%COMP%]   .addon-mod-glossary-index--offline-entry[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-start;\n  align-items: center;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2dsb3NzYXJ5L2NvbXBvbmVudHMvaW5kZXgvaW5kZXguc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFFSTtFQUNJLHNDQUFBO0FBRFI7QUFJSTtFQUNJLGFBQUE7RUFDQSwyQkFBQTtFQUNBLG1CQUFBO0FBRlIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG5cbiAgICAuYWRkb24tbW9kLWdsb3NzYXJ5LWluZGV4LS1vZmZsaW5lLWVudHJpZXMge1xuICAgICAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgdmFyKC0tc3Ryb2tlKTtcbiAgICB9XG5cbiAgICAuYWRkb24tbW9kLWdsb3NzYXJ5LWluZGV4LS1vZmZsaW5lLWVudHJ5IHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAganVzdGlmeS1jb250ZW50OiBmbGV4LXN0YXJ0O1xuICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIH1cblxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
/**
 * Entries manager.
 */
_staticBlock();
class AddonModGlossaryEntriesManager extends _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_4__.CoreListItemsManager {
  constructor(source, page) {
    super(source, page.route.component);
    this.page = page;
  }
  get offlineEntries() {
    return this.getSource().offlineEntries;
  }
  get onlineEntries() {
    return this.getSource().onlineEntries;
  }
  /**
   * @inheritdoc
   */
  getDefaultItem() {
    return this.getSource().onlineEntries[0] || null;
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const glossary = _this8.getSource().glossary;
      const viewMode = _this8.getSource().viewMode;
      if (!glossary || !viewMode) {
        return;
      }
      try {
        yield _services_glossary__WEBPACK_IMPORTED_MODULE_19__.AddonModGlossary.logView(glossary.id, viewMode);
        _features_course_services_course__WEBPACK_IMPORTED_MODULE_9__.CoreCourse.checkModuleCompletion(_this8.page.courseId, _this8.page.module.completiondata);
      } catch {
        // Ignore errors.
      }
      _this8.page.analyticsLogEvent('mod_glossary_view_glossary', {
        data: {
          mode: viewMode
        }
      });
    })();
  }
  /**
   * Check whether there is any entry in the items.
   *
   * @returns Whether there is an entry.
   */
  get hasEntries() {
    return this.getSource().onlineEntries.length > 0 || this.getSource().offlineEntries.length > 0;
  }
}

/***/ },

/***/ 69006
/*!*********************************************************************!*\
  !*** ./src/core/features/course/classes/main-activity-component.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleMainActivityComponent: () => (/* binding */ CoreCourseModuleMainActivityComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _main_resource_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./main-resource-component */ 23063);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_course__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/course */ 44682);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../services/course-module-helper */ 95384);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);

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











/**
 * Template class to easily create CoreCourseModuleMainComponent of activities.
 */
class CoreCourseModuleMainActivityComponent extends _main_resource_component__WEBPACK_IMPORTED_MODULE_3__.CoreCourseModuleMainResourceComponent {
  constructor() {
    super(...arguments);
    this.moduleName = ''; // Translated module name. Calculated from pluginName.
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonContent);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _superprop_getNgOnInit().call(_this);
      _this.hasOffline = false;
      _this.moduleName = _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.translateModuleName(_this.pluginName || _this.moduleName || '');
      if (_this.syncEventName) {
        // Refresh data if this discussion is synchronized automatically.
        _this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_this.syncEventName, data => {
          _this.autoSyncEventReceived(data);
        }, _this.siteId);
      }
    })();
  }
  /**
   * Compares sync event data with current data to check if refresh content is needed.
   *
   * @param syncEventData Data received on sync observer.
   * @returns True if refresh is needed, false otherwise.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isRefreshSyncNeeded(syncEventData) {
    return false;
  }
  /**
   * An autosync event has been received, check if refresh is needed and update the view.
   *
   * @param syncEventData Data receiven on sync observer.
   */
  autoSyncEventReceived(syncEventData) {
    if (this.isRefreshSyncNeeded(syncEventData)) {
      // Refresh the data.
      this.showLoadingAndRefresh(false);
    }
  }
  /**
   * Perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  refreshContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      if (!_this2.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(Promise.all([_this2.invalidateContent(), _this2.showCompletion ? _services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.invalidateModule(_this2.module.id) : undefined]));
      yield _this2.loadContent(true, sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Show loading and perform the load content function.
   *
   * @param sync If the fetch needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  showLoadingAndFetch() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      _this3.showLoading = true;
      _this3.content?.scrollToTop();
      yield _this3.loadContent(false, sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Show loading and perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  showLoadingAndRefresh(sync = false, showErrors = false) {
    this.showLoading = true;
    this.content?.scrollToTop();
    return this.refreshContent(sync, showErrors);
  }
  /**
   * Download the component contents.
   *
   * @param refresh Whether we're refreshing data.
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Promise resolved when done.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  fetchContent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false, sync = false, showErrors = false) {
      return;
    }).apply(this, arguments);
  }
  /**
   * Loads the component contents and shows the corresponding error.
   *
   * @param refresh Whether we're refreshing data.
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Promise resolved when done.
   */
  loadContent(_x) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      if (!_this4.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      try {
        if (refresh && _this4.showCompletion) {
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_this4.fetchModule());
        }
        yield _this4.fetchContent(refresh, sync, showErrors);
        _this4.finishSuccessfulFetch();
      } catch (error) {
        if (!refresh && !_services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSite()?.isOfflineDisabled() && _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.isNotFoundError(error)) {
          // Module not found, retry without using cache.
          return yield _this4.refreshContent(sync);
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant(_this4.fetchContentDefaultError)
        });
      } finally {
        _this4.showLoading = false;
      }
    }).apply(this, arguments);
  }
  /**
   * Performs the sync of the activity.
   *
   * @returns Promise resolved when done.
   */
  sync() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return {
        updated: false,
        warnings: []
      };
    })();
  }
  /**
   * Checks if sync has updated data on the server.
   *
   * @param result Data returned on the sync function.
   * @returns If data has been updated or not.
   */
  hasSyncSucceed(result) {
    return result.updated;
  }
  /**
   * Tries to synchronize the activity.
   *
   * @param showErrors If show errors to the user of hide them.
   * @returns Promise resolved with true if sync hast updated data to the server, false otherwise.
   */
  syncActivity() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (showErrors = false) {
      try {
        const result = yield _this5.sync();
        if (result.warnings.length) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.show({
            message: result.warnings[0]
          });
        }
        return _this5.hasSyncSucceed(result);
      } catch (error) {
        if (showErrors) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.errorsync')
          });
        }
        return false;
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.syncObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreCourseModuleMainActivityComponent_BaseFactory;
    return function CoreCourseModuleMainActivityComponent_Factory(__ngFactoryType__) {
      return (ɵCoreCourseModuleMainActivityComponent_BaseFactory || (ɵCoreCourseModuleMainActivityComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetInheritedFactory"](CoreCourseModuleMainActivityComponent)))(__ngFactoryType__ || CoreCourseModuleMainActivityComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: CoreCourseModuleMainActivityComponent,
    selectors: [["ng-component"]],
    inputs: {
      group: "group"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵInheritDefinitionFeature"]],
    decls: 0,
    vars: 0,
    template: function CoreCourseModuleMainActivityComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_glossary_components_index_index_ts.js.map