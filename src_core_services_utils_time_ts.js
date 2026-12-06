"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_services_utils_time_ts"],{

/***/ 16474
/*!*****************************************!*\
  !*** ./src/core/services/utils/time.ts ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreTimeUtils: () => (/* binding */ CoreTimeUtils),
/* harmony export */   CoreTimeUtilsProvider: () => (/* binding */ CoreTimeUtilsProvider)
/* harmony export */ });
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
var _staticBlock;



/**
 * "Utils" service with helper functions for date and time.
 *
 * @deprecated since 5.0 use CoreTime instead.
 */
class CoreTimeUtilsProvider {
  /**
   * Convert a PHP format to a DayJS format.
   *
   * @param format PHP format.
   * @returns Converted format.
   * @deprecated since 5.0. Use CoreTime.convertPHPToJSDateFormat instead.
   */
  convertPHPToMoment(format) {
    return _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.convertPHPToJSDateFormat(format);
  }
  /**
   * Fix format to use in an ion-datetime.
   *
   * @param format Format to use.
   * @returns Fixed format.
   * @deprecated since 5.0. Use CoreTime.fixFormatForDatetime instead.
   */
  fixFormatForDatetime(format) {
    return _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.fixFormatForDatetime(format);
  }
  /**
   * Return the current timestamp in a "readable" format: YYYYMMDDHHmmSS.
   *
   * @returns The readable timestamp.
   * @deprecated since 5.0. Use CoreTime.timestamp instead.
   */
  readableTimestamp() {
    return _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.readableTimestamp();
  }
  /**
   * Return the current timestamp (UNIX format, seconds).
   *
   * @returns The current timestamp in seconds.
   * @deprecated since 5.0. Use CoreTime.timestamp instead.
   */
  timestamp() {
    return _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.timestamp();
  }
  /**
   * Convert a timestamp into a readable date.
   *
   * @param timestamp Timestamp in milliseconds.
   * @param format The format to use (lang key). Defaults to core.strftimedaydatetime.
   * @param convert If true (default), convert the format from PHP to DayJS. Set it to false for DayJS formats.
   * @param fixDay If true (default) then the leading zero from %d is removed.
   * @param fixHour If true (default) then the leading zero from %I is removed.
   * @returns Readable date.
   * @deprecated since 5.0. Use CoreTime.userDate instead.
   */
  userDate(timestamp, format, convert = true, fixDay = true, fixHour = true) {
    return _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.userDate(timestamp, format, convert, fixDay, fixHour);
  }
  /**
   * Convert a timestamp to the format to set to a datetime input.
   *
   * @param timestamp Timestamp to convert (in ms). If not provided, current time.
   * @returns Formatted time.
   * @deprecated since 5.0. Use CoreTime.toDatetimeFormat instead.
   */
  toDatetimeFormat(timestamp) {
    return _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.toDatetimeFormat(timestamp);
  }
  /**
   * Return the localized ISO format (i.e DDMMYY) from the localized DayJS format. Useful for translations.
   * DO NOT USE this function for ion-datetime format. DayJS escapes characters with [], but ion-datetime doesn't support it.
   *
   * @param localizedFormat Format to use.
   * @returns Localized ISO format.
   * @deprecated since 5.0. Use CoreTime.getLocalizedDateFormat instead.
   */
  getLocalizedDateFormat(localizedFormat) {
    return _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.getLocalizedDateFormat(localizedFormat);
  }
  /**
   * For a given timestamp get the midnight value in the user's timezone.
   *
   * The calculation is performed relative to the user's midnight timestamp
   * for today to ensure that timezones are preserved.
   *
   * @param timestamp The timestamp to calculate from. If not defined, return today's midnight.
   * @returns The midnight value of the user's timestamp.
   * @deprecated since 5.0. Use CoreTime.getMidnightForTimestamp instead.
   */
  getMidnightForTimestamp(timestamp) {
    return _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.getMidnightForTimestamp(timestamp);
  }
  /**
   * Get the default max year for datetime inputs.
   *
   * @returns The maximum year for datetime inputs.
   * @deprecated since 5.0. Use CoreTime.getDatetimeDefaultMax instead.
   */
  getDatetimeDefaultMax() {
    return _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.getDatetimeDefaultMax();
  }
  /**
   * Get the default min year for datetime inputs.
   *
   * @returns The minimum year for datetime inputs.
   * @deprecated since 5.0. Use CoreTime.getDatetimeDefaultMin instead.
   */
  getDatetimeDefaultMin() {
    return _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.getDatetimeDefaultMin();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreTimeUtilsProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreTimeUtilsProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: CoreTimeUtilsProvider,
    factory: CoreTimeUtilsProvider.ɵfac,
    providedIn: 'root'
  })))();
}
/**
 * @deprecated since 5.0. Use CoreTime instead.
 */
// eslint-disable-next-line @typescript-eslint/no-deprecated
_staticBlock();
const CoreTimeUtils = (0,_singletons__WEBPACK_IMPORTED_MODULE_0__.makeSingleton)(CoreTimeUtilsProvider);

/***/ }

}]);
//# sourceMappingURL=src_core_services_utils_time_ts.js.map