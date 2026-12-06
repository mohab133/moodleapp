"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_classes_items-management_paginated-items-manager-source_ts-src_core_features_search_-22a1ce"],{

/***/ 58866
/*!*******************************************************************!*\
  !*** ./src/core/classes/items-management/items-manager-source.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreItemsManagerSource: () => (/* binding */ CoreItemsManagerSource)
/* harmony export */ });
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
 * Items collection source data.
 */
class CoreItemsManagerSource {
  constructor() {
    this.items = null;
    this.listeners = [];
    this.dirty = false;
    this.loaded = false;
    this.loadedPromise = new Promise(resolve => this.resolveLoaded = resolve);
  }
  /**
   * Check whether the source is dirty.
   *
   * @returns Whether the source is dirty.
   */
  isDirty() {
    return this.dirty;
  }
  /**
   * Check whether data is loaded.
   *
   * @returns Whether data is loaded.
   */
  isLoaded() {
    return this.loaded;
  }
  /**
   * Return a promise that is resolved when the data is loaded.
   *
   * @returns Promise.
   */
  waitForLoaded() {
    return this.loadedPromise;
  }
  /**
   * Mark the source as initialized.
   */
  setLoaded() {
    this.loaded = true;
    this.resolveLoaded();
  }
  /**
   * Set whether the source as dirty.
   *
   * When a source is dirty, the next load request will reload items from the beginning.
   *
   * @param dirty Whether source should be marked as dirty or not.
   */
  setDirty(dirty) {
    this.dirty = dirty;
  }
  /**
   * Get collection items.
   *
   * @returns Items.
   */
  getItems() {
    return this.items;
  }
  /**
   * Reset collection data.
   */
  reset() {
    this.items = null;
    this.dirty = false;
    this.loaded = false;
    this.listeners.forEach(listener => listener.onReset?.call(listener));
  }
  /**
   * Register a listener.
   *
   * @param listener Listener.
   * @returns Unsubscribe function.
   */
  addListener(listener) {
    this.listeners.push(listener);
    return () => this.removeListener(listener);
  }
  /**
   * Remove a listener.
   *
   * @param listener Listener.
   */
  removeListener(listener) {
    const index = this.listeners.indexOf(listener);
    if (index === -1) {
      return;
    }
    this.listeners.splice(index, 1);
  }
  /**
   * Update the collection items.
   *
   * @param items Items.
   */
  setItems(items) {
    this.items = items;
    this.setLoaded();
    this.notifyItemsUpdated();
  }
  /**
   * Notify that items have been updated.
   */
  notifyItemsUpdated() {
    this.listeners.forEach(listener => listener.onItemsUpdated?.call(listener, this.items));
  }
}

/***/ },

/***/ 35716
/*!*****************************************************************************!*\
  !*** ./src/core/classes/items-management/paginated-items-manager-source.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CorePaginatedItemsManagerSource: () => (/* binding */ CorePaginatedItemsManagerSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./items-manager-source */ 58866);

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
 * Paginated items collection source data.
 */
class CorePaginatedItemsManagerSource extends _items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreItemsManagerSource {
  constructor() {
    super(...arguments);
    this.hasMoreItems = true;
  }
  /**
   * Check whether there are more pages to be loaded.
   *
   * @returns Whether there are more pages to be loaded.
   */
  isCompleted() {
    return !this.hasMoreItems;
  }
  /**
   * Check whether the source is empty or not.
   *
   * @returns Whether the source is empty.
   */
  isEmpty() {
    return !this.isLoaded() || (this.getItems() ?? []).length === 0;
  }
  /**
   * Get the count of pages that have been loaded.
   *
   * @returns Pages loaded.
   */
  getPagesLoaded() {
    if (this.items === null) {
      return 0;
    }
    const pageLength = this.getPageLength();
    if (pageLength === null) {
      return 1;
    }
    return Math.ceil(this.items.length / pageLength);
  }
  /**
   * Reset collection data.
   */
  reset() {
    this.hasMoreItems = true;
    super.reset();
  }
  /**
   * Reload the collection, this resets the data to the first page.
   */
  reload() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.dirty = true;
      yield _this.load();
    })();
  }
  /**
   * Load more items, if any.
   */
  load() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.dirty) {
        const {
          items,
          hasMoreItems
        } = yield _this2.loadPageItems(0);
        _this2.dirty = false;
        _this2.setItems(items, hasMoreItems ?? false);
        return;
      }
      if (!_this2.hasMoreItems) {
        return;
      }
      const {
        items,
        hasMoreItems
      } = yield _this2.loadPageItems(_this2.getPagesLoaded());
      _this2.setItems((_this2.items ?? []).concat(items), hasMoreItems ?? false);
    })();
  }
  /**
   * Get the length of each page in the collection.
   *
   * @returns Page length; null for collections that don't support pagination.
   */
  getPageLength() {
    return null;
  }
  /**
   * Update the collection items.
   *
   * @param items Items.
   * @param hasMoreItems Whether there are more pages to be loaded.
   */
  setItems(items, hasMoreItems = false) {
    this.hasMoreItems = hasMoreItems;
    super.setItems(items);
  }
}

