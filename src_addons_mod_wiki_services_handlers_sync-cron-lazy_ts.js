"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_wiki_services_handlers_sync-cron-lazy_ts"],{

/***/ 8728
/*!*****************************************************************!*\
  !*** ./src/addons/mod/wiki/services/handlers/sync-cron-lazy.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWikiSyncCronHandler: () => (/* binding */ AddonModWikiSyncCronHandler),
/* harmony export */   AddonModWikiSyncCronHandlerLazyService: () => (/* binding */ AddonModWikiSyncCronHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _wiki_sync__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../wiki-sync */ 22357);
/* harmony import */ var _addons_mod_wiki_services_handlers_sync_cron__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/mod/wiki/services/handlers/sync-cron */ 80629);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
var _staticBlock;




/**
 * Synchronization cron handler.
 */
class AddonModWikiSyncCronHandlerLazyService extends _addons_mod_wiki_services_handlers_sync_cron__WEBPACK_IMPORTED_MODULE_2__.AddonModWikiSyncCronHandlerService {
  /**
   * @inheritdoc
   */
  execute(siteId, force) {
    return _wiki_sync__WEBPACK_IMPORTED_MODULE_1__.AddonModWikiSync.syncAllWikis(siteId, force);
  }
  /**
   * @inheritdoc
   */
  getInterval() {
    return _wiki_sync__WEBPACK_IMPORTED_MODULE_1__.AddonModWikiSync.syncInterval;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModWikiSyncCronHandlerLazyService_BaseFactory;
    return function AddonModWikiSyncCronHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWikiSyncCronHandlerLazyService_BaseFactory || (ɵAddonModWikiSyncCronHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](AddonModWikiSyncCronHandlerLazyService)))(__ngFactoryType__ || AddonModWikiSyncCronHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: AddonModWikiSyncCronHandlerLazyService,
    factory: AddonModWikiSyncCronHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWikiSyncCronHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_0__.makeSingleton)(AddonModWikiSyncCronHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_wiki_services_handlers_sync-cron-lazy_ts.js.map