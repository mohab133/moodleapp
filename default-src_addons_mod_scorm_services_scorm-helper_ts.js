"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_scorm_services_scorm-helper_ts"],{

/***/ 8214
/*!*******************************************************!*\
  !*** ./src/addons/mod/scorm/services/scorm-helper.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModScormHelper: () => (/* binding */ AddonModScormHelper),
/* harmony export */   AddonModScormHelperProvider: () => (/* binding */ AddonModScormHelperProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _scorm__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./scorm */ 1717);
/* harmony import */ var _scorm_offline__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./scorm-offline */ 85387);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;









// List of elements we want to ignore when copying attempts (they're calculated).
const elementsToIgnore = ['status', 'score_raw', 'total_time', 'session_time', 'student_id', 'student_name', 'credit', 'mode', 'entry'];
/**
 * Helper service that provides some features for SCORM.
 */
class AddonModScormHelperProvider {
  /**
   * Show a confirm dialog if needed. If SCORM doesn't have size, try to calculate it.
   *
   * @param scorm SCORM to download.
   * @param isOutdated True if package outdated, false if not outdated, undefined to calculate it.
   * @returns Promise resolved if the user confirms or no confirmation needed.
   */
  confirmDownload(scorm, isOutdated) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Check if file should be downloaded.
      const download = yield _scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.shouldDownloadMainFile(scorm, isOutdated);
      if (!download) {
        // No need to download main file, no need to confirm.
        return;
      }
      let size = scorm.packagesize;
      if (!size) {
        // We don't have package size, try to calculate it.
        size = yield _scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.calculateScormSize(scorm);
        // Store it so we don't have to calculate it again when using the same object.
        scorm.packagesize = size;
      }
      return _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.confirmDownloadSize({
        size: size,
        total: true
      });
    })();
  }
  /**
   * Creates a new offline attempt based on an existing online attempt.
   *
   * @param scorm SCORM.
   * @param attempt Number of the online attempt.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when the attempt is created.
   */
  convertAttemptToOffline(scorm, attempt, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteId();
      // Get data from the online attempt.
      const onlineData = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(_scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.getScormUserData(scorm.id, attempt, {
        cmId: scorm.coursemodule,
        siteId
      }));
      if (!onlineData) {
        // Shouldn't happen.
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('addon.mod_scorm.errorcreateofflineattempt'));
      }
      // The SCORM API might have written some data to the offline attempt already.
      // We don't want to override it with cached online data.
      const offlineData = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(_scorm_offline__WEBPACK_IMPORTED_MODULE_6__.AddonModScormOffline.getScormUserData(scorm.id, attempt, undefined, siteId));
      const dataToStore = _static_utils__WEBPACK_IMPORTED_MODULE_3__.CoreUtils.clone(onlineData);
      // Filter the data to copy.
      for (const scoId in dataToStore) {
        const sco = dataToStore[scoId];
        // Delete calculated data.
        elementsToIgnore.forEach(el => {
          delete sco.userdata[el];
        });
        // Don't override offline data.
        if (offlineData && offlineData[sco.scoid] && offlineData[sco.scoid].userdata) {
          const scoUserData = {};
          for (const element in sco.userdata) {
            if (!offlineData[sco.scoid].userdata[element]) {
              // This element is not stored in offline, we can save it.
              scoUserData[element] = sco.userdata[element];
            }
          }
          sco.userdata = scoUserData;
        }
      }
      yield _scorm_offline__WEBPACK_IMPORTED_MODULE_6__.AddonModScormOffline.createNewAttempt(scorm, attempt, dataToStore, onlineData, siteId);
    })();
  }
  /**
   * Creates a new offline attempt.
   *
   * @param scorm SCORM.
   * @param newAttempt Number of the new attempt.
   * @param lastOnline Number of the last online attempt.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when the attempt is created.
   */
  createOfflineAttempt(scorm, newAttempt, lastOnline, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteId();
      // Try to get data from online attempts.
      const userData = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(_this.searchOnlineAttemptUserData(scorm.id, lastOnline, {
        cmId: scorm.coursemodule,
        siteId
      }));
      if (!userData) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('addon.mod_scorm.errorcreateofflineattempt'));
      }
      // We're creating a new attempt, remove all the user data that is not needed for a new attempt.
      for (const scoId in userData) {
        const sco = userData[scoId];
        const filtered = {};
        for (const element in sco.userdata) {
          if (!element.includes('.') && !elementsToIgnore.includes(element)) {
            // The element doesn't use a dot notation, probably SCO data.
            filtered[element] = sco.userdata[element];
          }
        }
        sco.userdata = filtered;
      }
      return _scorm_offline__WEBPACK_IMPORTED_MODULE_6__.AddonModScormOffline.createNewAttempt(scorm, newAttempt, userData, undefined, siteId);
    })();
  }
  /**
   * Determines the attempt to continue/review. It will be:
   * - The last incomplete online attempt if it hasn't been continued in offline and all offline attempts are complete.
   * - The attempt with highest number without surpassing max attempts otherwise.
   *
   * @param scorm SCORM object.
   * @param attempts Attempts count.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the attempt data.
   */
  determineAttemptToContinue(scorm, attempts, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let lastOnline;
      // Get last online attempt.
      if (attempts.online.length) {
        lastOnline = Math.max(...attempts.online);
      }
      if (!lastOnline) {
        return _this2.getLastBeforeMax(scorm, attempts);
      }
      // Check if last online incomplete.
      const hasOffline = attempts.offline.includes(lastOnline);
      const incomplete = yield _scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.isAttemptIncomplete(scorm.id, lastOnline, {
        offline: hasOffline,
        cmId: scorm.coursemodule,
        siteId
      });
      if (incomplete) {
        return {
          num: lastOnline,
          offline: hasOffline
        };
      } else {
        return _this2.getLastBeforeMax(scorm, attempts);
      }
    })();
  }
  /**
   * Get the first SCO to load in a SCORM: the first valid and incomplete SCO.
   *
   * @param scormId Scorm ID.
   * @param attempt Attempt number.
   * @param options Other options.
   * @returns Promise resolved with the first SCO.
   */
  getFirstSco(_x, _x2) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (scormId, attempt, options = {}) {
      const mode = options.mode || "normal" /* AddonModScormMode.NORMAL */;
      const isNormalMode = mode === "normal" /* AddonModScormMode.NORMAL */;
      let scos = options.toc;
      if (!scos || !scos.length) {
        // SCORM doesn't have a TOC. Get all the scos.
        scos = yield _scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.getScosWithData(scormId, attempt, options);
      }
      // Search the first valid SCO.
      // In browse/review mode return the first visible sco. In normal mode, first incomplete sco.
      const sco = scos.find(sco => sco.isvisible && sco.launch && sco.prereq && (!isNormalMode || _scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.isStatusIncomplete(sco.status)));
      // If no "valid" SCO, load the first one. In web it loads the first child because the toc contains the organization SCO.
      return sco || scos[0];
    }).apply(this, arguments);
  }
  /**
   * Get the last attempt (number and whether it's offline).
   * It'll be the highest number as long as it doesn't surpass the max number of attempts.
   *
   * @param scorm SCORM object.
   * @param attempts Attempts count.
   * @returns Last attempt data.
   */
  getLastBeforeMax(scorm, attempts) {
    if (scorm.maxattempt && attempts.lastAttempt.num > scorm.maxattempt) {
      return {
        num: scorm.maxattempt,
        offline: attempts.offline.includes(scorm.maxattempt)
      };
    } else {
      return {
        num: attempts.lastAttempt.num,
        offline: attempts.lastAttempt.offline
      };
    }
  }
  /**
   * Given a TOC in array format and a scoId, return the next available SCO.
   *
   * @param toc SCORM's TOC.
   * @param scoId SCO ID.
   * @returns Next SCO.
   */
  getNextScoFromToc(toc, scoId) {
    const currentTocIndex = toc.findIndex(item => item.id === scoId);
    // We found the current SCO. Now search the next visible SCO with fulfilled prerequisites.
    for (let j = currentTocIndex + 1; j < toc.length; j++) {
      if (toc[j].isvisible && toc[j].prereq && toc[j].launch) {
        return toc[j];
      }
    }
  }
  /**
   * Given a TOC in array format and a scoId, return the previous available SCO.
   *
   * @param toc SCORM's TOC.
   * @param scoId SCO ID.
   * @returns Previous SCO.
   */
  getPreviousScoFromToc(toc, scoId) {
    const currentTocIndex = toc.findIndex(item => item.id === scoId);
    // We found the current SCO. Now let's search the previous visible SCO with fulfilled prerequisites.
    for (let j = currentTocIndex - 1; j >= 0; j--) {
      if (toc[j].isvisible && toc[j].prereq && toc[j].launch) {
        return toc[j];
      }
    }
  }
  /**
   * Given a TOC in array format and a scoId, return the SCO.
   *
   * @param toc SCORM's TOC.
   * @param scoId SCO ID.
   * @returns SCO.
   */
  getScoFromToc(toc, scoId) {
    return toc.find(sco => sco.id === scoId);
  }
  /**
   * Get SCORM TOC, formatted.
   *
   * @param scormId Scorm ID.
   * @param lastAttempt Last attempt number.
   * @param incomplete Whether last attempt is incomplete.
   * @param options Options.
   * @returns Promise resolved with the TOC.
   */
  getToc(_x3, _x4, _x5) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (scormId, lastAttempt, incomplete, options = {}) {
      const toc = yield _scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.getOrganizationToc(scormId, lastAttempt, options);
      const tocArray = _scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.formatTocToArray(toc);
      // Get images for each SCO.
      tocArray.forEach(sco => {
        sco.icon = _scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.getScoStatusIcon(sco, incomplete);
      });
      return tocArray;
    }).apply(this, arguments);
  }
  /**
   * Searches user data for an online attempt. If the data can't be retrieved, re-try with the previous online attempt.
   *
   * @param scormId SCORM ID.
   * @param attempt Online attempt to get the data.
   * @param options Other options.
   * @returns Promise resolved with user data.
   */
  searchOnlineAttemptUserData(_x6, _x7) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (scormId, attempt, options = {}) {
      options.siteId = options.siteId || _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteId();
      try {
        return yield _scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.getScormUserData(scormId, attempt, options);
      } catch (error) {
        if (attempt <= 0) {
          // No more attempts to try.
          throw error;
        }
        try {
          // We couldn't retrieve the data. Try again with the previous online attempt.
          return yield _this3.searchOnlineAttemptUserData(scormId, attempt - 1, options);
        } catch {
          // Couldn't retrieve previous attempts data either.
          throw error;
        }
      }
    }).apply(this, arguments);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModScormHelperProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModScormHelperProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineInjectable"]({
    token: AddonModScormHelperProvider,
    factory: AddonModScormHelperProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModScormHelper = (0,_singletons__WEBPACK_IMPORTED_MODULE_4__.makeSingleton)(AddonModScormHelperProvider);

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_scorm_services_scorm-helper_ts.js.map