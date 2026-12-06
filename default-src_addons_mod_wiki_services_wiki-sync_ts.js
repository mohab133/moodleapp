"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_wiki_services_wiki-sync_ts"],{

/***/ 22357
/*!***************************************************!*\
  !*** ./src/addons/mod/wiki/services/wiki-sync.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWikiSync: () => (/* binding */ AddonModWikiSync),
/* harmony export */   AddonModWikiSyncProvider: () => (/* binding */ AddonModWikiSyncProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_base_sync__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/base-sync */ 42008);
/* harmony import */ var _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/errors/network-error */ 49446);
/* harmony import */ var _features_course_services_log_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/log-helper */ 97254);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _wiki__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./wiki */ 67981);
/* harmony import */ var _wiki_offline__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./wiki-offline */ 59379);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../constants */ 51069);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;















/**
 * Service to sync wikis.
 */
class AddonModWikiSyncProvider extends _classes_base_sync__WEBPACK_IMPORTED_MODULE_1__.CoreSyncBaseProvider {
  constructor() {
    super('AddonModWikiSyncProvider');
    this.componentTranslatableString = 'wiki';
  }
  /**
   * Get a string to identify a subwiki. If it doesn't have a subwiki ID it will be identified by wiki ID, user ID and group ID.
   *
   * @param subwikiId Subwiki ID. If not defined, wikiId, userId and groupId should be defined.
   * @param wikiId Wiki ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param userId User ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param groupId Group ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @returns Identifier.
   */
  getSubwikiBlockId(subwikiId, wikiId, userId, groupId) {
    subwikiId = _wiki_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModWikiOffline.convertToPositiveNumber(subwikiId);
    if (subwikiId && subwikiId > 0) {
      return String(subwikiId);
    }
    wikiId = _wiki_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModWikiOffline.convertToPositiveNumber(wikiId);
    userId = _wiki_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModWikiOffline.convertToPositiveNumber(userId);
    groupId = _wiki_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModWikiOffline.convertToPositiveNumber(groupId);
    return `${wikiId}:${userId}:${groupId}`;
  }
  /**
   * Try to synchronize all the wikis in a certain site or in all sites.
   *
   * @param siteId Site ID to sync. If not defined, sync all sites.
   * @param force Whether to force sync not depending on last execution.
   * @returns Promise resolved if sync is successful, rejected if sync fails.
   */
  syncAllWikis(siteId, force) {
    return this.syncOnSites('all wikis', siteId => this.syncAllWikisFunc(!!force, siteId), siteId);
  }
  /**
   * Sync all wikis on a site.
   *
   * @param force Whether to force sync not depending on last execution.
   * @param siteId Site ID to sync.
   * @returns Promise resolved if sync is successful, rejected if sync fails.
   */
  syncAllWikisFunc(force, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get all the pages created in offline.
      const pages = yield _wiki_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModWikiOffline.getAllNewPages(siteId);
      const subwikis = {};
      // Sync all subwikis.
      yield Promise.all(pages.map(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (page) {
          const index = _this.getSubwikiBlockId(page.subwikiid, page.wikiid, page.userid, page.groupid);
          if (subwikis[index]) {
            // Already synced.
            return;
          }
          subwikis[index] = true;
          const result = force ? yield _this.syncSubwiki(page.subwikiid, page.wikiid, page.userid, page.groupid, siteId) : yield _this.syncSubwikiIfNeeded(page.subwikiid, page.wikiid, page.userid, page.groupid, siteId);
          if (result?.updated) {
            // Sync successful, send event.
            _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WIKI_AUTO_SYNCED, {
              siteId: siteId,
              subwikiId: page.subwikiid,
              wikiId: page.wikiid,
              userId: page.userid,
              groupId: page.groupid,
              created: result.created,
              discarded: result.discarded,
              warnings: result.warnings
            });
          }
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }()));
    })();
  }
  /**
   * Sync a subwiki only if a certain time has passed since the last time.
   *
   * @param subwikiId Subwiki ID. If not defined, wikiId, userId and groupId should be defined.
   * @param wikiId Wiki ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param userId User ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param groupId Group ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when subwiki is synced or doesn't need to be synced.
   */
  syncSubwikiIfNeeded(subwikiId, wikiId, userId, groupId, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const blockId = _this2.getSubwikiBlockId(subwikiId, wikiId, userId, groupId);
      const needed = yield _this2.isSyncNeeded(blockId, siteId);
      if (needed) {
        return _this2.syncSubwiki(subwikiId, wikiId, userId, groupId, siteId);
      }
    })();
  }
  /**
   * Synchronize a subwiki.
   *
   * @param subwikiId Subwiki ID. If not defined, wikiId, userId and groupId should be defined.
   * @param wikiId Wiki ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param userId User ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param groupId Group ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  syncSubwiki(subwikiId, wikiId, userId, groupId, siteId) {
    siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId();
    const subwikiBlockId = this.getSubwikiBlockId(subwikiId, wikiId, userId, groupId);
    const currentSyncPromise = this.getOngoingSync(subwikiBlockId, siteId);
    if (currentSyncPromise) {
      // There's already a sync ongoing for this subwiki, return the promise.
      return currentSyncPromise;
    }
    // Verify that subwiki isn't blocked.
    if (_services_sync__WEBPACK_IMPORTED_MODULE_7__.CoreSync.isBlocked(_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WIKI_COMPONENT, subwikiBlockId, siteId)) {
      this.logger.debug(`Cannot sync subwiki ${subwikiBlockId} because it is blocked.`);
      throw new _classes_base_sync__WEBPACK_IMPORTED_MODULE_1__.CoreSyncBlockedError(_singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.errorsyncblocked', {
        $a: this.componentTranslate
      }));
    }
    this.logger.debug(`Try to sync subwiki ${subwikiBlockId}`);
    return this.addOngoingSync(subwikiBlockId, this.performSyncSubwiki(subwikiId, wikiId, userId, groupId, siteId), siteId);
  }
  /**
   * Synchronize a subwiki.
   *
   * @param subwikiId Subwiki ID. If not defined, wikiId, userId and groupId should be defined.
   * @param wikiId Wiki ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param userId User ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param groupId Group ID. Optional, will be used to create the subwiki if subwiki ID not provided.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  performSyncSubwiki(subwikiId, wikiId, userId, groupId, siteId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const result = {
        warnings: [],
        updated: false,
        created: [],
        discarded: []
      };
      const subwikiBlockId = _this3.getSubwikiBlockId(subwikiId, wikiId, userId, groupId);
      // Get offline pages to be sent.
      const pages = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_wiki_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModWikiOffline.getSubwikiNewPages(subwikiId, wikiId, userId, groupId, siteId), []);
      if (!pages || !pages.length) {
        // Nothing to sync.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_this3.setSyncTime(subwikiBlockId, siteId));
        return result;
      }
      if (!_services_network__WEBPACK_IMPORTED_MODULE_4__.CoreNetwork.isOnline()) {
        // Cannot sync in offline.
        throw new _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_2__.CoreNetworkError();
      }
      // Send the pages.
      yield Promise.all(pages.map(/*#__PURE__*/function () {
        var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (page) {
          try {
            const pageId = yield _wiki__WEBPACK_IMPORTED_MODULE_11__.AddonModWiki.newPageOnline(page.title, page.cachedcontent, {
              subwikiId,
              wikiId,
              userId,
              groupId,
              siteId
            });
            result.updated = true;
            result.created.push({
              pageId: pageId,
              title: page.title
            });
            // Delete the local page.
            yield _wiki_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModWikiOffline.deleteNewPage(page.title, subwikiId, wikiId, userId, groupId, siteId);
          } catch (error) {
            if (!_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_8__.CoreWSError.isWebServiceError(error)) {
              // Couldn't connect to server, reject.
              throw error;
            }
            // The WebService has thrown an error, this means that the page cannot be submitted. Delete it.
            yield _wiki_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModWikiOffline.deleteNewPage(page.title, subwikiId, wikiId, userId, groupId, siteId);
            result.updated = true;
            // Page deleted, add the page to discarded pages and add a warning.
            const warning = _this3.getOfflineDataDeletedWarning(page.title, error);
            result.discarded.push({
              title: page.title,
              warning: warning
            });
            result.warnings.push(warning);
          }
        });
        return function (_x2) {
          return _ref2.apply(this, arguments);
        };
      }()));
      // Sync finished, set sync time.
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_this3.setSyncTime(subwikiBlockId, siteId));
      return result;
    })();
  }
  /**
   * Tries to synchronize a wiki.
   *
   * @param wikiId Wiki ID.
   * @param courseId Course ID.
   * @param cmId Wiki course module ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  syncWiki(wikiId, courseId, cmId, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId();
      // Sync offline logs.
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_features_course_services_log_helper__WEBPACK_IMPORTED_MODULE_3__.CoreCourseLogHelper.syncActivity(_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WIKI_COMPONENT_LEGACY, wikiId, siteId));
      // Sync is done at subwiki level, get all the subwikis.
      const subwikis = yield _wiki__WEBPACK_IMPORTED_MODULE_11__.AddonModWiki.getSubwikis(wikiId, {
        cmId,
        siteId
      });
      const result = {
        warnings: [],
        updated: false,
        subwikis: {},
        siteId: siteId
      };
      yield Promise.all(subwikis.map(/*#__PURE__*/function () {
        var _ref3 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (subwiki) {
          const data = yield _this4.syncSubwiki(subwiki.id, subwiki.wikiid, subwiki.userid, subwiki.groupid, siteId);
          if (data && data.updated) {
            result.warnings = result.warnings.concat(data.warnings);
            result.updated = true;
            result.subwikis[subwiki.id] = {
              created: data.created,
              discarded: data.discarded
            };
          }
        });
        return function (_x3) {
          return _ref3.apply(this, arguments);
        };
      }()));
      if (result.updated) {
        const promises = [];
        // Something has changed, invalidate data.
        if (wikiId) {
          promises.push(_wiki__WEBPACK_IMPORTED_MODULE_11__.AddonModWiki.invalidateSubwikis(wikiId));
          promises.push(_wiki__WEBPACK_IMPORTED_MODULE_11__.AddonModWiki.invalidateSubwikiPages(wikiId));
          promises.push(_wiki__WEBPACK_IMPORTED_MODULE_11__.AddonModWiki.invalidateSubwikiFiles(wikiId));
        }
        if (courseId) {
          promises.push(_wiki__WEBPACK_IMPORTED_MODULE_11__.AddonModWiki.invalidateWikiData(courseId));
        }
        if (cmId) {
          promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_5__.CoreGroups.invalidateActivityAllowedGroups(cmId));
          promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_5__.CoreGroups.invalidateActivityGroupMode(cmId));
        }
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(Promise.all(promises));
      }
      return result;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWikiSyncProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWikiSyncProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineInjectable"]({
    token: AddonModWikiSyncProvider,
    factory: AddonModWikiSyncProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWikiSync = (0,_singletons__WEBPACK_IMPORTED_MODULE_9__.makeSingleton)(AddonModWikiSyncProvider);

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_wiki_services_wiki-sync_ts.js.map