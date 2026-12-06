"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_glossary_pages_entry_entry_ts-src_core_classes_items-management_routed-items-m-cbf5d9"],{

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

/***/ 12832
/*!******************************************************!*\
  !*** ./src/addons/mod/glossary/pages/entry/entry.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModGlossaryEntryPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_mod_glossary_services_glossary_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/mod/glossary/services/glossary-helper */ 18674);
/* harmony import */ var _addons_mod_glossary_services_glossary_offline__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/mod/glossary/services/glossary-offline */ 20119);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @classes/items-management/swipe-navigation-items-manager */ 52266);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @components/split-view/split-view */ 29492);
/* harmony import */ var _features_comments_components_comments_comments__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/comments/components/comments/comments */ 81879);
/* harmony import */ var _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/comments/services/comments */ 54638);
/* harmony import */ var _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/tag/services/tag */ 41094);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _classes_glossary_entries_source__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../classes/glossary-entries-source */ 92010);
/* harmony import */ var _services_glossary__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../services/glossary */ 21113);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../constants */ 59829);
/* harmony import */ var _features_course_pages_contents_contents__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @features/course/pages/contents/contents */ 28643);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_tag_components_list_list__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @features/tag/components/list/list */ 25367);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_rating_components_rate_rate__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @features/rating/components/rate/rate */ 76990);
/* harmony import */ var _features_rating_components_aggregate_aggregate__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @features/rating/components/aggregate/aggregate */ 55608);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_file_file__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/components/file/file */ 6128);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_local_file_local_file__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/components/local-file/local-file */ 50016);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../../core/directives/swipe-navigation */ 28988);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _core_directives_reading_mode__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ../../../../../core/directives/reading-mode */ 61307);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_date_day_or_time__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ../../../../../core/pipes/date-day-or-time */ 2423);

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












































