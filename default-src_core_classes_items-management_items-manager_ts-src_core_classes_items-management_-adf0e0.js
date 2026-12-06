"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_classes_items-management_items-manager_ts-src_core_classes_items-management_-adf0e0"],{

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

/***/ 42022
/*!************************************************************!*\
  !*** ./src/core/classes/items-management/items-manager.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreItemsManager: () => (/* binding */ CoreItemsManager)
/* harmony export */ });
/* harmony import */ var _classes_errors_silenterror__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @classes/errors/silenterror */ 29306);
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
class CoreItemsManager {
  constructor(source) {
    this.itemsMap = null;
    this.selectedItem = null;
    this.listeners = [];
    this.setSource(source);
  }
  /**
   * Get source.
   *
   * @returns Source.
   */
  getSource() {
    if (!this.source) {
      throw new _classes_errors_silenterror__WEBPACK_IMPORTED_MODULE_0__.CoreSilentError('Source is missing from items manager');
    }
    return this.source.instance;
  }
  /**
   * Set source.
   *
   * @param newSource New source.
   */
  setSource(newSource) {
    if (this.source) {
      this.source.unsubscribe();
      delete this.source;
      this.onSourceReset();
    }
    if (newSource) {
      this.source = {
        instance: newSource,
        unsubscribe: newSource.addListener({
          onItemsUpdated: items => this.onSourceItemsUpdated(items),
          onReset: () => this.onSourceReset()
        })
      };
      const items = newSource.getItems();
      if (items) {
        this.onSourceItemsUpdated(items);
      }
    }
  }
  /**
   * Process page destroyed operations.
   */
  destroy() {
    this.setSource(null);
  }
  /**
   * Get selected item.
   *
   * @returns Selected item, null if none.
   */
  getSelectedItem() {
    return this.selectedItem;
  }
  /**
   * Set selected item.
   *
   * @param item Item, null if none.
   */
  setSelectedItem(item) {
    if (item === this.selectedItem) {
      return;
    }
    this.selectedItem = item;
    this.listeners.forEach(listener => listener.onSelectedItemUpdated?.call(listener, item));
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
   * Called when source items have been updated.
   *
   * @param items New items.
   */
  onSourceItemsUpdated(items) {
    this.itemsMap = items.reduce((map, item) => {
      map[this.getItemId(item)] = item;
      return map;
    }, {});
  }
  /**
   * Called when source has been updated.
   */
  onSourceReset() {
    this.itemsMap = null;
    this.selectedItem = null;
  }
  /**
   * Get item by ID.
   *
   * @param id ID
   * @returns Item, null if not found.
   */
  getItemById(id) {
    return this.itemsMap?.[id] ?? null;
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

/***/ 99522
/*!**************************************************************************!*\
  !*** ./src/core/classes/items-management/routed-items-manager-source.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreRoutedItemsManagerSource: () => (/* binding */ CoreRoutedItemsManagerSource)
/* harmony export */ });
/* harmony import */ var _paginated_items_manager_source__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./paginated-items-manager-source */ 35716);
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
 * Routed items collection source data.
 */
class CoreRoutedItemsManagerSource extends _paginated_items_manager_source__WEBPACK_IMPORTED_MODULE_0__.CorePaginatedItemsManagerSource {
  /**
   * Get a string to identify instances constructed with the given arguments as being reusable.
   *
   * @param args Constructor arguments.
   * @returns Id.
   */
  static getSourceId(...args) {
    return args.map(argument => String(argument)).join('-');
  }
  /**
   * Get the query parameters to use when navigating to an item page.
   *
   * @param item Item.
   * @returns Query parameters to use when navigating to the item page.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getItemQueryParams(item) {
    return {};
  }
}

/***/ },

/***/ 83696
/*!***********************************************************************************!*\
  !*** ./src/core/classes/items-management/routed-items-manager-sources-tracker.ts ***!
  \***********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreRoutedItemsManagerSourcesTracker: () => (/* binding */ CoreRoutedItemsManagerSourcesTracker)
/* harmony export */ });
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
 * Tracks CoreRoutedItemsManagerSource instances to reuse between pages.
 */
class CoreRoutedItemsManagerSourcesTracker {
  /**
   * Retrieve an instance given the constructor arguments or id.
   *
   * @param constructor Source constructor.
   * @param constructorArgumentsOrId Arguments to create a new instance, or the id if it's known.
   * @returns Source.
   */
  static getSource(constructor, constructorArgumentsOrId) {
    const id = typeof constructorArgumentsOrId === 'string' ? constructorArgumentsOrId : constructor.getSourceId(...constructorArgumentsOrId);
    const constructorInstances = this.getConstructorInstances(constructor);
    return constructorInstances[id]?.instance ?? null;
  }
  /**
   * Create an instance of the given source or retrieve one if it's already in use.
   *
   * @param constructor Source constructor.
   * @param constructorArguments Arguments to create a new instance, used to find out if an instance already exists.
   * @returns Source.
   */
  static getOrCreateSource(constructor, constructorArguments) {
    const id = constructor.getSourceId(...constructorArguments);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return this.getSource(constructor, id) ?? this.createInstance(id, constructor, constructorArguments);
  }
  /**
   * Track an object referencing a source.
   *
   * @param source Source.
   * @param reference Object referncing this source.
   */
  static addReference(source, reference) {
    const constructorInstances = this.getConstructorInstances(source.constructor);
    const instanceId = this.instanceIds.get(source);
    if (instanceId === undefined) {
      return;
    }
    if (!(instanceId in constructorInstances)) {
      constructorInstances[instanceId] = {
        instance: source,
        references: []
      };
    }
    constructorInstances[instanceId].references.push(reference);
  }
  /**
   * Remove a reference to an existing source, freeing it from memory if it's not referenced elsewhere.
   *
   * @param source Source.
   * @param reference Object that was referncing this source.
   */
  static removeReference(source, reference) {
    const constructorInstances = this.instances.get(source.constructor);
    const instanceId = this.instanceIds.get(source);
    const index = constructorInstances?.[instanceId ?? '']?.references.indexOf(reference) ?? -1;
    if (!constructorInstances || instanceId === undefined || index === -1) {
      return;
    }
    constructorInstances[instanceId].references.splice(index, 1);
    if (constructorInstances[instanceId].references.length === 0) {
      delete constructorInstances[instanceId];
    }
  }
  /**
   * Get instances for a given constructor.
   *
   * @param constructor Source constructor.
   * @returns Constructor instances.
   */
  static getConstructorInstances(constructor) {
    return this.instances.get(constructor) ?? this.initialiseConstructorInstances(constructor);
  }
  /**
   * Initialise instances for a given constructor.
   *
   * @param constructor Source constructor.
   * @returns Constructor instances.
   */
  static initialiseConstructorInstances(constructor) {
    const constructorInstances = {};
    this.instances.set(constructor, constructorInstances);
    return constructorInstances;
  }
  /**
   * Create a new source instance.
   *
   * @param id Source id.
   * @param constructor Source constructor.
   * @param constructorArguments Source constructor arguments.
   * @returns Source instance.
   */
  static createInstance(id, constructor, constructorArguments) {
    const instance = new constructor(...constructorArguments);
    this.instanceIds.set(instance, id);
    return instance;
  }
  static #_ = (() => _staticBlock = () => (this.instances = new WeakMap(), this.instanceIds = new WeakMap()))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_classes_items-management_items-manager_ts-src_core_classes_items-management_-adf0e0.js.map