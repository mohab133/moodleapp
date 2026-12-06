"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_services_utils_text_ts"],{

/***/ 83568
/*!*****************************************!*\
  !*** ./src/core/services/utils/text.ts ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreTextUtilsProvider: () => (/* binding */ CoreTextUtilsProvider)
/* harmony export */ });
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
var _staticBlock;



/**
 * "Utils" service with helper functions for text.
 *
 * @deprecated since 4.5. Some of the functions have been moved to CoreText but not all of them, check function deprecation message.
 */
class CoreTextUtilsProvider {
  /**
   * Formats a text, in HTML replacing new lines by correct html new lines.
   *
   * @param text Text to format.
   * @returns Formatted text.
   *
   * @deprecated since 4.5. Use CoreText.formatHtmlLines instead.
   */
  formatHtmlLines(text) {
    return _static_text__WEBPACK_IMPORTED_MODULE_0__.CoreText.formatHtmlLines(text);
  }
  /**
   * Get the error message from an error object.
   *
   * @param error Error.
   * @returns Error message, undefined if not found.
   *
   * @deprecated since 4.5. Use CoreErrorHelper.getErrorMessageFromError instead.
   */
  getErrorMessageFromError(error) {
    return _services_error_helper__WEBPACK_IMPORTED_MODULE_1__.CoreErrorHelper.getErrorMessageFromError(error);
  }
  /**
   * Same as Javascript's JSON.parse, but it will handle errors.
   *
   * @param json JSON text.
   * @param defaultValue Default value to return if the parse fails. Defaults to the original value.
   * @param logErrorFn An error to call with the exception to log the error. If not supplied, no error.
   * @returns JSON parsed as object or what it gets.
   *
   * @deprecated since 4.5. Use CoreText.parseJSON instead.
   */
  parseJSON(json, defaultValue, logErrorFn) {
    return _static_text__WEBPACK_IMPORTED_MODULE_0__.CoreText.parseJSON(json, defaultValue, logErrorFn);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreTextUtilsProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreTextUtilsProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: CoreTextUtilsProvider,
    factory: CoreTextUtilsProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_services_utils_text_ts.js.map