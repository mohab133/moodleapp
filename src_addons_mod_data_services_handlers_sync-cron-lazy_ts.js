"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_services_handlers_sync-cron-lazy_ts"],{

/***/ 46300
/*!*****************************************************************!*\
  !*** ./src/addons/mod/data/services/handlers/sync-cron-lazy.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataSyncCronHandler: () => (/* binding */ AddonModDataSyncCronHandler),
/* harmony export */   AddonModDataSyncCronHandlerLazyService: () => (/* binding */ AddonModDataSyncCronHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _data_sync__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../data-sync */ 6677);
/* harmony import */ var _addons_mod_data_services_handlers_sync_cron__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/mod/data/services/handlers/sync-cron */ 92145);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
var _staticBlock;




/**
 * Synchronization cron handler.
 */
class AddonModDataSyncCronHandlerLazyService extends _addons_mod_data_services_handlers_sync_cron__WEBPACK_IMPORTED_MODULE_2__.AddonModDataSyncCronHandlerService {
  /**
   * @inheritdoc
   */
  execute(siteId, force) {
    return _data_sync__WEBPACK_IMPORTED_MODULE_1__.AddonModDataSync.syncAllDatabases(siteId, force);
  }
  /**
   * @inheritdoc
   */
  getInterval() {
    return _data_sync__WEBPACK_IMPORTED_MODULE_1__.AddonModDataSync.syncInterval;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModDataSyncCronHandlerLazyService_BaseFactory;
    return function AddonModDataSyncCronHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModDataSyncCronHandlerLazyService_BaseFactory || (ɵAddonModDataSyncCronHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](AddonModDataSyncCronHandlerLazyService)))(__ngFactoryType__ || AddonModDataSyncCronHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: AddonModDataSyncCronHandlerLazyService,
    factory: AddonModDataSyncCronHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModDataSyncCronHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_0__.makeSingleton)(AddonModDataSyncCronHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_services_handlers_sync-cron-lazy_ts.js.map