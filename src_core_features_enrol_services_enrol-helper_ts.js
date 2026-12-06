"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_enrol_services_enrol-helper_ts"],{

/***/ 33499
/*!**********************************************************!*\
  !*** ./src/core/features/enrol/services/enrol-helper.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreEnrolHelper: () => (/* binding */ CoreEnrolHelper),
/* harmony export */   CoreEnrolHelperService: () => (/* binding */ CoreEnrolHelperService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./enrol-delegate */ 59656);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _enrol__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./enrol */ 4838);
/* harmony import */ var _static_array__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/array */ 16406);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;






/**
 * Service that provides helper functions for enrolment plugins.
 */
class CoreEnrolHelperService {
  /**
   * Get enrolment icons to show enrol status.
   *
   * @param methodTypes List of enrolment types to show.
   * @param courseId Course Id.
   * @returns Enrolment icons to show.
   */
  getEnrolmentIcons(methodTypes, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      methodTypes = _static_array__WEBPACK_IMPORTED_MODULE_5__.CoreArray.unique(methodTypes);
      let enrolmentIcons = [];
      let addBrowserOption = false;
      const promises = methodTypes.map(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (type) {
          const enrolIcons = yield _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolDelegate.getInfoIcons(type, courseId);
          if (enrolIcons.length) {
            enrolmentIcons = enrolmentIcons.concat(enrolIcons);
            return;
          }
          const action = _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolDelegate.getEnrolmentAction(type);
          addBrowserOption = addBrowserOption || action === _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolAction.BROWSER;
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
      yield Promise.all(promises);
      if (addBrowserOption) {
        enrolmentIcons.push({
          className: 'enrol_browser',
          label: 'core.courses.otherenrolments',
          icon: 'fas-up-right-from-square'
        });
      }
      if (enrolmentIcons.length === 0) {
        enrolmentIcons.push({
          className: 'enrol_locked',
          label: 'core.courses.notenrollable',
          icon: 'fas-lock'
        });
      }
      return enrolmentIcons;
    })();
  }
  /**
   * Get enrolment methods divided by type.
   *
   * @param courseId Course Id.
   * @param allMethodTypes List of enrolment methods returned by getCourseByField.
   * @returns Enrolment info divided by types.
   */
  getEnrolmentsByType(courseId, allMethodTypes) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Don't use getSupportedCourseEnrolmentMethods to treat unsupported methods and methods with disabled status.
      const enrolmentMethods = yield _enrol__WEBPACK_IMPORTED_MODULE_4__.CoreEnrol.getCourseEnrolmentMethods(courseId);
      const self = [];
      const guest = [];
      let hasBrowser = false;
      let hasNotSupported = false;
      enrolmentMethods.forEach(method => {
        if (!_static_utils__WEBPACK_IMPORTED_MODULE_3__.CoreUtils.isTrueOrOne(method.status)) {
          return;
        }
        const action = _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolDelegate.getEnrolmentAction(method.type);
        switch (action) {
          case _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolAction.SELF:
            self.push(method);
            break;
          case _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolAction.GUEST:
            guest.push(method);
            break;
          case _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolAction.BROWSER:
            hasBrowser = true;
            break;
          case _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolAction.NOT_SUPPORTED:
            hasNotSupported = true;
            break;
        }
      });
      // Now treat the methods returned by getCourseByField but not by getCourseEnrolmentMethods.
      allMethodTypes?.forEach(type => {
        if (enrolmentMethods.some(method => method.type === type)) {
          return; // Already treated.
        }
        const action = _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolDelegate.getEnrolmentAction(type);
        hasBrowser = hasBrowser || action === _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolAction.BROWSER;
        hasNotSupported = hasNotSupported || action === _enrol_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreEnrolAction.NOT_SUPPORTED;
      });
      return {
        self,
        guest,
        hasBrowser,
        hasNotSupported
      };
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreEnrolHelperService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreEnrolHelperService)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjectable"]({
    token: CoreEnrolHelperService,
    factory: CoreEnrolHelperService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreEnrolHelper = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(CoreEnrolHelperService);

/***/ }

}]);
//# sourceMappingURL=src_core_features_enrol_services_enrol-helper_ts.js.map