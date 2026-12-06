"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_services_utils_utils_ts"],{

/***/ 9062
/*!******************************************!*\
  !*** ./src/core/services/utils/utils.ts ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreUtils: () => (/* binding */ CoreUtils),
/* harmony export */   CoreUtilsProvider: () => (/* binding */ CoreUtilsProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _static_file_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @static/file-utils */ 31169);
/* harmony import */ var _static_redirects__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/redirects */ 1570);
/* harmony import */ var _static_mimetype__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/mimetype */ 28951);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_array__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/array */ 16406);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_opener__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/opener */ 70584);
/* harmony import */ var _static_countries__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/countries */ 73665);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;














/**
 * "Utils" service with helper functions.
 *
 * @deprecated since 5.0. See deprecation notice of each for help.
 */
class CoreUtilsProvider {
  /**
   * Given an error, add an extra warning to the error message and return the new error message.
   *
   * @param error Error object or message.
   * @param defaultError Message to show if the error is not a string.
   * @returns New error message.
   * @deprecated since 5.0. Use CoreErrorHelper.addDataNotDownloadedError instead.
   */
  addDataNotDownloadedError(error, defaultError) {
    return _services_error_helper__WEBPACK_IMPORTED_MODULE_6__.CoreErrorHelper.addDataNotDownloadedError(error, defaultError);
  }
  /**
   * Similar to Promise.all, but if a promise fails this function's promise won't be rejected until ALL promises have finished.
   *
   * @param promises Promises.
   * @deprecated since 5.0. Use CorePromiseUtils.allPromises instead.
   */
  allPromises(promises) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.allPromises(promises);
    })();
  }
  /**
   * Combination of allPromises and ignoreErrors functions.
   *
   * @param promises Promises.
   * @deprecated since 5.0. Use CorePromiseUtils.allPromisesIgnoringErrors instead.
   */
  allPromisesIgnoringErrors(promises) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.allPromisesIgnoringErrors(promises);
    })();
  }
  /**
   * Converts an array of objects to an object, using a property of each entry as the key.
   * It can also be used to convert an array of strings to an object where the keys are the elements of the array.
   * E.g. [{id: 10, name: 'A'}, {id: 11, name: 'B'}] => {10: {id: 10, name: 'A'}, 11: {id: 11, name: 'B'}}
   *
   * @param array The array to convert.
   * @param propertyName The name of the property to use as the key. If not provided, the whole item will be used.
   * @param result Object where to put the properties. If not defined, a new object will be created.
   * @returns The object.
   * @deprecated since 5.0. Use CoreArray.toObject instead.
   */
  arrayToObject(array = [], propertyName, result = {}) {
    return _static_array__WEBPACK_IMPORTED_MODULE_5__.CoreArray.toObject(array, propertyName, result);
  }
  /**
   * Log an unhandled error.
   *
   * @param message Message to contextualize the error.
   * @param error Error to log.
   * @deprecated since 5.0. Use CoreErrorHelper.logUnhandledError instead.
   */
  logUnhandledError(message, error) {
    _services_error_helper__WEBPACK_IMPORTED_MODULE_6__.CoreErrorHelper.logUnhandledError(message, error);
  }
  /**
   * Converts an array of objects to an indexed array, using a property of each entry as the key.
   * Every entry will contain an array of the found objects of the property identifier.
   * E.g. [{id: 10, name: 'A'}, {id: 10, name: 'B'}] => {10: [ {id: 10, name: 'A'}, {id: 10, name: 'B'} ] }
   *
   * @param array The array to convert.
   * @param propertyName The name of the property to use as the key. If not provided, the whole item will be used.
   * @param result Object where to put the properties. If not defined, a new object will be created.
   * @returns The object.
   * @deprecated since 5.0. Use CoreArray.toObjectMultiple instead.
   */
  arrayToObjectMultiple(array = [], propertyName, result = {}) {
    return _static_array__WEBPACK_IMPORTED_MODULE_5__.CoreArray.toObjectMultiple(array, propertyName, result);
  }
  /**
   * Compare two objects. This function won't compare functions and proto properties, it's a basic compare.
   * Also, this will only check if itemA's properties are in itemB with same value. This function will still
   * return true if itemB has more properties than itemA.
   *
   * @param itemA First object.
   * @param itemB Second object.
   * @param maxLevels Number of levels to reach if 2 objects are compared.
   * @param level Current deep level (when comparing objects).
   * @param undefinedIsNull True if undefined is equal to null. Defaults to true.
   * @returns Whether both items are equal.
   * @deprecated since 5.0. Use CoreObject.basicLeftCompare instead.
   */
  basicLeftCompare(itemA,
  // eslint-disable-line @typescript-eslint/no-explicit-any
  itemB,
  // eslint-disable-line @typescript-eslint/no-explicit-any
  maxLevels = 0, level = 0, undefinedIsNull = true) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.basicLeftCompare(itemA, itemB, maxLevels, level, undefinedIsNull);
  }
  /**
   * Check if a URL has a redirect.
   *
   * @param url The URL to check.
   * @returns Promise resolved with boolean_ whether there is a redirect.
   * @deprecated since 5.0. Use CoreRedirects.checkRedirect instead.
   */
  checkRedirect(url) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_redirects__WEBPACK_IMPORTED_MODULE_2__.CoreRedirects.checkRedirect(url);
    })();
  }
  /**
   * Close the InAppBrowser window.
   *
   * @deprecated since 5.0. Use CoreOpener.closeInAppBrowser instead.
   */
  closeInAppBrowser() {
    _static_opener__WEBPACK_IMPORTED_MODULE_8__.CoreOpener.closeInAppBrowser();
  }
  /**
   * Get inapp browser instance (if any).
   *
   * @returns IAB instance, undefined if not open.
   * @deprecated since 5.0. Use CoreOpener.getInAppBrowserInstance instead.
   */
  getInAppBrowserInstance() {
    return _static_opener__WEBPACK_IMPORTED_MODULE_8__.CoreOpener.getInAppBrowserInstance();
  }
  /**
   * Check if inapp browser is open.
   *
   * @returns Whether it's open.
   * @deprecated since 5.0. Use CoreOpener.isInAppBrowserOpen instead.
   */
  isInAppBrowserOpen() {
    return _static_opener__WEBPACK_IMPORTED_MODULE_8__.CoreOpener.isInAppBrowserOpen();
  }
  /**
   * Clone a variable. It should be an object, array or primitive type.
   *
   * @param source The variable to clone.
   * @param level Depth we are right now inside a cloned object. It's used to prevent reaching max call stack size.
   * @returns Cloned variable.
   * @deprecated since 5.0. Use CoreUtils.clone instead.
   */
  clone(source, level = 0) {
    return _static_utils__WEBPACK_IMPORTED_MODULE_12__.CoreUtils.clone(source, level);
  }
  /**
   * Execute promises one depending on the previous.
   *
   * @param orderedPromisesData Data to be executed.
   * @deprecated since 5.0 Use CorePromiseUtils.executeOrderedPromises instead.
   */
  executeOrderedPromises(orderedPromisesData) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.executeOrderedPromises(orderedPromisesData);
    })();
  }
  /**
   * Flatten an object, moving subobjects' properties to the first level.
   * It supports 2 notations: dot notation and square brackets.
   * E.g.: {a: {b: 1, c: 2}, d: 3} -> {'a.b': 1, 'a.c': 2, d: 3}
   *
   * @param obj Object to flatten.
   * @param useDotNotation Whether to use dot notation '.' or square brackets '['.
   * @returns Flattened object.
   * @deprecated since 5.0. Use CoreObject.flatten instead.
   */
  flattenObject(obj, useDotNotation) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.flatten(obj, useDotNotation);
  }
  /**
   * Filter the list of site IDs based on a isEnabled function.
   *
   * @param siteIds Site IDs to filter.
   * @param isEnabledFn Function to call for each site. It receives a siteId param and all the params sent to this function
   *                    after 'checkAll'.
   * @param checkAll True if it should check all the sites, false if it should check only 1 and treat them all
   *                 depending on this result.
   * @param args Params to pass to isEnabledFn after the siteId.
   * @returns Promise resolved with the list of enabled sites.
   * @deprecated since 5.0. Use CoreSites.filterEnabledSites instead.
   */
  filterEnabledSites(siteIds, isEnabledFn, checkAll, ...args) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _services_sites__WEBPACK_IMPORTED_MODULE_11__.CoreSites.filterEnabledSites(siteIds, isEnabledFn, checkAll, ...args);
    })();
  }
  /**
   * Given a float, prints it nicely. Localized floats must not be used in calculations!
   * Based on Moodle's format_float.
   *
   * @param float The float to print.
   * @returns Locale float.
   * @deprecated since 5.0. Use CoreUtils.formatFloat on singletons instead.
   */
  formatFloat(float) {
    return _static_utils__WEBPACK_IMPORTED_MODULE_12__.CoreUtils.formatFloat(float);
  }
  /**
   * Returns a tree formatted from a plain list.
   * List has to be sorted by depth to allow this function to work correctly. Errors can be thrown if a child node is
   * processed before a parent node.
   *
   * @param list List to format.
   * @param parentFieldName Name of the parent field to match with children.
   * @param idFieldName Name of the children field to match with parent.
   * @param rootParentId The id of the root.
   * @param maxDepth Max Depth to convert to tree. Children found will be in the last level of depth.
   * @returns Array with the formatted tree, children will be on each node under children field.
   * @deprecated since 5.0. Use CoreUtils.formatTree on singletons instead.
   */
  formatTree(list, parentFieldName = 'parent', idFieldName = 'id', rootParentId = 0, maxDepth = 5) {
    return _static_utils__WEBPACK_IMPORTED_MODULE_12__.CoreUtils.formatTree(list, parentFieldName, idFieldName, rootParentId, maxDepth);
  }
  /**
   * Get country name based on country code.
   *
   * @param code Country code (AF, ES, US, ...).
   * @returns Country name. If the country is not found, return the country code.
   * @deprecated since 5.0. Use CoreCountries.getCountryName instead.
   */
  getCountryName(code) {
    return _static_countries__WEBPACK_IMPORTED_MODULE_9__.CoreCountries.getCountryName(code);
  }
  /**
   * Get list of countries with their code and translated name.
   *
   * @returns Promise resolved with the list of countries.
   * @deprecated since 5.0. Use CoreCountries.getCountryList instead.
   */
  getCountryList() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_countries__WEBPACK_IMPORTED_MODULE_9__.CoreCountries.getCountryList();
    })();
  }
  /**
   * Get list of countries with their code and translated name. Sorted by the name of the country.
   *
   * @returns Promise resolved with the list of countries.
   * @deprecated since 5.0. Use CoreCountries.getCountryListSorted instead.
   */
  getCountryListSorted() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_countries__WEBPACK_IMPORTED_MODULE_9__.CoreCountries.getCountryListSorted();
    })();
  }
  /**
   * Get the mimetype of a file given its URL. It'll try to guess it using the URL, if that fails then it'll
   * perform a HEAD request to get it. It's done in this order because pluginfile.php can return wrong mimetypes.
   * This function is in here instead of MimetypeUtils to prevent circular dependencies.
   *
   * @param url The URL of the file.
   * @returns Promise resolved with the mimetype.
   * @deprecated since 5.0. Use CoreMimetype.getMimeTypeFromUrl instead.
   */
  getMimeTypeFromUrl(url) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getMimeTypeFromUrl(url);
    })();
  }
  /**
   * Get a unique ID for a certain name.
   *
   * @param name The name to get the ID for.
   * @returns Unique ID.
   * @deprecated since 5.0. Use CoreUtils.getUniqueId singleton instead.
   */
  getUniqueId(name) {
    return _static_utils__WEBPACK_IMPORTED_MODULE_12__.CoreUtils.getUniqueId(name);
  }
  /**
   * Check if a file is a FileEntry
   *
   * @param file File.
   * @returns Type guard indicating if the file is a FileEntry.
   * @deprecated since 5.0. Use CoreFile.isFileEntry singleton instead.
   */
  isFileEntry(file) {
    return _static_file_utils__WEBPACK_IMPORTED_MODULE_1__.CoreFileUtils.isFileEntry(file);
  }
  /**
   * Check if an unknown value is a FileEntry.
   *
   * @param file Object to check.
   * @returns Type guard indicating if the file is a FileEntry.
   * @deprecated since 5.0. Use CoreFile.valueIsFileEntry singleton instead.
   */
  valueIsFileEntry(file) {
    return _static_file_utils__WEBPACK_IMPORTED_MODULE_1__.CoreFileUtils.valueIsFileEntry(file);
  }
  /**
   * Check if a value is an object.
   *
   * @param object Variable.
   * @returns Type guard indicating if this is an object.
   * @deprecated since 5.0. Use CoreObject.isObject instead.
   */
  isObject(object) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.isObject(object);
  }
  /**
   * Given a list of files, check if there are repeated names.
   *
   * @param files List of files.
   * @returns String with error message if repeated, false if no repeated.
   * @deprecated since 5.0. Use CoreFileUtils.hasRepeatedFilenames instead.
   */
  hasRepeatedFilenames(files) {
    return _static_file_utils__WEBPACK_IMPORTED_MODULE_1__.CoreFileUtils.hasRepeatedFilenames(files);
  }
  /**
   * Return true if the param is false (bool), 0 (number) or "0" (string).
   *
   * @param value Value to check.
   * @returns Whether the value is false, 0 or "0".
   * @deprecated since 5.0. Use CoreUtils.isFalseOrZero singleton instead.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isFalseOrZero(value) {
    return _static_utils__WEBPACK_IMPORTED_MODULE_12__.CoreUtils.isFalseOrZero(value);
  }
  /**
   * Return true if the param is true (bool), 1 (number) or "1" (string).
   *
   * @param value Value to check.
   * @returns Whether the value is true, 1 or "1".
   * @deprecated since 5.0. Use CoreUtils.isTrueOrOne singleton instead.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isTrueOrOne(value) {
    return _static_utils__WEBPACK_IMPORTED_MODULE_12__.CoreUtils.isTrueOrOne(value);
  }
  /**
   * Given an error returned by a WS call, check if the error is generated by the app or it has been returned by the WebService.
   *
   * @param error Error to check.
   * @returns Whether the error was returned by the WebService.
   * @deprecated since 5.0. Use CoreWSError.isWebServiceError instead.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isWebServiceError(error) {
    return _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_13__.CoreWSError.isWebServiceError(error);
  }
  /**
   * Given an error returned by a WS call, check if the error is a token expired error.
   *
   * @param error Error to check.
   * @returns Whether the error is a token expired error.
   * @deprecated since 5.0. Use CoreWSError.isExpiredTokenError instead.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isExpiredTokenError(error) {
    return _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_13__.CoreWSError.isExpiredTokenError(error);
  }
  /**
   * Given a list (e.g. a,b,c,d,e) this function returns an array of 1->a, 2->b, 3->c etc.
   * Taken from make_menu_from_list on moodlelib.php (not the same but similar).
   *
   * @param list The string to explode into array bits
   * @param defaultLabel Element that will become default option, if not defined, it won't be added.
   * @param separator The separator used within the list string. Default ','.
   * @param defaultValue Element that will become default option value. Default 0.
   * @returns The now assembled array
   * @deprecated since 5.0. Use CoreUtils.makeMenuFromList singleton instead.
   */
  makeMenuFromList(list, defaultLabel, separator = ',', defaultValue) {
    return _static_utils__WEBPACK_IMPORTED_MODULE_12__.CoreUtils.makeMenuFromList(list, defaultLabel, separator, defaultValue);
  }
  /**
   * Merge two arrays, removing duplicate values.
   *
   * @param array1 The first array.
   * @param array2 The second array.
   * @param [key] Key of the property that must be unique. If not specified, the whole entry.
   * @returns Merged array.
   * @deprecated since 5.0. Use CoreArray.mergeWithoutDuplicates instead.
   */
  mergeArraysWithoutDuplicates(array1, array2, key) {
    return _static_array__WEBPACK_IMPORTED_MODULE_5__.CoreArray.mergeWithoutDuplicates(array1, array2, key);
  }
  /**
   * Check if a value isn't null or undefined.
   *
   * @param value Value to check.
   * @returns True if not null and not undefined.
   * @deprecated since 5.0. Will be removed in future versions.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  notNullOrUndefined(value) {
    return value !== undefined && value !== null;
  }
  /**
   * Open a file using platform specific method.
   *
   * @param path The local path of the file to be open.
   * @param options Options.
   * @deprecated since 5.0. Use CoreOpener.openFile instead.
   */
  openFile(_x) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (path, options = {}) {
      yield _static_opener__WEBPACK_IMPORTED_MODULE_8__.CoreOpener.openFile(path, options);
    }).apply(this, arguments);
  }
  /**
   * Open a URL using InAppBrowser.
   * Do not use for files, refer to {@link CoreOpener.openFile}.
   *
   * @param url The URL to open.
   * @param options Override default options passed to InAppBrowser.
   * @returns The opened window.
   *
   * @deprecated since 5.0. Use CoreOpener.openInApp instead.
   */
  openInApp(url, options) {
    return _static_opener__WEBPACK_IMPORTED_MODULE_8__.CoreOpener.openInApp(url, options);
  }
  /**
   * Open a URL using a browser.
   *
   * @param url The URL to open.
   * @param options Options.
   * @deprecated since 5.0. Use CoreOpener.openInBrowser instead.
   */
  openInBrowser(_x2) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (url, options = {}) {
      yield _static_opener__WEBPACK_IMPORTED_MODULE_8__.CoreOpener.openInBrowser(url, options);
    }).apply(this, arguments);
  }
  /**
   * Open an online file using platform specific method.
   * Specially useful for audio and video since they can be streamed.
   *
   * @param url The URL of the file.
   * @deprecated since 5.0. Use CoreOpener.openOnlineFile instead.
   */
  openOnlineFile(url) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_opener__WEBPACK_IMPORTED_MODULE_8__.CoreOpener.openOnlineFile(url);
    })();
  }
  /**
   * Converts an object into an array, losing the keys.
   *
   * @param obj Object to convert.
   * @returns Array with the values of the object but losing the keys.
   * @deprecated since 5.0. Use CoreObject.toArray instead.
   */
  objectToArray(obj) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.toArray(obj);
  }
  /**
   * Converts an object into an array of objects, where each entry is an object containing
   * the key and value of the original object.
   * For example, it can convert {size: 2} into [{name: 'size', value: 2}].
   *
   * @param obj Object to convert.
   * @param keyName Name of the properties where to store the keys.
   * @param valueName Name of the properties where to store the values.
   * @param sortByKey True to sort keys alphabetically, false otherwise. Has priority over sortByValue.
   * @param sortByValue True to sort values alphabetically, false otherwise.
   * @returns Array of objects with the name & value of each property.
   * @deprecated since 5.0. Use CoreObject.toArrayOfObjects instead.
   */
  objectToArrayOfObjects(obj, keyName, valueName, sortByKey, sortByValue) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.toArrayOfObjects(obj, keyName, valueName, sortByKey, sortByValue);
  }
  /**
   * Converts an array of objects into an object with key and value. The opposite of objectToArrayOfObjects.
   * For example, it can convert [{name: 'size', value: 2}] into {size: 2}.
   *
   * @param objects List of objects to convert.
   * @param keyName Name of the properties where the keys are stored.
   * @param valueName Name of the properties where the values are stored.
   * @param keyPrefix Key prefix if neededs to delete it.
   * @returns Object.
   * @deprecated since 5.0. Use CoreObject.toKeyValueMap instead.
   */
  objectToKeyValueMap(objects, keyName, valueName, keyPrefix) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.toKeyValueMap(objects, keyName, valueName, keyPrefix);
  }
  /**
   * Convert an object to a format of GET param. E.g.: {a: 1, b: 2} -> a=1&b=2
   *
   * @param object Object to convert.
   * @param removeEmpty Whether to remove params whose value is null/undefined.
   * @returns GET params.
   * @deprecated since 5.0. Use CoreObject.toGetParams instead.
   */
  objectToGetParams(object, removeEmpty = true) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.toGetParams(object, removeEmpty);
  }
  /**
   * Add a prefix to all the keys in an object.
   *
   * @param data Object.
   * @param prefix Prefix to add.
   * @returns Prefixed object.
   * @deprecated since 5.0. Use CoreObject.prefixKeys instead.
   */
  prefixKeys(data, prefix) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.prefixKeys(data, prefix);
  }
  /**
   * Function to enumerate enum keys.
   *
   * @param enumeration Enumeration object.
   * @returns Keys of the enumeration.
   * @deprecated since 5.0. Use CoreObject.enumKeys instead.
   */
  enumKeys(enumeration) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.enumKeys(enumeration);
  }
  /**
   * Given a promise, returns true if it's rejected or false if it's resolved.
   *
   * @param promise Promise to check
   * @returns Promise resolved with boolean: true if the promise is rejected or false if it's resolved.
   * @deprecated since 5.0. Use CorePromiseUtils.promiseFails instead.
   */
  promiseFails(promise) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.promiseFails(promise);
    })();
  }
  /**
   * Given a promise, returns true if it's resolved or false if it's rejected.
   *
   * @param promise Promise to check
   * @returns Promise resolved with boolean: true if the promise it's resolved or false if it's rejected.
   * @deprecated since 5.0. Use CorePromiseUtils.promiseWorks instead.
   */
  promiseWorks(promise) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.promiseWorks(promise);
    })();
  }
  /**
   * Tests to see whether two arrays or objects have the same value at a particular key.
   * Missing values are replaced by '', and the values are compared with ===.
   * Booleans and numbers are cast to string before comparing.
   *
   * @param obj1 The first object or array.
   * @param obj2 The second object or array.
   * @param key Key to check.
   * @returns Whether the two objects/arrays have the same value (or lack of one) for a given key.
   * @deprecated since 5.0. Use CoreObject.sameAtKeyMissingIsBlank instead.
   */
  sameAtKeyMissingIsBlank(obj1, obj2, key) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.sameAtKeyMissingIsBlank(obj1, obj2, key);
  }
  /**
   * Stringify an object, sorting the properties. It doesn't sort arrays, only object properties. E.g.:
   * {b: 2, a: 1} -> '{"a":1,"b":2}'
   *
   * @param obj Object to stringify.
   * @returns Stringified object.
   * @deprecated since 5.0. Use CoreObject.sortAndStringify instead.
   */
  sortAndStringify(obj) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.sortAndStringify(obj);
  }
  /**
   * Given an object, sort its properties and the properties of all the nested objects.
   *
   * @param obj The object to sort. If it isn't an object, the original value will be returned.
   * @returns Sorted object.
   * @deprecated since 5.0. Use CoreObject.sortProperties instead.
   */
  sortProperties(obj) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.sortProperties(obj);
  }
  /**
   * Given an object, sort its values. Values need to be primitive values, it cannot have subobjects.
   *
   * @param obj The object to sort. If it isn't an object, the original value will be returned.
   * @returns Sorted object.
   * @deprecated since 5.0. Use CoreObject.sortValues instead.
   */
  sortValues(obj) {
    return _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.sortValues(obj);
  }
  /**
   * Set a timeout to a Promise. If the time passes before the Promise is resolved or rejected, it will be automatically
   * rejected.
   *
   * @param promise The promise to timeout.
   * @param time Number of milliseconds of the timeout.
   * @returns Promise with the timeout.
   * @deprecated since 5.0. Use CorePromiseUtils.timeoutPromise instead.
   */
  timeoutPromise(promise, time) {
    return _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.timeoutPromise(promise, time);
  }
  /**
   * Converts locale specific floating point/comma number back to a standard float number.
   * Do NOT try to do any math operations before this conversion on any user submitted floats!
   * Based on Moodle's unformat_float function.
   *
   * @param localeFloat Locale aware float representation.
   * @param strict If true, then check the input and return false if it is not a valid number.
   * @returns False if bad format, empty string if empty value or the parsed float if not.
   * @deprecated since 5.0. Use CoreUtils.unformatFloat on singletons instead.
   */
  unformatFloat(localeFloat, strict) {
    return _static_utils__WEBPACK_IMPORTED_MODULE_12__.CoreUtils.unformatFloat(localeFloat, strict);
  }
  /**
   * Debounce a function so consecutive calls are ignored until a certain time has passed since the last call.
   *
   * @param fn Function to debounce.
   * @param delay Time that must pass until the function is called.
   * @returns Debounced function.
   * @deprecated since 5.0. Use CoreUtils.debounce on singletons instead.
   */
  debounce(fn, delay) {
    return _static_utils__WEBPACK_IMPORTED_MODULE_12__.CoreUtils.debounce(fn, delay);
  }
  /**
   * Throttle a function so consecutive calls are ignored until a certain time has passed since the last executed call.
   *
   * @param fn Function to throttle.
   * @param duration Time that must pass until the function is called.
   * @returns Throttled function.
   * @deprecated since 5.0. Use CoreUtils.throttle on singletons instead.
   */
  throttle(fn, duration) {
    return _static_utils__WEBPACK_IMPORTED_MODULE_12__.CoreUtils.throttle(fn, duration);
  }
  ignoreErrors(promise, fallback) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (promise) {
        return _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(promise, fallback);
      }
      return _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(promise);
    })();
  }
  /**
   * Given some options, check if a file should be opened with showOpenWithDialog.
   *
   * @param options Options.
   * @returns Boolean.
   * @deprecated since 5.0. Use CoreOpener.shouldOpenWithDialog instead.
   */
  shouldOpenWithDialog(options = {}) {
    return _static_opener__WEBPACK_IMPORTED_MODULE_8__.CoreOpener.shouldOpenWithDialog(options);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreUtilsProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreUtilsProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineInjectable"]({
    token: CoreUtilsProvider,
    factory: CoreUtilsProvider.ɵfac,
    providedIn: 'root'
  })))();
}
/**
 * @deprecated since 5.0. Use CoreUtils on singleton instead.
 */
// eslint-disable-next-line @typescript-eslint/no-deprecated
_staticBlock();
const CoreUtils = (0,_singletons__WEBPACK_IMPORTED_MODULE_4__.makeSingleton)(CoreUtilsProvider);

/***/ }

}]);
//# sourceMappingURL=src_core_services_utils_utils_ts.js.map