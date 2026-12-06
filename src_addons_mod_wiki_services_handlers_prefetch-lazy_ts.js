"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_wiki_services_handlers_prefetch-lazy_ts"],{

/***/ 34735
/*!****************************************************************!*\
  !*** ./src/addons/mod/wiki/services/handlers/prefetch-lazy.ts ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWikiPrefetchHandler: () => (/* binding */ AddonModWikiPrefetchHandler),
/* harmony export */   AddonModWikiPrefetchHandlerLazyService: () => (/* binding */ AddonModWikiPrefetchHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_filepool__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/filepool */ 88793);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_plugin_file_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/plugin-file-delegate */ 11361);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _wiki__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../wiki */ 67981);
/* harmony import */ var _wiki_sync__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../wiki-sync */ 22357);
/* harmony import */ var _addons_mod_wiki_services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @addons/mod/wiki/services/handlers/prefetch */ 90784);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../constants */ 51069);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;












/**
 * Handler to prefetch wikis.
 */
class AddonModWikiPrefetchHandlerLazyService extends _addons_mod_wiki_services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_10__.AddonModWikiPrefetchHandlerService {
  /**
   * Returns a list of pages that can be downloaded.
   *
   * @param module The module object returned by WS.
   * @param courseId The course ID.
   * @param options Other options.
   * @returns List of pages.
   */
  getAllPages(_x, _x2) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (module, courseId, options = {}) {
      options.siteId = options.siteId || _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
      try {
        const wiki = yield _wiki__WEBPACK_IMPORTED_MODULE_8__.AddonModWiki.getWiki(courseId, module.id, options);
        return yield _wiki__WEBPACK_IMPORTED_MODULE_8__.AddonModWiki.getWikiPageList(wiki, options);
      } catch {
        // Wiki not found, return empty list.
        return [];
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  getDownloadSize(module, courseId, single) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      const siteId = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
      promises.push(_this.getFiles(module, courseId, single, siteId).then(files => _services_plugin_file_delegate__WEBPACK_IMPORTED_MODULE_4__.CorePluginFileDelegate.getFilesDownloadSize(files)));
      promises.push(_this.getAllPages(module, courseId, {
        readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
        siteId
      }).then(pages => {
        let size = 0;
        pages.forEach(page => {
          if (page.contentsize) {
            size = size + page.contentsize;
          }
        });
        return {
          size: size,
          total: true
        };
      }));
      const sizes = yield Promise.all(promises);
      return {
        size: sizes[0].size + sizes[1].size,
        total: sizes[0].total && sizes[1].total
      };
    })();
  }
  /**
   * @inheritdoc
   */
  getFiles(module, courseId, single, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
      try {
        const wiki = yield _wiki__WEBPACK_IMPORTED_MODULE_8__.AddonModWiki.getWiki(courseId, module.id, {
          siteId
        });
        const introFiles = _this2.getIntroFilesFromInstance(module, wiki);
        const files = yield _wiki__WEBPACK_IMPORTED_MODULE_8__.AddonModWiki.getWikiFileList(wiki, {
          siteId
        });
        return introFiles.concat(files);
      } catch {
        // Wiki not found, return empty list.
        return [];
      }
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateContent(moduleId, courseId) {
    return _wiki__WEBPACK_IMPORTED_MODULE_8__.AddonModWiki.invalidateContent(moduleId, courseId);
  }
  /**
   * @inheritdoc
   */
  prefetch(module, courseId, single) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get the download time of the package before starting the download (otherwise we'd always get current time).
      const siteId = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
      const data = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_services_filepool__WEBPACK_IMPORTED_MODULE_2__.CoreFilepool.getPackageData(siteId, _this3.component, module.id));
      const downloadTime = data?.downloadTime || 0;
      return _this3.prefetchPackage(module, courseId, siteId => _this3.prefetchWiki(module, courseId, !!single, downloadTime, siteId), siteId);
    })();
  }
  /**
   * Prefetch a wiki.
   *
   * @param module Module.
   * @param courseId Course ID the module belongs to.
   * @param single True if we're downloading a single module, false if we're downloading a whole section.
   * @param downloadTime The previous download time, 0 if no previous download.
   * @param siteId Site ID.
   * @returns Promise resolved when done.
   */
  prefetchWiki(module, courseId, single, downloadTime, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const userId = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteUserId();
      const commonOptions = {
        readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
        siteId
      };
      const modOptions = {
        cmId: module.id,
        ...commonOptions // Include all common options.
      };
      // Get the list of pages.
      const pages = yield _this4.getAllPages(module, courseId, commonOptions);
      const promises = [];
      pages.forEach(page => {
        // Fetch page contents if it needs to be fetched.
        if (page.timemodified > downloadTime) {
          promises.push(_wiki__WEBPACK_IMPORTED_MODULE_8__.AddonModWiki.getPageContents(page.id, modOptions));
        }
      });
      // Fetch group data.
      promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.getActivityGroupInfo(module.id, false, userId, siteId));
      // Fetch info to provide wiki links.
      promises.push(_wiki__WEBPACK_IMPORTED_MODULE_8__.AddonModWiki.getWiki(courseId, module.id, {
        siteId
      }).then(wiki => _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getModuleBasicInfoByInstance(wiki.id, _constants__WEBPACK_IMPORTED_MODULE_11__.ADDON_MOD_WIKI_MODNAME, {
        siteId
      })));
      // Get related page files and fetch them.
      promises.push(_this4.getFiles(module, courseId, single, siteId).then(files => _services_filepool__WEBPACK_IMPORTED_MODULE_2__.CoreFilepool.addFilesToQueue(siteId, files, _this4.component, module.id)));
      yield Promise.all(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  sync(module, courseId, siteId) {
    return _wiki_sync__WEBPACK_IMPORTED_MODULE_9__.AddonModWikiSync.syncWiki(module.instance, module.course, module.id, siteId);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModWikiPrefetchHandlerLazyService_BaseFactory;
    return function AddonModWikiPrefetchHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWikiPrefetchHandlerLazyService_BaseFactory || (ɵAddonModWikiPrefetchHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetInheritedFactory"](AddonModWikiPrefetchHandlerLazyService)))(__ngFactoryType__ || AddonModWikiPrefetchHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineInjectable"]({
    token: AddonModWikiPrefetchHandlerLazyService,
    factory: AddonModWikiPrefetchHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWikiPrefetchHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_7__.makeSingleton)(AddonModWikiPrefetchHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_wiki_services_handlers_prefetch-lazy_ts.js.map