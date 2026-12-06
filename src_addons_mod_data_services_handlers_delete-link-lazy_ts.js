"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_services_handlers_delete-link-lazy_ts"],{

/***/ 24052
/*!*******************************************************************!*\
  !*** ./src/addons/mod/data/services/handlers/delete-link-lazy.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataDeleteLinkHandler: () => (/* binding */ AddonModDataDeleteLinkHandler),
/* harmony export */   AddonModDataDeleteLinkHandlerLazyService: () => (/* binding */ AddonModDataDeleteLinkHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _data_helper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../data-helper */ 57934);
/* harmony import */ var _addons_mod_data_services_handlers_delete_link__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @addons/mod/data/services/handlers/delete-link */ 96665);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;




/**
 * Content links handler for database delete entry.
 * Match mod/data/view.php?d=6&delete=5 with a valid data id and entryid.
 */
class AddonModDataDeleteLinkHandlerLazyService extends _addons_mod_data_services_handlers_delete_link__WEBPACK_IMPORTED_MODULE_3__.AddonModDataDeleteLinkHandlerService {
  /**
   * @inheritdoc
   */
  handleAction(siteId, params, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const dataId = parseInt(params.d, 10);
      const entryId = parseInt(params.delete, 10);
      yield _data_helper__WEBPACK_IMPORTED_MODULE_2__.AddonModDataHelper.showDeleteEntryModal(dataId, entryId, courseId, siteId);
    })();
  }
  /**
   * @inheritdoc
   */
  isEnabled(siteId, url, params) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (params.d === undefined || params.delete === undefined) {
        // Required fields not defined. Cannot treat the URL.
        return false;
      }
      return true;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModDataDeleteLinkHandlerLazyService_BaseFactory;
    return function AddonModDataDeleteLinkHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModDataDeleteLinkHandlerLazyService_BaseFactory || (ɵAddonModDataDeleteLinkHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetInheritedFactory"](AddonModDataDeleteLinkHandlerLazyService)))(__ngFactoryType__ || AddonModDataDeleteLinkHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
    token: AddonModDataDeleteLinkHandlerLazyService,
    factory: AddonModDataDeleteLinkHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModDataDeleteLinkHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(AddonModDataDeleteLinkHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_services_handlers_delete-link-lazy_ts.js.map