/***/ },

/***/ 61591
/*!***********************************************************************!*\
  !*** ./src/core/features/search/pages/global-search/global-search.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSearchGlobalSearchPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_search_classes_global_search_results_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/search/classes/global-search-results-source */ 45155);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _features_search_services_global_search__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/search/services/global-search */ 89014);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _features_search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/search/components/search-box/search-box */ 75357);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _mainmenu_components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../mainmenu/components/user-menu-button/user-menu-button */ 19547);
/* harmony import */ var _components_global_search_result_global_search_result__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../components/global-search-result/global-search-result */ 4193);
/* harmony import */ var _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @features/contentlinks/services/contentlinks-helper */ 10883);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../components/alert-card/alert-card */ 87322);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _directives_fab__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../directives/fab */ 19858);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;




























const _c0 = a0 => ({
  $a: a0
});
function CoreSearchGlobalSearchPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](2, 1, "core.search"));
  }
}
function CoreSearchGlobalSearchPage_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](2, 1, "core.search.globalsearch"));
  }
}
function CoreSearchGlobalSearchPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "core-alert-card", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](1, "core-format-text", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("text", ctx_r0.searchBanner);
  }
}
function CoreSearchGlobalSearchPage_Conditional_14_core_search_global_search_result_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "core-search-global-search-result", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("onClick", function CoreSearchGlobalSearchPage_Conditional_14_core_search_global_search_result_1_Template_core_search_global_search_result_onClick_0_listener() {
      const result_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵresetView"](ctx_r0.visitResult(result_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const result_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("result", result_r3);
  }
}
function CoreSearchGlobalSearchPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtemplate"](1, CoreSearchGlobalSearchPage_Conditional_14_core_search_global_search_result_1_Template, 1, 1, "core-search-global-search-result", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("ngForOf", ctx_r0.resultsSource.getItems());
  }
}
function CoreSearchGlobalSearchPage_Conditional_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](2, 1, "core.search.empty"));
  }
}
function CoreSearchGlobalSearchPage_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "p")(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](4, "p")(5, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind2"](3, 2, "core.search.noresults", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpureFunction1"](7, _c0, ctx_r0.resultsSource.getQuery())));
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](7, 5, "core.search.noresultshelp"));
  }
}
function CoreSearchGlobalSearchPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "core-empty-box", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](1, CoreSearchGlobalSearchPage_Conditional_16_Conditional_1_Template, 3, 3, "p", 13)(2, CoreSearchGlobalSearchPage_Conditional_16_Conditional_2_Template, 8, 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("dimmed", !ctx_r0.resultsSource.isLoaded());
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](!ctx_r0.resultsSource.isLoaded() ? 1 : 2);
  }
}
class CoreSearchGlobalSearchPage {
  constructor() {
    this.courseId = null;
    this.loadMoreError = false;
    this.searchBanner = null;
    this.resultsSource = new _features_search_classes_global_search_results_source__WEBPACK_IMPORTED_MODULE_1__.CoreSearchGlobalSearchResultsSource('', {});
    this.searchText = '';
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    const site = _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getRequiredCurrentSite();
    const searchBanner = site.config?.searchbanner?.trim() ?? '';
    const courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_9__.CoreNavigator.getRouteNumberParam('courseId');
    if (_static_utils__WEBPACK_IMPORTED_MODULE_3__.CoreUtils.isTrueOrOne(site.config?.searchbannerenable) && searchBanner.length > 0) {
      this.searchBanner = searchBanner;
    }
    if (courseId) {
      this.courseId = courseId;
      this.resultsSource.setFilters({
        courseIds: [courseId]
      });
    }
    this.filtersObserver = _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.on(_features_search_services_global_search__WEBPACK_IMPORTED_MODULE_8__.CORE_SEARCH_GLOBAL_SEARCH_FILTERS_UPDATED, filters => this.resultsSource.setFilters(filters));
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    const query = _services_navigator__WEBPACK_IMPORTED_MODULE_9__.CoreNavigator.getRouteParam('query');
    if (query) {
      this.searchText = query;
      this.search(query);
    }
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.filtersObserver?.off();
  }
  /**
   * Perform a new search.
   *
   * @param query Search query.
   */
  search(query) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (query.trim() === '') {
        _this.clearSearch();
        return;
      }
      _this.resultsSource.setQuery(query);
      if (_this.resultsSource.hasEmptyQuery()) {
        return;
      }
      yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_13__.CoreLoadings.showOperationModals('core.searching', true, /*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        yield _this.resultsSource.reload();
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__.CorePromiseUtils.ignoreErrors(_features_search_services_global_search__WEBPACK_IMPORTED_MODULE_8__.CoreSearchGlobalSearch.logViewResults(_this.resultsSource.getQuery(), _this.resultsSource.getFilters()));
        _services_analytics__WEBPACK_IMPORTED_MODULE_4__.CoreAnalytics.logEvent({
          type: _services_analytics__WEBPACK_IMPORTED_MODULE_4__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
          ws: 'core_search_view_results',
          name: _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.search.globalsearch'),
          data: {
            query,
            filters: JSON.stringify(_this.resultsSource.getFilters())
          },
          url: _static_url__WEBPACK_IMPORTED_MODULE_6__.CoreUrl.addParamsToUrl('/search/index.php', {
            q: query
          })
        });
      }));
    })();
  }
  /**
   * Clear search results.
   */
  clearSearch() {
    this.loadMoreError = false;
    this.resultsSource.setQuery('');
    this.resultsSource.reset();
  }
  /**
   * Open filters.
   */
  openFilters() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        CoreSearchGlobalSearchFiltersComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_search_components_global-search-filters_global-search-filters_component_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/search/components/global-search-filters/global-search-filters.component */ 54378));
      yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_11__.CoreModals.openSideModal({
        component: CoreSearchGlobalSearchFiltersComponent,
        componentProps: {
          hideCourses: !!_this2.courseId,
          filters: _this2.resultsSource.getFilters()
        }
      });
      if (!_this2.resultsSource.hasEmptyQuery() && _this2.resultsSource.isDirty()) {
        yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_13__.CoreLoadings.showOperationModals('core.searching', true, () => _this2.resultsSource.reload());
      }
    })();
  }
  /**
   * Visit a result's origin.
   *
   * @param result Result to visit.
   */
  visitResult(result) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_17__.CoreContentLinksHelper.visitLink(result.url);
    })();
  }
  /**
   * Load more results.
   *
   * @param complete Notify completion.
   */
  loadMoreResults(complete) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this3.resultsSource?.load();
      } catch {
        _this3.loadMoreError = true;
      } finally {
        complete();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSearchGlobalSearchPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSearchGlobalSearchPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵdefineComponent"]({
    type: CoreSearchGlobalSearchPage,
    selectors: [["page-core-search-global-search"]],
    decls: 21,
    vars: 14,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], [1, "limited-width"], ["type", "danger"], ["searchArea", "CoreSearchGlobalSearch", 3, "searchTextChange", "autoFocus", "searchText"], [3, "action", "enabled", "error"], ["icon", "fas-magnifying-glass", 3, "dimmed"], ["slot", "fixed", "core-fab", "", "vertical", "bottom", "horizontal", "end"], [3, "click"], ["name", "fas-filter", "aria-hidden", "true"], [3, "result", "onClick", 4, "ngFor", "ngForOf"], [3, "onClick", "result"], ["role", "alert"]],
    template: function CoreSearchGlobalSearchPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](6, CoreSearchGlobalSearchPage_Conditional_6_Template, 3, 3, "h1")(7, CoreSearchGlobalSearchPage_Conditional_7_Template, 3, 3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](8, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](9, "core-user-menu-button");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](10, "ion-content", 3)(11, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](12, CoreSearchGlobalSearchPage_Conditional_12_Template, 2, 1, "core-alert-card", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](13, "core-search-box", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("searchTextChange", function CoreSearchGlobalSearchPage_Template_core_search_box_searchTextChange_13_listener($event) {
          return ctx.search($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](14, CoreSearchGlobalSearchPage_Conditional_14_Template, 2, 1, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](15, "core-infinite-loading", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("action", function CoreSearchGlobalSearchPage_Template_core_infinite_loading_action_15_listener($event) {
          return ctx.loadMoreResults($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](16, CoreSearchGlobalSearchPage_Conditional_16_Template, 3, 2, "core-empty-box", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](17, "ion-fab", 8)(18, "ion-fab-button", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](19, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("click", function CoreSearchGlobalSearchPage_Template_ion_fab_button_click_18_listener() {
          return ctx.openFilters();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](20, "ion-icon", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.courseId ? 6 : 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.searchBanner ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("autoFocus", true)("searchText", ctx.searchText);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.resultsSource.isLoaded() ? 14 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("enabled", ctx.resultsSource.isLoaded() && !ctx.resultsSource.isCompleted())("error", ctx.loadMoreError);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.resultsSource.isEmpty() ? 16 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](19, 12, "core.filter"));
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_14__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_20__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonFab, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonFabButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonBackButton, _components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_22__.CoreAlertCardComponent, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_23__.CoreEmptyBoxComponent, _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_24__.CoreInfiniteLoadingComponent, _directives_fab__WEBPACK_IMPORTED_MODULE_25__.CoreFabDirective, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_26__.CoreFaIconDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_27__.CoreFormatTextDirective, _directives_content__WEBPACK_IMPORTED_MODULE_28__.CoreContentDirective, _mainmenu_components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_15__.CoreMainMenuUserButtonComponent, _features_search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_10__.CoreSearchBoxComponent, _components_global_search_result_global_search_result__WEBPACK_IMPORTED_MODULE_16__.CoreSearchGlobalSearchResultComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_29__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_classes_items-management_paginated-items-manager-source_ts-src_core_features_search_-22a1ce.js.map