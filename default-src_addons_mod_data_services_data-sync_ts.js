"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_data_services_data-sync_ts"],{

/***/ 6677
/*!***************************************************!*\
  !*** ./src/addons/mod/data/services/data-sync.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataSync: () => (/* binding */ AddonModDataSync),
/* harmony export */   AddonModDataSyncProvider: () => (/* binding */ AddonModDataSyncProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_base_sync__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/base-sync */ 42008);
/* harmony import */ var _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/errors/network-error */ 49446);
/* harmony import */ var _features_course_classes_activity_sync__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/classes/activity-sync */ 37690);
/* harmony import */ var _features_course_services_log_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/log-helper */ 97254);
/* harmony import */ var _features_rating_services_rating_sync__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/rating/services/rating-sync */ 82308);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./data */ 23917);
/* harmony import */ var _data_helper__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./data-helper */ 57934);
/* harmony import */ var _data_offline__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./data-offline */ 57587);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../constants */ 95209);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;




















/**
 * Service to sync databases.
 */
class AddonModDataSyncProvider extends _features_course_classes_activity_sync__WEBPACK_IMPORTED_MODULE_3__.CoreCourseActivitySyncBaseProvider {
  constructor() {
    super('AddonModDataSyncProvider');
    this.componentTranslatableString = 'data';
  }
  /**
   * Check if a database has data to synchronize.
   *
   * @param dataId Database ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with boolean: true if has data to sync, false otherwise.
   */
  hasDataToSync(dataId, siteId) {
    return _data_offline__WEBPACK_IMPORTED_MODULE_15__.AddonModDataOffline.hasOfflineData(dataId, siteId);
  }
  /**
   * Try to synchronize all the databases in a certain site or in all sites.
   *
   * @param siteId Site ID to sync. If not defined, sync all sites.
   * @param force Whether to force sync not depending on last execution.
   * @returns Promise resolved if sync is successful, rejected if sync fails.
   */
  syncAllDatabases(siteId, force) {
    return this.syncOnSites('all databases', siteId => this.syncAllDatabasesFunc(!!force, siteId), siteId);
  }
  /**
   * Sync all pending databases on a site.
   *
   * @param force Whether to force sync not depending on last execution.
   * @param siteId Site ID to sync. If not defined, sync all sites.
   * @returns Promise resolved if sync is successful, rejected if sync fails.
   */
  syncAllDatabasesFunc(force, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      // Get all data answers pending to be sent in the site.
      promises.push(_data_offline__WEBPACK_IMPORTED_MODULE_15__.AddonModDataOffline.getAllEntries(siteId).then(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (offlineActions) {
          // Get data id.
          let dataIds = offlineActions.map(action => action.dataid);
          // Get unique values.
          dataIds = dataIds.filter((id, pos) => dataIds.indexOf(id) === pos);
          const entriesPromises = dataIds.map(/*#__PURE__*/function () {
            var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (dataId) {
              const result = force ? yield _this.syncDatabase(dataId, siteId) : yield _this.syncDatabaseIfNeeded(dataId, siteId);
              if (result && result.updated) {
                // Sync done. Send event.
                _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_16__.ADDON_MOD_DATA_AUTO_SYNCED, {
                  dataId: dataId,
                  warnings: result.warnings
                }, siteId);
              }
            });
            return function (_x2) {
              return _ref2.apply(this, arguments);
            };
          }());
          yield Promise.all(entriesPromises);
          return;
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }()));
      promises.push(_this.syncRatings(undefined, force, siteId));
      yield Promise.all(promises);
    })();
  }
  /**
   * Sync a database only if a certain time has passed since the last time.
   *
   * @param dataId Database ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when the data is synced or if it doesn't need to be synced.
   */
  syncDatabaseIfNeeded(dataId, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const needed = yield _this2.isSyncNeeded(dataId, siteId);
      if (needed) {
        return _this2.syncDatabase(dataId, siteId);
      }
    })();
  }
  /**
   * Synchronize a data.
   *
   * @param dataId Data ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  syncDatabase(dataId, siteId) {
    siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId();
    const currentSyncPromise = this.getOngoingSync(dataId, siteId);
    if (currentSyncPromise) {
      // There's already a sync ongoing for this database, return the promise.
      return currentSyncPromise;
    }
    // Verify that database isn't blocked.
    if (_services_sync__WEBPACK_IMPORTED_MODULE_8__.CoreSync.isBlocked(_constants__WEBPACK_IMPORTED_MODULE_16__.ADDON_MOD_DATA_COMPONENT, dataId, siteId)) {
      this.logger.debug(`Cannot sync database '${dataId}' because it is blocked.`);
      throw new _classes_base_sync__WEBPACK_IMPORTED_MODULE_1__.CoreSyncBlockedError(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.errorsyncblocked', {
        $a: this.componentTranslate
      }));
    }
    this.logger.debug(`Try to sync data '${dataId}' in site ${siteId}'`);
    const syncPromise = this.performSyncDatabase(dataId, siteId);
    return this.addOngoingSync(dataId, syncPromise, siteId);
  }
  /**
   * Perform the database syncronization.
   *
   * @param dataId Data ID.
   * @param siteId Site ID.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  performSyncDatabase(dataId, siteId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Sync offline logs.
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_18__.CorePromiseUtils.ignoreErrors(_features_course_services_log_helper__WEBPACK_IMPORTED_MODULE_4__.CoreCourseLogHelper.syncActivity(_constants__WEBPACK_IMPORTED_MODULE_16__.ADDON_MOD_DATA_COMPONENT_LEGACY, dataId, siteId));
      const result = {
        warnings: [],
        updated: false
      };
      // Get answers to be sent.
      const offlineActions = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_18__.CorePromiseUtils.ignoreErrors(_data_offline__WEBPACK_IMPORTED_MODULE_15__.AddonModDataOffline.getDatabaseEntries(dataId, siteId), []);
      if (!offlineActions.length) {
        // Nothing to sync.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_18__.CorePromiseUtils.ignoreErrors(_this3.setSyncTime(dataId, siteId));
        return result;
      }
      if (!_services_network__WEBPACK_IMPORTED_MODULE_6__.CoreNetwork.isOnline()) {
        // Cannot sync in offline.
        throw new _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_2__.CoreNetworkError();
      }
      const courseId = offlineActions[0].courseid;
      // Send the answers.
      const database = yield _data__WEBPACK_IMPORTED_MODULE_13__.AddonModData.getDatabaseById(courseId, dataId, {
        siteId
      });
      const offlineEntries = {};
      offlineActions.forEach(entry => {
        if (offlineEntries[entry.entryid] === undefined) {
          offlineEntries[entry.entryid] = [];
        }
        offlineEntries[entry.entryid].push(entry);
      });
      const promises = _static_object__WEBPACK_IMPORTED_MODULE_10__.CoreObject.toArray(offlineEntries).map(entryActions => _this3.syncEntry(database, entryActions, result, siteId));
      yield Promise.all(promises);
      if (result.updated) {
        // Data has been sent to server. Now invalidate the WS calls.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_18__.CorePromiseUtils.ignoreErrors(_data__WEBPACK_IMPORTED_MODULE_13__.AddonModData.invalidateContent(database.coursemodule, courseId, siteId));
      }
      // Sync finished, set sync time.
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_18__.CorePromiseUtils.ignoreErrors(_this3.setSyncTime(dataId, siteId));
      return result;
    })();
  }
  /**
   * Synchronize an entry.
   *
   * @param database Database.
   * @param entryActions Entry actions.
   * @param result Object with the result of the sync.
   * @param siteId Site ID.
   * @returns Promise resolved if success, rejected otherwise.
   */
  syncEntry(database, entryActions, result, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const syncEntryResult = yield _this4.performSyncEntry(database, entryActions, result, siteId);
      if (syncEntryResult.discardError) {
        // Submission was discarded, add a warning.
        _this4.addOfflineDataDeletedWarning(result.warnings, database.name, syncEntryResult.discardError);
      }
      // Sync done. Send event.
      _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_16__.ADDON_MOD_DATA_AUTO_SYNCED, {
        dataId: database.id,
        entryId: syncEntryResult.entryId,
        offlineEntryId: syncEntryResult.offlineId,
        warnings: result.warnings,
        deleted: syncEntryResult.deleted
      }, siteId);
    })();
  }
  /**
   * Perform the synchronization of an entry.
   *
   * @param database Database.
   * @param entryActions Entry actions.
   * @param result Object with the result of the sync.
   * @param siteId Site ID.
   * @returns Promise resolved if success, rejected otherwise.
   */
  performSyncEntry(database, entryActions, result, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let entryId = entryActions[0].entryid;
      const entryResult = {
        deleted: false,
        entryId: entryId
      };
      const editAction = entryActions.find(action => action.action === _constants__WEBPACK_IMPORTED_MODULE_16__.AddonModDataAction.ADD || action.action === _constants__WEBPACK_IMPORTED_MODULE_16__.AddonModDataAction.EDIT);
      const approveAction = entryActions.find(action => action.action === _constants__WEBPACK_IMPORTED_MODULE_16__.AddonModDataAction.APPROVE || action.action === _constants__WEBPACK_IMPORTED_MODULE_16__.AddonModDataAction.DISAPPROVE);
      const deleteAction = entryActions.find(action => action.action === _constants__WEBPACK_IMPORTED_MODULE_16__.AddonModDataAction.DELETE);
      const options = {
        cmId: database.coursemodule,
        readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
        siteId
      };
      let timemodified = 0;
      if (entryId > 0) {
        try {
          const entry = yield _data__WEBPACK_IMPORTED_MODULE_13__.AddonModData.getEntry(database.id, entryId, options);
          timemodified = entry.entry.timemodified;
        } catch (error) {
          if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_19__.CoreWSError.isWebServiceError(error)) {
            // The WebService has thrown an error, this means the entry has been deleted.
            timemodified = -1;
          } else {
            throw error;
          }
        }
      } else if (editAction) {
        // New entry.
        entryResult.offlineId = entryId;
        timemodified = 0;
      } else {
        // New entry but the add action is missing, discard.
        timemodified = -1;
      }
      if (timemodified < 0 || timemodified >= entryActions[0].timemodified) {
        // The entry was not found in Moodle or the entry has been modified, discard the action.
        result.updated = true;
        entryResult.discardError = _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_data.warningsubmissionmodified');
        yield _data_offline__WEBPACK_IMPORTED_MODULE_15__.AddonModDataOffline.deleteAllEntryActions(database.id, entryId, siteId);
        return entryResult;
      }
      if (deleteAction) {
        try {
          yield _data__WEBPACK_IMPORTED_MODULE_13__.AddonModData.deleteEntryOnline(entryId, siteId);
          entryResult.deleted = true;
        } catch (error) {
          if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_19__.CoreWSError.isWebServiceError(error)) {
            // The WebService has thrown an error, this means it cannot be performed. Discard.
            entryResult.discardError = _services_error_helper__WEBPACK_IMPORTED_MODULE_9__.CoreErrorHelper.getErrorMessageFromError(error);
          } else {
            // Couldn't connect to server, reject.
            throw error;
          }
        }
        // Delete the offline data.
        result.updated = true;
        yield _data_offline__WEBPACK_IMPORTED_MODULE_15__.AddonModDataOffline.deleteAllEntryActions(deleteAction.dataid, deleteAction.entryid, siteId);
        return entryResult;
      }
      if (editAction) {
        try {
          yield Promise.all(editAction.fields.map(/*#__PURE__*/function () {
            var _ref3 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (field) {
              // Upload Files if asked.
              const value = _static_text__WEBPACK_IMPORTED_MODULE_17__.CoreText.parseJSON(field.value || '', null);
              if (value && (value.online || value.offline)) {
                let files = value.online || [];
                const offlineFiles = value.offline ? yield _data_helper__WEBPACK_IMPORTED_MODULE_14__.AddonModDataHelper.getStoredFiles(editAction.dataid, entryId, field.fieldid) : [];
                files = files.concat(offlineFiles);
                const filesResult = yield _data_helper__WEBPACK_IMPORTED_MODULE_14__.AddonModDataHelper.uploadOrStoreFiles(editAction.dataid, 0, entryId, field.fieldid, files, false, siteId);
                field.value = JSON.stringify(filesResult);
              }
            });
            return function (_x3) {
              return _ref3.apply(this, arguments);
            };
          }()));
          if (editAction.action === _constants__WEBPACK_IMPORTED_MODULE_16__.AddonModDataAction.ADD) {
            const result = yield _data__WEBPACK_IMPORTED_MODULE_13__.AddonModData.addEntryOnline(editAction.dataid, editAction.fields, editAction.groupid, siteId);
            entryId = result.newentryid;
            entryResult.entryId = entryId;
          } else {
            yield _data__WEBPACK_IMPORTED_MODULE_13__.AddonModData.editEntryOnline(entryId, editAction.fields, siteId);
          }
        } catch (error) {
          if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_19__.CoreWSError.isWebServiceError(error)) {
            // The WebService has thrown an error, this means it cannot be performed. Discard.
            entryResult.discardError = _services_error_helper__WEBPACK_IMPORTED_MODULE_9__.CoreErrorHelper.getErrorMessageFromError(error);
          } else {
            // Couldn't connect to server, reject.
            throw error;
          }
        }
        // Delete the offline data.
        result.updated = true;
        yield _data_offline__WEBPACK_IMPORTED_MODULE_15__.AddonModDataOffline.deleteEntry(editAction.dataid, editAction.entryid, editAction.action, siteId);
      }
      if (approveAction) {
        try {
          yield _data__WEBPACK_IMPORTED_MODULE_13__.AddonModData.approveEntryOnline(entryId, approveAction.action === _constants__WEBPACK_IMPORTED_MODULE_16__.AddonModDataAction.APPROVE, siteId);
        } catch (error) {
          if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_19__.CoreWSError.isWebServiceError(error)) {
            // The WebService has thrown an error, this means it cannot be performed. Discard.
            entryResult.discardError = _services_error_helper__WEBPACK_IMPORTED_MODULE_9__.CoreErrorHelper.getErrorMessageFromError(error);
          } else {
            // Couldn't connect to server, reject.
            throw error;
          }
        }
        // Delete the offline data.
        result.updated = true;
        yield _data_offline__WEBPACK_IMPORTED_MODULE_15__.AddonModDataOffline.deleteEntry(approveAction.dataid, approveAction.entryid, approveAction.action, siteId);
      }
      return entryResult;
    })();
  }
  /**
   * Synchronize offline ratings.
   *
   * @param cmId Course module to be synced. If not defined, sync all databases.
   * @param force Whether to force sync not depending on last execution.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  syncRatings(cmId, force, siteId) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId();
      const results = yield _features_rating_services_rating_sync__WEBPACK_IMPORTED_MODULE_5__.CoreRatingSync.syncRatings('mod_data', 'entry', "module" /* ContextLevel.MODULE */, cmId, 0, force, siteId);
      let updated = false;
      const warnings = [];
      const promises = results.map(result => _data__WEBPACK_IMPORTED_MODULE_13__.AddonModData.getDatabase(result.itemSet.courseId, result.itemSet.instanceId, {
        siteId
      }).then(database => {
        const subPromises = [];
        if (result.updated.length) {
          updated = true;
          // Invalidate entry of updated ratings.
          result.updated.forEach(itemId => {
            subPromises.push(_data__WEBPACK_IMPORTED_MODULE_13__.AddonModData.invalidateEntryData(database.id, itemId, siteId));
          });
        }
        if (result.warnings.length) {
          result.warnings.forEach(warning => {
            _this5.addOfflineDataDeletedWarning(warnings, database.name, warning);
          });
        }
        return _static_promise_utils__WEBPACK_IMPORTED_MODULE_18__.CorePromiseUtils.allPromises(subPromises);
      }));
      yield Promise.all(promises);
      return {
        updated,
        warnings
      };
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModDataSyncProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModDataSyncProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdefineInjectable"]({
    token: AddonModDataSyncProvider,
    factory: AddonModDataSyncProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModDataSync = (0,_singletons__WEBPACK_IMPORTED_MODULE_11__.makeSingleton)(AddonModDataSyncProvider);

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_data_services_data-sync_ts.js.map