const _c0 = a0 => ({
  $a: a0
});
function AddonModGlossaryEntryPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](1, "core-format-text", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("text", ctx_r0.entry.concept)("contextInstanceId", ctx_r0.componentId)("courseId", ctx_r0.courseId)("sanitize", !ctx_r0.onlineEntry);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "core-alert-card", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](2, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind2"](2, 3, "core.hasdatatosync", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpureFunction1"](6, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](1, 1, "addon.mod_glossary.entry"))));
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](ctx_r0.onlineEntry.userfullname);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-note", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](2, "coreDateDayOrTime");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](2, 1, ctx_r0.onlineEntry.timemodified));
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](1, "core-user-avatar", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](4, "core-format-text", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](5, AddonModGlossaryEntryPage_Conditional_13_Conditional_2_Conditional_5_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](6, AddonModGlossaryEntryPage_Conditional_13_Conditional_2_Conditional_6_Template, 3, 3, "ion-note", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("user", ctx_r0.entry)("courseId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("text", ctx_r0.entry.concept)("contextInstanceId", ctx_r0.componentId)("courseId", ctx_r0.courseId)("sanitize", !ctx_r0.onlineEntry);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.onlineEntry ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.showDate && ctx_r0.onlineEntry ? 6 : -1);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-note", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](2, "coreDateDayOrTime");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](2, 1, ctx_r0.onlineEntry.timemodified));
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-item", 10)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](3, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](4, AddonModGlossaryEntryPage_Conditional_13_Conditional_3_Conditional_4_Template, 3, 3, "ion-note", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("text", ctx_r0.entry.concept)("contextInstanceId", ctx_r0.componentId)("sanitize", !ctx_r0.onlineEntry);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.showDate && ctx_r0.onlineEntry ? 4 : -1);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_7_core_file_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "core-file", 17);
  }
  if (rf & 2) {
    const file_r2 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("file", file_r2)("component", ctx_r0.component)("componentId", ctx_r0.componentId);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtemplate"](1, AddonModGlossaryEntryPage_Conditional_13_Conditional_7_core_file_1_Template, 1, 3, "core-file", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ngForOf", ctx_r0.onlineEntry.attachments);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_8_core_file_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "core-file", 17);
  }
  if (rf & 2) {
    const file_r3 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("file", file_r3)("component", ctx_r0.component)("componentId", ctx_r0.componentId);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtemplate"](1, AddonModGlossaryEntryPage_Conditional_13_Conditional_8_core_file_1_Template, 1, 3, "core-file", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ngForOf", ctx_r0.offlineEntry.attachments.online);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_9_core_local_file_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "core-local-file", 19);
  }
  if (rf & 2) {
    const file_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("file", file_r4);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtemplate"](1, AddonModGlossaryEntryPage_Conditional_13_Conditional_9_core_local_file_1_Template, 1, 1, "core-local-file", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ngForOf", ctx_r0.offlineEntryFiles);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-item", 10)(1, "ion-label")(2, "div", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](5, "core-tag-list", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](4, 2, "core.tag.tags"), ":");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("tags", ctx_r0.onlineEntry.tags);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("click", function AddonModGlossaryEntryPage_Conditional_13_Conditional_11_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.deleteEntry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](2, "ion-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](1, 1, "addon.mod_glossary.deleteentry"));
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-button", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("click", function AddonModGlossaryEntryPage_Conditional_13_Conditional_11_Conditional_3_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.editEntry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](2, "ion-icon", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](1, 1, "addon.mod_glossary.editentry"));
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-item")(1, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](2, AddonModGlossaryEntryPage_Conditional_13_Conditional_11_Conditional_2_Template, 3, 3, "ion-button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](3, AddonModGlossaryEntryPage_Conditional_13_Conditional_11_Conditional_3_Template, 3, 3, "ion-button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.canDelete ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.canEdit ? 3 : -1);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-item", 10)(1, "ion-label")(2, "p")(3, "em");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](5, 1, "addon.mod_glossary.entrypendingapproval"));
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "core-comments", 12);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("instanceId", ctx_r0.glossary.coursemodule)("itemId", ctx_r0.onlineEntry.id)("courseId", ctx_r0.glossary.course)("showItem", true)("title", ctx_r0.entry.concept);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "core-rating-rate", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("onUpdate", function AddonModGlossaryEntryPage_Conditional_13_Conditional_14_Template_core_rating_rate_onUpdate_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.ratingUpdated());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](1, "core-rating-aggregate", 28);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ratingInfo", ctx_r0.ratingInfo)("instanceId", ctx_r0.glossary.coursemodule)("itemId", ctx_r0.onlineEntry.id)("itemSetId", 0)("courseId", ctx_r0.glossary.course)("aggregateMethod", ctx_r0.glossary.assessed)("scaleId", ctx_r0.glossary.scale)("userId", ctx_r0.entry.userid);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ratingInfo", ctx_r0.ratingInfo)("instanceId", ctx_r0.glossary.coursemodule)("itemId", ctx_r0.onlineEntry.id)("courseId", ctx_r0.glossary.course)("aggregateMethod", ctx_r0.glossary.assessed)("scaleId", ctx_r0.glossary.scale);
  }
}
function AddonModGlossaryEntryPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](0, AddonModGlossaryEntryPage_Conditional_13_Conditional_0_Template, 3, 8, "core-alert-card", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](1, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](2, AddonModGlossaryEntryPage_Conditional_13_Conditional_2_Template, 7, 8, "ion-item", 10)(3, AddonModGlossaryEntryPage_Conditional_13_Conditional_3_Template, 5, 4, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](4, "ion-item", 10)(5, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](6, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](7, AddonModGlossaryEntryPage_Conditional_13_Conditional_7_Template, 2, 1, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](8, AddonModGlossaryEntryPage_Conditional_13_Conditional_8_Template, 2, 1, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](9, AddonModGlossaryEntryPage_Conditional_13_Conditional_9_Template, 2, 1, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](10, AddonModGlossaryEntryPage_Conditional_13_Conditional_10_Template, 6, 4, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](11, AddonModGlossaryEntryPage_Conditional_13_Conditional_11_Template, 4, 2, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](12, AddonModGlossaryEntryPage_Conditional_13_Conditional_12_Template, 6, 3, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](13, AddonModGlossaryEntryPage_Conditional_13_Conditional_13_Template, 1, 5, "core-comments", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](14, AddonModGlossaryEntryPage_Conditional_13_Conditional_14_Template, 2, 14);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.offlineEntry ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.showAuthor ? 2 : 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.entry.definition)("contextInstanceId", ctx_r0.componentId)("courseId", ctx_r0.courseId)("sanitize", !ctx_r0.onlineEntry);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.onlineEntry && ctx_r0.onlineEntry.attachment ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.offlineEntry && ctx_r0.offlineEntry.attachments ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.offlineEntry && ctx_r0.offlineEntryFiles ? 9 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.onlineEntry && ctx_r0.tagsEnabled && ctx_r0.entry && ctx_r0.onlineEntry.tags && ctx_r0.onlineEntry.tags.length > 0 ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.canDelete || ctx_r0.canEdit ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.onlineEntry && !ctx_r0.onlineEntry.approved ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.glossary && ctx_r0.glossary.allowcomments && ctx_r0.onlineEntry && ctx_r0.onlineEntry.id > 0 && ctx_r0.commentsEnabled ? 13 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.glossary && ctx_r0.ratingInfo && ctx_r0.onlineEntry ? 14 : -1);
  }
}
function AddonModGlossaryEntryPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "core-alert-card", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](1, 1, "addon.mod_glossary.errorloadingentry"));
  }
}
/**
 * Page that displays a glossary entry.
 */
