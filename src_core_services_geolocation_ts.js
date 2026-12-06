"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_services_geolocation_ts"],{

/***/ 98347
/*!******************************************!*\
  !*** ./src/core/services/geolocation.ts ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreGeolocation: () => (/* binding */ CoreGeolocation),
/* harmony export */   CoreGeolocationError: () => (/* binding */ CoreGeolocationError),
/* harmony export */   CoreGeolocationErrorReason: () => (/* binding */ CoreGeolocationErrorReason),
/* harmony export */   CoreGeolocationProvider: () => (/* binding */ CoreGeolocationProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;





/**
 * @deprecated since 5.0. Geo location is no longer available in the app.
 */
class CoreGeolocationProvider {
  constructor() {
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_3__.CoreLogger.getInstance('CoreGeolocationProvider');
  }
  /**
   * Get current user coordinates.
   *
   * @throws {CoreGeolocationError}
   * @returns Promise resolved with the geolocation coordinates.
   * @deprecated since 5.0. Geo location is no longer available in the app.
   */
  getCoordinates() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.locationnolongeravailable', {
        howToObtain: _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.howtoobtaincoordinates', {
          url: _static_url__WEBPACK_IMPORTED_MODULE_4__.CoreUrl.buildMapsURL()
        })
      }));
    })();
  }
  /**
   * Make sure that using device location has been authorized and ask for permission if it hasn't.
   *
   * @deprecated since 5.0. Geo location is no longer available in the app.
   */
  authorizeLocation() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return;
    })();
  }
  /**
   * Make sure that location is enabled and open settings to enable it if necessary.
   *
   * @deprecated since 5.0. Geo location is no longer available in the app.
   */
  enableLocation() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return;
    })();
  }
  /**
   * Prechecks if it can request location services.
   *
   * @returns If location can be requested.
   * @deprecated since 5.0. Geo location is no longer available in the app.
   */
  canRequest() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return false;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreGeolocationProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreGeolocationProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
    token: CoreGeolocationProvider,
    factory: CoreGeolocationProvider.ɵfac,
    providedIn: 'root'
  })))();
}
/**
 * @deprecated since 5.0. Geo location is no longer available in the app.
 */
_staticBlock();
const CoreGeolocation = (0,_singletons__WEBPACK_IMPORTED_MODULE_2__.makeSingleton)(CoreGeolocationProvider); // eslint-disable-line @typescript-eslint/no-deprecated
/**
 * @deprecated since 5.0. Geo location is no longer available in the app.
 */
var CoreGeolocationErrorReason;
(function (CoreGeolocationErrorReason) {
  CoreGeolocationErrorReason["PERMISSION_DENIED"] = "permission-denied";
  CoreGeolocationErrorReason["LOCATION_NOT_ENABLED"] = "location-not-enabled";
})(CoreGeolocationErrorReason || (CoreGeolocationErrorReason = {}));
/**
 * @deprecated since 5.0. Geo location is no longer available in the app.
 */
class CoreGeolocationError extends _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError {
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  constructor(reason) {
    super(`GeolocationError: ${reason}`);
    this.reason = reason;
  }
}

/***/ }

}]);
//# sourceMappingURL=src_core_services_geolocation_ts.js.map