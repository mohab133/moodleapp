"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_services_handlers_sync-cron-lazy_ts"],{

/***/ 51531
/*!*********************************************************************!*\
  !*** ./src/addons/mod/workshop/services/handlers/sync-cron-lazy.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopSyncCronHandler: () => (/* binding */ AddonModWorkshopSyncCronHandler),
/* harmony export */   AddonModWorkshopSyncCronHandlerLazyService: () => (/* binding */ AddonModWorkshopSyncCronHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _workshop_sync__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../workshop-sync */ 36553);
/* harmony import */ var _sync_cron__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sync-cron */ 70084);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
var _staticBlock;




/**
 * Synchronization cron handler.
 */
class AddonModWorkshopSyncCronHandlerLazyService extends _sync_cron__WEBPACK_IMPORTED_MODULE_2__.AddonModWorkshopSyncCronHandlerService {
  /**
   * @inheritdoc
   */
  execute(siteId, force) {
    return _workshop_sync__WEBPACK_IMPORTED_MODULE_1__.AddonModWorkshopSync.syncAllWorkshops(siteId, force);
  }
  /**
   * @inheritdoc
   */
  getInterval() {
    return _workshop_sync__WEBPACK_IMPORTED_MODULE_1__.AddonModWorkshopSync.syncInterval;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModWorkshopSyncCronHandlerLazyService_BaseFactory;
    return function AddonModWorkshopSyncCronHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWorkshopSyncCronHandlerLazyService_BaseFactory || (ɵAddonModWorkshopSyncCronHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](AddonModWorkshopSyncCronHandlerLazyService)))(__ngFactoryType__ || AddonModWorkshopSyncCronHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: AddonModWorkshopSyncCronHandlerLazyService,
    factory: AddonModWorkshopSyncCronHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWorkshopSyncCronHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_0__.makeSingleton)(AddonModWorkshopSyncCronHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_services_handlers_sync-cron-lazy_ts.js.map