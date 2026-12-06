"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_classes_items-management_list-items-manager_ts"],{

/***/ 2401
/*!*****************************************************************!*\
  !*** ./src/core/classes/items-management/list-items-manager.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreListItemsManager: () => (/* binding */ CoreListItemsManager)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_screen__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/screen */ 93417);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _routed_items_manager__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./routed-items-manager */ 95990);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/promise-utils */ 82530);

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
 * Helper class to manage the state and routing of a list of items in a page.
 */
class CoreListItemsManager extends _routed_items_manager__WEBPACK_IMPORTED_MODULE_5__.CoreRoutedItemsManager {
  constructor(source, pageRouteLocator) {
    super(source);
    const debouncedScrollToCurrentElement = _static_utils__WEBPACK_IMPORTED_MODULE_4__.CoreUtils.debounce(() => this.scrollToCurrentElement(), 300);
    this.pageRouteLocator = pageRouteLocator;
    this.addListener({
      onSelectedItemUpdated: debouncedScrollToCurrentElement
    });
    this.finishSuccessfulFetch = _static_time__WEBPACK_IMPORTED_MODULE_7__.CoreTime.once(() => _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(this.logActivity()));
  }
  get items() {
    return this.getSource().getItems() || [];
  }
  get loaded() {
    return this.itemsMap !== null;
  }
  get completed() {
    return this.getSource().isCompleted();
  }
  get empty() {
    const items = this.getSource().getItems();
    return items === null || items.length === 0;
  }
  /**
   * Process page started operations.
   *
   * @param splitView Split view component.
   */
  start(splitView) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (splitView) {
        _this.watchSplitViewOutlet(splitView);
      }
      // Calculate current selected item.
      _this.updateSelectedItem();
    })();
  }
  /**
   * Process page destroyed operations.
   */
  destroy() {
    super.destroy();
    this.splitViewOutletSubscription?.unsubscribe();
  }
  /**
   * Watch a split view outlet to keep track of the selected item.
   *
   * @param splitView Split view component.
   */
  watchSplitViewOutlet(splitView) {
    this.splitView = splitView;
    this.splitViewOutletSubscription = splitView.outletRouteObservable.subscribe(route => this.updateSelectedItem(this.getPageRouteFromSplitViewOutlet(route)));
    this.updateSelectedItem(this.getPageRouteFromSplitViewOutlet(splitView.outletRoute) ?? null);
  }
  /**
   * Check whether the given item is selected or not.
   *
   * @param item Item.
   * @returns Whether the given item is selected.
   */
  isSelected(item) {
    return this.selectedItem === item;
  }
  /**
   * Return the current aria value.
   *
   * @param item Item.
   * @returns Will return the current value of the item if selected, false otherwise.
   */
  getItemAriaCurrent(item) {
    return this.isSelected(item) ? 'page' : 'false';
  }
  /**
   * Select an item.
   *
   * @param item Item.
   */
  select(item) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!item) {
        yield _this2.navigateToIndex({
          reset: _this2.resetNavigation()
        });
        return;
      }
      yield _this2.navigateToItem(item, {
        reset: _this2.resetNavigation()
      });
    })();
  }
  /**
   * Reset the list of items.
   */
  reset() {
    this.getSource().reset();
  }
  /**
   * Reload the list of items.
   */
  reload() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this3.getSource().reload();
      _this3.finishSuccessfulFetch();
    })();
  }
  /**
   * Load more items, if any.
   */
  load() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this4.getSource().load();
      _this4.finishSuccessfulFetch();
    })();
  }
  /**
   * Log activity when the page starts.
   */
  logActivity() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {})();
  } // Override to log activity.
  /**
   * Check whether to reset navigation when selecting an item.
   *
   * @returns boolean Whether navigation should be reset.
   */
  resetNavigation() {
    if (!_services_screen__WEBPACK_IMPORTED_MODULE_3__.CoreScreen.isTablet) {
      return false;
    }
    return !!this.splitView && !this.splitView?.isNested;
  }
  /**
   * @inheritdoc
   */
  updateSelectedItem(route = null) {
    super.updateSelectedItem(route);
    const selectDefault = _services_screen__WEBPACK_IMPORTED_MODULE_3__.CoreScreen.isTablet && this.selectedItem === null && this.splitView && !this.splitView.isNested;
    this.select(selectDefault ? this.getDefaultItem() : this.selectedItem);
  }
  /**
   * Scroll to current element in split-view list.
   */
  scrollToCurrentElement() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_services_screen__WEBPACK_IMPORTED_MODULE_3__.CoreScreen.isMobile) {
        return;
      }
      const element = _this5.splitView?.nativeElement ?? document;
      const currentItem = element.querySelector('[aria-current="page"]');
      if (!currentItem) {
        return;
      }
      const isElementInViewport = _static_dom__WEBPACK_IMPORTED_MODULE_6__.CoreDom.isElementInViewport(currentItem, 1, _this5.splitView?.nativeElement);
      if (isElementInViewport) {
        return;
      }
      currentItem.scrollIntoView({
        behavior: 'smooth'
      });
    })();
  }
  /**
   * Get the item that should be selected by default.
   *
   * @returns The default item or null if none.
   */
  getDefaultItem() {
    return this.items[0] || null;
  }
  /**
   * @inheritdoc
   */
  getCurrentPageRoute() {
    if (this.pageRouteLocator instanceof _angular_router__WEBPACK_IMPORTED_MODULE_1__.ActivatedRoute) {
      return _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.isRouteActive(this.pageRouteLocator) ? this.pageRouteLocator : null;
    }
    return _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getCurrentRoute({
      pageComponent: this.pageRouteLocator
    });
  }
  /**
   * @inheritdoc
   */
  getSelectedItemPathFromRoute(route) {
    const segments = [];
    while (route.firstChild) {
      route = route.firstChild;
      segments.push(..._services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteUrl(route));
    }
    return segments.map(segment => segment.path).join('/').replace(/\/+/, '/').trim() || null;
  }
  /**
   * Get the page route given a child route on the splitview outlet.
   *
   * @param route Child route.
   * @returns Page route.
   */
  getPageRouteFromSplitViewOutlet(route) {
    const isPageRoute = this.buildRouteMatcher();
    while (route && !isPageRoute(route)) {
      route = route.parent;
    }
    return route;
  }
  /**
   * Build a function to check whether the given snapshot belongs to the page.
   *
   * @returns Route matcher.
   */
  buildRouteMatcher() {
    if (this.pageRouteLocator instanceof _angular_router__WEBPACK_IMPORTED_MODULE_1__.ActivatedRoute) {
      const pageRoutePath = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteFullPath(this.pageRouteLocator);
      return route => _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteFullPath(route) === pageRoutePath;
    }
    return route => route.component === this.pageRouteLocator;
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
//# sourceMappingURL=default-src_core_classes_items-management_list-items-manager_ts.js.map