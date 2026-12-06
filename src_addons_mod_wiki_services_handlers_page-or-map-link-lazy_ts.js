"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_wiki_services_handlers_page-or-map-link-lazy_ts"],{

/***/ 54131
/*!************************************************************************!*\
  !*** ./src/addons/mod/wiki/services/handlers/page-or-map-link-lazy.ts ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWikiPageOrMapLinkHandler: () => (/* binding */ AddonModWikiPageOrMapLinkHandler),
/* harmony export */   AddonModWikiPageOrMapLinkHandlerLazyService: () => (/* binding */ AddonModWikiPageOrMapLinkHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var ts_md5__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ts-md5 */ 53265);
/* harmony import */ var _wiki__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../wiki */ 67981);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../constants */ 51069);
/* harmony import */ var _addons_mod_wiki_services_handlers_page_or_map_link__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @addons/mod/wiki/services/handlers/page-or-map-link */ 63036);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;










/**
 * Handler to treat links to a wiki page or the wiki map.
 */
class AddonModWikiPageOrMapLinkHandlerLazyService extends _addons_mod_wiki_services_handlers_page_or_map_link__WEBPACK_IMPORTED_MODULE_7__.AddonModWikiPageOrMapLinkHandlerService {
  /**
   * @inheritdoc
   */
  handleAction(url, siteId, params) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_8__.CoreLoadings.show();
      const pageId = parseInt(params.pageid, 10);
      const action = url.includes('mod/wiki/map.php') ? 'map' : 'page';
      try {
        // Get the page data to obtain wikiId, subwikiId, etc.
        const page = yield _wiki__WEBPACK_IMPORTED_MODULE_5__.AddonModWiki.getPageContents(pageId, {
          siteId
        });
        const module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getModuleBasicInfoByInstance(page.wikiid, _constants__WEBPACK_IMPORTED_MODULE_6__.ADDON_MOD_WIKI_MODNAME, {
          siteId,
          readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
        });
        const hash = ts_md5__WEBPACK_IMPORTED_MODULE_4__.Md5.hashAsciiStr(JSON.stringify({
          pageId: page.id,
          pageTitle: page.title,
          subwikiId: page.subwikiid,
          action: action,
          timestamp: Date.now()
        }));
        yield _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_6__.ADDON_MOD_WIKI_PAGE_NAME}/${module.course}/${module.id}/page/${hash}`, {
          params: {
            module,
            pageId: page.id,
            pageTitle: page.title,
            subwikiId: page.subwikiid,
            action: action
          },
          siteId
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant('addon.mod_wiki.errorloadingpage')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * @inheritdoc
   */
  isEnabled(siteId, url, params) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const isMap = url.includes('mod/wiki/map.php');
      if (params.id && !isMap) {
        // ID param is more prioritary than pageid in index page, it's a index URL.
        return false;
      } else if (isMap && params.option !== undefined && params.option != '5') {
        // Map link but the option isn't "Page list", not supported.
        return false;
      }
      return true;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModWikiPageOrMapLinkHandlerLazyService_BaseFactory;
    return function AddonModWikiPageOrMapLinkHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWikiPageOrMapLinkHandlerLazyService_BaseFactory || (ɵAddonModWikiPageOrMapLinkHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetInheritedFactory"](AddonModWikiPageOrMapLinkHandlerLazyService)))(__ngFactoryType__ || AddonModWikiPageOrMapLinkHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineInjectable"]({
    token: AddonModWikiPageOrMapLinkHandlerLazyService,
    factory: AddonModWikiPageOrMapLinkHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWikiPageOrMapLinkHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_3__.makeSingleton)(AddonModWikiPageOrMapLinkHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_wiki_services_handlers_page-or-map-link-lazy_ts.js.map