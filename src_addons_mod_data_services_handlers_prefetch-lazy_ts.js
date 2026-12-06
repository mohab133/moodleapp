"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_services_handlers_prefetch-lazy_ts"],{

/***/ 9099
/*!****************************************************************!*\
  !*** ./src/addons/mod/data/services/handlers/prefetch-lazy.ts ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataPrefetchHandler: () => (/* binding */ AddonModDataPrefetchHandler),
/* harmony export */   AddonModDataPrefetchHandlerLazyService: () => (/* binding */ AddonModDataPrefetchHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/comments/services/comments */ 54638);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/courses/services/courses */ 66110);
/* harmony import */ var _services_filepool__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/filepool */ 88793);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../data */ 23917);
/* harmony import */ var _data_sync__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../data-sync */ 6677);
/* harmony import */ var _addons_mod_data_services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @addons/mod/data/services/handlers/prefetch */ 96132);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../constants */ 95209);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;















/**
 * Handler to prefetch databases.
 */
class AddonModDataPrefetchHandlerLazyService extends _addons_mod_data_services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_12__.AddonModDataPrefetchHandlerService {
  /**
   * Retrieves all the entries for all the groups and then returns only unique entries.
   *
   * @param dataId Database Id.
   * @param groups Array of groups in the activity.
   * @param options Other options.
   * @returns All unique entries.
   */
  getAllUniqueEntries(_x, _x2) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (dataId, groups, options = {}) {
      const promises = groups.map(group => _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.fetchAllEntries(dataId, {
        groupId: group.id,
        ...options // Include all options.
      }));
      const responses = yield Promise.all(promises);
      const uniqueEntries = {};
      responses.forEach(groupEntries => {
        groupEntries.forEach(entry => {
          uniqueEntries[entry.id] = entry;
        });
      });
      return _static_object__WEBPACK_IMPORTED_MODULE_8__.CoreObject.toArray(uniqueEntries);
    }).apply(this, arguments);
  }
  /**
   * Helper function to get all database info just once.
   *
   * @param module Module to get the files.
   * @param courseId Course ID the module belongs to.
   * @param omitFail True to always return even if fails. Default false.
   * @param options Other options.
   * @returns Promise resolved with the info fetched.
   */
  getDatabaseInfoHelper(_x3, _x4, _x5) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (module, courseId, omitFail, options = {}) {
      let groups = [];
      let entries = [];
      let files = [];
      options.cmId = options.cmId || module.id;
      options.siteId = options.siteId || _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId();
      const database = yield _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.getDatabase(courseId, module.id, options);
      try {
        files = _this.getIntroFilesFromInstance(module, database);
        const groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_5__.CoreGroups.getActivityGroupInfo(module.id, false, undefined, options.siteId);
        if (!groupInfo.groups || groupInfo.groups.length === 0) {
          groupInfo.groups = [{
            id: 0,
            name: ''
          }];
        }
        groups = groupInfo.groups || [];
        entries = yield _this.getAllUniqueEntries(database.id, groups, options);
        files = files.concat(_this.getEntriesFiles(entries));
        return {
          database,
          groups,
          entries,
          files
        };
      } catch (error) {
        if (omitFail) {
          // Any error, return the info we have.
          return {
            database,
            groups,
            entries,
            files
          };
        }
        throw error;
      }
    }).apply(this, arguments);
  }
  /**
   * Returns the file contained in the entries.
   *
   * @param entries List of entries to get files from.
   * @returns List of files.
   */
  getEntriesFiles(entries) {
    let files = [];
    entries.forEach(entry => {
      _static_object__WEBPACK_IMPORTED_MODULE_8__.CoreObject.toArray(entry.contents).forEach(content => {
        files = files.concat(content.files);
      });
    });
    return files;
  }
  /**
   * @inheritdoc
   */
  getFiles(module, courseId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _this2.getDatabaseInfoHelper(module, courseId, true).then(info => info.files);
    })();
  }
  /**
   * @inheritdoc
   */
  getIntroFiles(module, courseId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.getDatabase(courseId, module.id));
      return _this3.getIntroFilesFromInstance(module, data);
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateContent(moduleId, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.invalidateContent(moduleId, courseId);
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateModule(module, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.invalidateDatabaseData(courseId));
      promises.push(_data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.invalidateDatabaseAccessInformationData(module.instance));
      yield Promise.all(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  isDownloadable(module, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const database = yield _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.getDatabase(courseId, module.id, {
        readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
      });
      const accessData = yield _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.getDatabaseAccessInformation(database.id, {
        cmId: module.id
      });
      // Check if database is restricted by time.
      if (!accessData.timeavailable) {
        const time = _static_time__WEBPACK_IMPORTED_MODULE_7__.CoreTime.timestamp();
        // It is restricted, checking times.
        if (database.timeavailablefrom && time < database.timeavailablefrom) {
          return false;
        }
        if (database.timeavailableto && time > database.timeavailableto) {
          return false;
        }
      }
      return true;
    })();
  }
  /**
   * @inheritdoc
   */
  prefetch(module, courseId) {
    return this.prefetchPackage(module, courseId, siteId => this.prefetchDatabase(module, courseId, siteId));
  }
  /**
   * Prefetch a database.
   *
   * @param module Module.
   * @param courseId Course ID the module belongs to.
   * @param siteId Site ID.
   * @returns Promise resolved when done.
   */
  prefetchDatabase(module, courseId, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const options = {
        cmId: module.id,
        readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
        siteId
      };
      const info = yield _this4.getDatabaseInfoHelper(module, courseId, false, options);
      // Prefetch the database data.
      const database = info.database;
      const commentsEnabled = _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_1__.CoreComments.areCommentsEnabledInSite();
      const promises = [];
      promises.push(_data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.getFields(database.id, options));
      promises.push(_services_filepool__WEBPACK_IMPORTED_MODULE_4__.CoreFilepool.addFilesToQueue(siteId, info.files, _this4.component, module.id));
      info.groups.forEach(group => {
        promises.push(_data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.getDatabaseAccessInformation(database.id, {
          groupId: group.id,
          ...options // Include all options.
        }));
      });
      info.entries.forEach(entry => {
        promises.push(_data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.getEntry(database.id, entry.id, options));
        if (commentsEnabled && database.comments) {
          promises.push(_features_comments_services_comments__WEBPACK_IMPORTED_MODULE_1__.CoreComments.getComments("module" /* ContextLevel.MODULE */, database.coursemodule, 'mod_data', entry.id, 'database_entry', 0, siteId));
        }
      });
      // Add Basic Info to manage links.
      promises.push(_features_course_services_course__WEBPACK_IMPORTED_MODULE_2__.CoreCourse.getModuleBasicInfoByInstance(database.id, _constants__WEBPACK_IMPORTED_MODULE_14__.ADDON_MOD_DATA_MODNAME, {
        siteId
      }));
      // Get course data, needed to determine upload max size if it's configured to be course limit.
      promises.push(_static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_features_courses_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.getCourseByField('id', courseId, {
        siteId
      })));
      yield Promise.all(promises);
    })();
  }
  /**
   * Sync a module.
   *
   * @param module Module.
   * @param courseId Course ID the module belongs to
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when done.
   */
  sync(module, courseId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [_data_sync__WEBPACK_IMPORTED_MODULE_11__.AddonModDataSync.syncDatabase(module.instance, siteId), _data_sync__WEBPACK_IMPORTED_MODULE_11__.AddonModDataSync.syncRatings(module.id, true, siteId)];
      const results = yield Promise.all(promises);
      return results.reduce((a, b) => ({
        updated: a.updated || b.updated,
        warnings: (a.warnings || []).concat(b.warnings || [])
      }), {
        updated: false,
        warnings: []
      });
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModDataPrefetchHandlerLazyService_BaseFactory;
    return function AddonModDataPrefetchHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModDataPrefetchHandlerLazyService_BaseFactory || (ɵAddonModDataPrefetchHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetInheritedFactory"](AddonModDataPrefetchHandlerLazyService)))(__ngFactoryType__ || AddonModDataPrefetchHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineInjectable"]({
    token: AddonModDataPrefetchHandlerLazyService,
    factory: AddonModDataPrefetchHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModDataPrefetchHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_9__.makeSingleton)(AddonModDataPrefetchHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_services_handlers_prefetch-lazy_ts.js.map