class AddonModGlossaryEntryPage {
  constructor() {
    var _this = this;
    this.comments = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.viewChild)(_features_comments_components_comments_comments__WEBPACK_IMPORTED_MODULE_9__.CoreCommentsCommentsComponent, ...(ngDevMode ? [{
      debugName: "comments"
    }] : []));
    this.component = _constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_GLOSSARY_COMPONENT_LEGACY;
    this.loaded = false;
    this.showAuthor = false;
    this.showDate = false;
    this.tagsEnabled = false;
    this.canEdit = false;
    this.canDelete = false;
    this.commentsEnabled = false;
    this.splitView = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_8__.CoreSplitViewComponent, {
      optional: true
    });
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute);
    this.courseContentsPage = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_features_course_pages_contents_contents__WEBPACK_IMPORTED_MODULE_22__["default"], {
      optional: true
    });
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_19__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.onlineEntry || !_this.glossary || !_this.componentId) {
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.logEntryView(_this.onlineEntry.id, _this.componentId));
      _this.analyticsLogEvent('mod_glossary_get_entry_by_id', `/mod/glossary/showentry.php?eid=${_this.onlineEntry.id}`);
    }));
  }
  get entry() {
    return this.onlineEntry ?? this.offlineEntry;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let onlineEntryId = null;
      let offlineEntryTimeCreated = null;
      try {
        _this2.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        _this2.tagsEnabled = _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_11__.CoreTag.areTagsAvailableInSite();
        _this2.commentsEnabled = _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_10__.CoreComments.areCommentsEnabledInSite();
        _this2.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.getRequiredRouteNumberParam('cmId');
        _this2.entrySlug = _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.getRequiredRouteParam('entrySlug');
        const routeData = _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.getRouteData(_this2.route);
        const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_6__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_classes_glossary_entries_source__WEBPACK_IMPORTED_MODULE_17__.AddonModGlossaryEntriesSource, [_this2.courseId, _this2.cmId, routeData.glossaryPathPrefix ?? '']);
        _this2.entries = new AddonModGlossaryEntryEntriesSwipeManager(source);
        yield _this2.entries.start();
        if (_this2.entrySlug.startsWith('new-')) {
          offlineEntryTimeCreated = Number(_this2.entrySlug.slice(4));
        } else {
          onlineEntryId = Number(_this2.entrySlug);
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error);
        _this2.goBack();
        return;
      }
      _this2.entryUpdatedObserver = _static_events__WEBPACK_IMPORTED_MODULE_16__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_GLOSSARY_ENTRY_UPDATED, data => {
        if (data.glossaryId !== _this2.glossary?.id) {
          return;
        }
        if (_this2.onlineEntry && _this2.onlineEntry.id === data.entryId || _this2.offlineEntry && _this2.offlineEntry.timecreated === data.timecreated) {
          _this2.doRefresh();
        }
      });
      try {
        if (onlineEntryId) {
          yield _this2.loadOnlineEntry(onlineEntryId);
        } else if (offlineEntryTimeCreated) {
          yield _this2.loadOfflineEntry(offlineEntryTimeCreated);
        }
      } finally {
        _this2.loaded = true;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.entries.destroy();
    this.entryUpdatedObserver?.off();
  }
  /**
   * Edit entry.
   */
  editEntry() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_GLOSSARY_PAGE_NAME}/${_this3.courseId}/${_this3.cmId}/entry/${_this3.entrySlug}/edit`);
    })();
  }
  /**
   * Delete entry.
   */
  deleteEntry() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Log analytics even if the user cancels for consistency with LMS.
      _this4.analyticsLogEvent('mod_glossary_delete_entry', `/mod/glossary/deleteentry.php?id=${_this4.glossary?.id}&mode=delete&entry=${_this4.onlineEntry?.id}`);
      const glossaryId = _this4.glossary?.id;
      const cancelled = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.promiseFails(_services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.confirm(_singletons__WEBPACK_IMPORTED_MODULE_15__.Translate.instant('addon.mod_glossary.areyousuredelete')));
      if (!glossaryId || cancelled) {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_24__.CoreLoadings.show();
      try {
        if (_this4.onlineEntry) {
          const entryId = _this4.onlineEntry.id;
          yield _services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.deleteEntry(glossaryId, entryId);
          yield Promise.all([_static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.invalidateEntry(entryId)), _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.invalidateEntriesByLetter(glossaryId)), _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.invalidateEntriesByAuthor(glossaryId)), _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.invalidateEntriesByCategory(glossaryId)), _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.invalidateEntriesByDate(glossaryId, 'CREATION')), _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.invalidateEntriesByDate(glossaryId, 'UPDATE')), _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_this4.entries.getSource().invalidateCache(false))]);
        } else if (_this4.offlineEntry) {
          const concept = _this4.offlineEntry.concept;
          const timecreated = _this4.offlineEntry.timecreated;
          yield _addons_mod_glossary_services_glossary_offline__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossaryOffline.deleteOfflineEntry(glossaryId, timecreated);
          yield _addons_mod_glossary_services_glossary_helper__WEBPACK_IMPORTED_MODULE_1__.AddonModGlossaryHelper.deleteStoredFiles(glossaryId, concept, timecreated);
        }
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_23__.CoreToasts.show({
          message: 'addon.mod_glossary.entrydeleted',
          translateMessage: true,
          duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_23__.ToastDuration.LONG
        });
        yield _this4.goBack();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_15__.Translate.instant('addon.mod_glossary.errordeleting')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   * @returns Promise resolved when done.
   */
  doRefresh(refresher) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const comments = _this5.comments();
      if (_this5.onlineEntry && _this5.glossary?.allowcomments && _this5.onlineEntry.id > 0 && _this5.commentsEnabled && comments) {
        // Refresh comments asynchronously (without blocking the current promise).
        _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(comments.doRefresh());
      }
      try {
        if (_this5.onlineEntry) {
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.invalidateEntry(_this5.onlineEntry.id));
          yield _this5.loadOnlineEntry(_this5.onlineEntry.id);
        } else if (_this5.offlineEntry) {
          const timecreated = Number(_this5.entrySlug.slice(4));
          yield _this5.loadOfflineEntry(timecreated);
        }
      } finally {
        refresher?.complete();
      }
    })();
  }
  /**
   * Load online entry data.
   *
   * @param entryId Entry ID.
   */
  loadOnlineEntry(entryId) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const isOnline = _services_network__WEBPACK_IMPORTED_MODULE_13__.CoreNetwork.isOnline();
        const result = yield _services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.getEntry(entryId);
        const canDeleteEntries = isOnline && (yield _services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.canDeleteEntries());
        const canUpdateEntries = isOnline && (yield _services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.canUpdateEntries());
        _this6.onlineEntry = result.entry;
        _this6.ratingInfo = result.ratinginfo;
        _this6.canDelete = canDeleteEntries && !!result.permissions?.candelete;
        _this6.canEdit = canUpdateEntries && !!result.permissions?.canupdate;
        yield _this6.loadGlossary();
        _this6.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_15__.Translate.instant('addon.mod_glossary.errorloadingentry')
        });
      }
    })();
  }
  /**
   * Load offline entry data.
   *
   * @param timecreated Entry Timecreated.
   */
  loadOfflineEntry(timecreated) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const glossary = yield _this7.loadGlossary();
        _this7.offlineEntry = yield _addons_mod_glossary_services_glossary_offline__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossaryOffline.getOfflineEntry(glossary.id, timecreated);
        _this7.offlineEntryFiles = _this7.offlineEntry.attachments && _this7.offlineEntry.attachments.offline > 0 ? yield _addons_mod_glossary_services_glossary_helper__WEBPACK_IMPORTED_MODULE_1__.AddonModGlossaryHelper.getStoredFiles(glossary.id, _this7.offlineEntry.concept, timecreated) : undefined;
        _this7.canEdit = true;
        _this7.canDelete = true;
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_15__.Translate.instant('addon.mod_glossary.errorloadingentry')
        });
      }
    })();
  }
  /**
   * Load glossary data.
   *
   * @returns Glossary.
   */
  loadGlossary() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this8.glossary) {
        return _this8.glossary;
      }
      _this8.glossary = yield _services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.getGlossary(_this8.courseId, _this8.cmId);
      _this8.componentId = _this8.glossary.coursemodule;
      switch (_this8.glossary.displayformat) {
        case 'fullwithauthor':
        case 'encyclopedia':
          _this8.showAuthor = true;
          _this8.showDate = true;
          break;
        case 'fullwithoutauthor':
          _this8.showAuthor = false;
          _this8.showDate = true;
          break;
        default:
          // Default, and faq, simple, entrylist, continuous.
          _this8.showAuthor = false;
          _this8.showDate = false;
      }
      return _this8.glossary;
    })();
  }
  /**
   * Function called when rating is updated online.
   */
  ratingUpdated() {
    if (!this.onlineEntry) {
      return;
    }
    _services_glossary__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossary.invalidateEntry(this.onlineEntry.id);
  }
  /**
   * Log analytics event.
   *
   * @param wsName WS name.
   * @param url URL.
   */
  analyticsLogEvent(wsName, url) {
    if (!this.onlineEntry || !this.glossary) {
      return;
    }
    _services_analytics__WEBPACK_IMPORTED_MODULE_20__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_20__.CoreAnalyticsEventType.VIEW_ITEM,
      ws: wsName,
      name: this.onlineEntry.concept,
      data: {
        id: this.onlineEntry.id,
        glossaryid: this.glossary.id,
        category: 'glossary'
      },
      url
    });
  }
  /**
   * Helper function to go back.
   */
  goBack() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this9.splitView?.outletActivated) {
        yield _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.navigate((_this9.courseContentsPage ? '../' : '') + '../../');
      } else {
        yield _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.back();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModGlossaryEntryPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModGlossaryEntryPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵdefineComponent"]({
    type: AddonModGlossaryEntryPage,
    selectors: [["page-addon-mod-glossary-entry"]],
    viewQuery: function AddonModGlossaryEntryPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵviewQuerySignal"](ctx.comments, _features_comments_components_comments_comments__WEBPACK_IMPORTED_MODULE_9__.CoreCommentsCommentsComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵqueryAdvance"]();
      }
    },
    decls: 15,
    vars: 13,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], [1, "limited-width", 3, "core-swipe-navigation"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], ["type", "warning", 3, "message"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId", "sanitize"], ["core-reading-mode", ""], [1, "ion-text-wrap"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId", "sanitize"], ["contextLevel", "module", "component", "mod_glossary", "area", "glossary_entry", 3, "instanceId", "itemId", "courseId", "showItem", "title"], ["slot", "start", 3, "user", "courseId"], [1, "item-heading"], ["contextLevel", "module", 3, "text", "contextInstanceId", "sanitize"], [3, "file", "component", "componentId", 4, "ngFor", "ngForOf"], [3, "file", "component", "componentId"], [3, "file", 4, "ngFor", "ngForOf"], [3, "file"], [3, "tags"], ["fill", "clear", "color", "danger", 3, "ariaLabel"], ["fill", "clear", 3, "ariaLabel"], ["fill", "clear", "color", "danger", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-trash", "aria-hidden", "true"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-pen", "aria-hidden", "true"], ["contextLevel", "module", 3, "onUpdate", "ratingInfo", "instanceId", "itemId", "itemSetId", "courseId", "aggregateMethod", "scaleId", "userId"], ["contextLevel", "module", 3, "ratingInfo", "instanceId", "itemId", "courseId", "aggregateMethod", "scaleId"]],
    template: function AddonModGlossaryEntryPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](6, AddonModGlossaryEntryPage_Conditional_6_Template, 2, 4, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](7, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](8, "ion-content", 3)(9, "ion-refresher", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("ionRefresh", function AddonModGlossaryEntryPage_Template_ion_refresher_ionRefresh_9_listener($event) {
          return ctx.doRefresh($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](10, "ion-refresher-content", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](11, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](12, "core-loading", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](13, AddonModGlossaryEntryPage_Conditional_13_Template, 15, 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](14, AddonModGlossaryEntryPage_Conditional_14_Template, 2, 3, "core-alert-card", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.entry ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("core-swipe-navigation", ctx.entries);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](11, 11, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.entry && ctx.loaded ? 13 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](!ctx.entry ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_27__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_31__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonNote, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonBackButton, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_33__.CoreAlertCardComponent, _core_components_file_file__WEBPACK_IMPORTED_MODULE_34__.CoreFileComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_35__.CoreLoadingComponent, _core_components_local_file_local_file__WEBPACK_IMPORTED_MODULE_36__.CoreLocalFileComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_37__.CoreUserAvatarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_38__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_39__.CoreFormatTextDirective, _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_40__.CoreSwipeNavigationDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_41__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_42__.CoreUpdateNonReactiveAttributesDirective, _core_directives_reading_mode__WEBPACK_IMPORTED_MODULE_43__.CoreReadingModeDirective, _features_tag_components_list_list__WEBPACK_IMPORTED_MODULE_26__.CoreTagListComponent, _features_comments_components_comments_comments__WEBPACK_IMPORTED_MODULE_9__.CoreCommentsCommentsComponent, _features_rating_components_rate_rate__WEBPACK_IMPORTED_MODULE_28__.CoreRatingRateComponent, _features_rating_components_aggregate_aggregate__WEBPACK_IMPORTED_MODULE_29__.CoreRatingAggregateComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_44__.TranslatePipe, _core_pipes_date_day_or_time__WEBPACK_IMPORTED_MODULE_45__.CoreDateDayOrTimePipe],
    encapsulation: 2
  })))();
}
/**
 * Helper to manage swiping within a collection of glossary entries.
 */
_staticBlock();
class AddonModGlossaryEntryEntriesSwipeManager extends _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_7__.CoreSwipeNavigationItemsManager {
  /**
   * @inheritdoc
   */
  getSelectedItemPathFromRoute(route) {
    const params = _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.getRouteParams(route);
    return `${this.getSource().glossaryPathPrefix}entry/${params.entrySlug}`;
  }
}

/***/ },

/***/ 95990
/*!*******************************************************************!*\
  !*** ./src/core/classes/items-management/routed-items-manager.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreRoutedItemsManager: () => (/* binding */ CoreRoutedItemsManager)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _items_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./items-manager */ 42022);
/* harmony import */ var _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./routed-items-manager-sources-tracker */ 83696);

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
 * Helper to manage a collection of items in a page.
 */
class CoreRoutedItemsManager extends _items_manager__WEBPACK_IMPORTED_MODULE_2__.CoreItemsManager {
  /**
   * @inheritdoc
   */
  setSource(newSource) {
    if (this.source) {
      _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.removeReference(this.source.instance, this);
    }
    if (newSource) {
      _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.addReference(newSource, this);
    }
    super.setSource(newSource);
  }
  /**
   * Get the path of the selected item.
   *
   * @param route Page route, if any.
   * @returns Path of the selected item.
   */
  getSelectedItemPath(route) {
    if (!route) {
      return null;
    }
    return this.getSelectedItemPathFromRoute(route);
  }
  /**
   * Update the selected item given the current route.
   *
   * @param route Current route.
   */
  updateSelectedItem(route = null) {
    route = route ?? this.getCurrentPageRoute() ?? null;
    const selectedItemPath = this.getSelectedItemPath(route);
    const selectedItem = selectedItemPath ? this.itemsMap?.[selectedItemPath] ?? null : null;
    this.setSelectedItem(selectedItem);
  }
  /**
   * Navigate to an item in the collection.
   *
   * @param item Item.
   * @param options Navigation options.
   */
  navigateToItem(_x) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (item, options = {}) {
      // Get current route in the page.
      const route = _this.getCurrentPageRoute();
      if (route === null) {
        return;
      }
      // If this item is already selected, do nothing.
      const itemPath = _this.getSource().getItemPath(item);
      const selectedItemPath = _this.getSelectedItemPath(route);
      if (selectedItemPath === itemPath) {
        return;
      }
      // Navigate to item.
      const params = _this.getSource().getItemQueryParams(item);
      const pathPrefix = selectedItemPath ? selectedItemPath.split('/').fill('../').join('') : '';
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.navigate(pathPrefix + itemPath, {
        params,
        ...options
      });
    }).apply(this, arguments);
  }
  /**
   * Navigate to the index page.
   *
   * @param options Navigation options.
   */
  navigateToIndex() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (options = {}) {
      // Get current route in the page.
      const route = _this2.getCurrentPageRoute();
      if (route === null) {
        return;
      }
      // If the current page is already the index, do nothing.
      const selectedItemPath = _this2.getSelectedItemPath(route);
      if (selectedItemPath === null) {
        return;
      }
      // Navigate to index.
      const indexPath = selectedItemPath ? selectedItemPath.split('/').fill('../').join('') : '';
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.navigate(indexPath, options);
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  onSourceItemsUpdated(items) {
    super.onSourceItemsUpdated(items);
    const selectedItem = this.selectedItem;
    if (selectedItem !== null && items.some(item => item === selectedItem)) {
      return;
    }
    this.updateSelectedItem();
  }
  /**
   * @inheritdoc
   */
  getItemId(item) {
    return this.getSource().getItemPath(item);
  }
}

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_glossary_pages_entry_entry_ts-src_core_classes_items-management_routed-items-m-cbf5d9.js.map