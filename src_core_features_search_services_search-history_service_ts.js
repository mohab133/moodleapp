"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_search_services_search-history_service_ts"],{

/***/ 64254
/*!*********************************************************************!*\
  !*** ./src/core/features/search/services/search-history.service.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSearchHistory: () => (/* binding */ CoreSearchHistory),
/* harmony export */   CoreSearchHistoryProvider: () => (/* binding */ CoreSearchHistoryProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _search_history_db__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./search-history-db */ 37762);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_utils_lazy_map__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/utils/lazy-map */ 49833);
/* harmony import */ var _core_utils_async_instance__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/utils/async-instance */ 89312);
/* harmony import */ var _classes_database_database_table_proxy__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @classes/database/database-table-proxy */ 9288);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;







/**
 * Service that enables adding a history to a search box.
 */
class CoreSearchHistoryProvider {
  constructor() {
    this.searchHistoryTables = (0,_core_utils_lazy_map__WEBPACK_IMPORTED_MODULE_4__.lazyMap)(siteId => (0,_core_utils_async_instance__WEBPACK_IMPORTED_MODULE_5__.asyncInstance)(() => _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getSiteTable(_search_history_db__WEBPACK_IMPORTED_MODULE_2__.SEARCH_HISTORY_TABLE_NAME, {
      siteId,
      primaryKeyColumns: [..._search_history_db__WEBPACK_IMPORTED_MODULE_2__.SEARCH_HISTORY_TABLE_PRIMARY_KEYS],
      rowIdColumn: null,
      config: {
        cachingStrategy: _classes_database_database_table_proxy__WEBPACK_IMPORTED_MODULE_6__.CoreDatabaseCachingStrategy.None
      },
      onDestroy: () => delete this.searchHistoryTables[siteId]
    })));
  }
  /**
   * Get a search area history sorted by use.
   *
   * @param searchArea Search Area Name.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the list of items when done.
   */
  getSearchHistory(searchArea, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId ??= _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSiteId();
      const history = yield _this.searchHistoryTables[siteId].getMany({
        searcharea: searchArea
      });
      // Sorting by last used DESC.
      return history.sort((a, b) => (b.lastused || 0) - (a.lastused || 0));
    })();
  }
  /**
   * Controls search limit and removes the last item if overflows.
   *
   * @param searchArea Search area to control
   * @param siteId Site id.
   * @returns Resolved when done.
   */
  controlSearchLimit(searchArea, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const items = yield _this2.getSearchHistory(searchArea);
      if (items.length > CoreSearchHistoryProvider.HISTORY_LIMIT) {
        // Over the limit. Remove the last.
        const lastItem = items.pop();
        if (!lastItem) {
          return;
        }
        yield _this2.searchHistoryTables[siteId].delete({
          searcharea: lastItem.searcharea,
          searchedtext: lastItem.searchedtext
        });
      }
    })();
  }
  /**
   * Updates the search history item if exists.
   *
   * @param searchArea Area where the search has been performed.
   * @param text Text of the performed text.
   * @param siteId Site id.
   * @returns True if exists, false otherwise.
   */
  updateExistingItem(searchArea, text, siteId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const searchItem = {
        searcharea: searchArea,
        searchedtext: text
      };
      try {
        const existingItem = yield _this3.searchHistoryTables[siteId].getOne(searchItem);
        // If item exist, update time and number of times searched.
        existingItem.lastused = Date.now();
        existingItem.times++;
        yield _this3.searchHistoryTables[siteId].update(existingItem, searchItem);
        return true;
      } catch {
        return false;
      }
    })();
  }
  /**
   * Inserts a searched term on the history.
   *
   * @param searchArea Area where the search has been performed.
   * @param text Text of the performed text.
   * @param siteId Site ID. If not defined, current site.
   * @returns Resolved when done.
   */
  insertOrUpdateSearchText(searchArea, text, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId ??= _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSiteId();
      const exists = yield _this4.updateExistingItem(searchArea, text, siteId);
      if (!exists) {
        // If item is new, control the history does not goes over the limit.
        yield _this4.searchHistoryTables[siteId].insert({
          searcharea: searchArea,
          searchedtext: text,
          lastused: Date.now(),
          times: 1
        });
        yield _this4.controlSearchLimit(searchArea, siteId);
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.HISTORY_LIMIT = 10, this.ɵfac = function CoreSearchHistoryProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSearchHistoryProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjectable"]({
    token: CoreSearchHistoryProvider,
    factory: CoreSearchHistoryProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreSearchHistory = (0,_singletons__WEBPACK_IMPORTED_MODULE_3__.makeSingleton)(CoreSearchHistoryProvider);

/***/ }

}]);
//# sourceMappingURL=src_core_features_search_services_search-history_service_ts.js.map