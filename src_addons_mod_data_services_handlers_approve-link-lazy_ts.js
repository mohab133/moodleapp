"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_services_handlers_approve-link-lazy_ts"],{

/***/ 94126
/*!********************************************************************!*\
  !*** ./src/addons/mod/data/services/handlers/approve-link-lazy.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataApproveLinkHandler: () => (/* binding */ AddonModDataApproveLinkHandler),
/* harmony export */   AddonModDataApproveLinkHandlerLazyService: () => (/* binding */ AddonModDataApproveLinkHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _data_helper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../data-helper */ 57934);
/* harmony import */ var _addons_mod_data_services_handlers_approve_link__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @addons/mod/data/services/handlers/approve-link */ 15723);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;




/**
 * Content links handler for database approve/disapprove entry.
 * Match mod/data/view.php?d=6&approve=5 with a valid data id and entryid.
 */
class AddonModDataApproveLinkHandlerLazyService extends _addons_mod_data_services_handlers_approve_link__WEBPACK_IMPORTED_MODULE_3__.AddonModDataApproveLinkHandlerService {
  /**
   * @inheritdoc
   */
  handleAction(siteId, params, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const dataId = parseInt(params.d, 10);
      const entryId = parseInt(params.approve, 10) || parseInt(params.disapprove, 10);
      const approve = parseInt(params.approve, 10) ? true : false;
      yield _data_helper__WEBPACK_IMPORTED_MODULE_2__.AddonModDataHelper.approveOrDisapproveEntry(dataId, entryId, approve, courseId, siteId);
    })();
  }
  /**
   * @inheritdoc
   */
  isEnabled(siteId, url, params) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (params.d === undefined || params.approve === undefined && params.disapprove === undefined) {
        // Required fields not defined. Cannot treat the URL.
        return false;
      }
      return true;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModDataApproveLinkHandlerLazyService_BaseFactory;
    return function AddonModDataApproveLinkHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModDataApproveLinkHandlerLazyService_BaseFactory || (ɵAddonModDataApproveLinkHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetInheritedFactory"](AddonModDataApproveLinkHandlerLazyService)))(__ngFactoryType__ || AddonModDataApproveLinkHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
    token: AddonModDataApproveLinkHandlerLazyService,
    factory: AddonModDataApproveLinkHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModDataApproveLinkHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(AddonModDataApproveLinkHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_services_handlers_approve-link-lazy_ts.js.map