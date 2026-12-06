"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_wiki_services_handlers_create-link-lazy_ts"],{

/***/ 14023
/*!*******************************************************************!*\
  !*** ./src/addons/mod/wiki/services/handlers/create-link-lazy.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWikiCreateLinkHandler: () => (/* binding */ AddonModWikiCreateLinkHandler),
/* harmony export */   AddonModWikiCreateLinkHandlerLazyService: () => (/* binding */ AddonModWikiCreateLinkHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _wiki__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../wiki */ 67981);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants */ 51069);
/* harmony import */ var _addons_mod_wiki_services_handlers_create_link__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/mod/wiki/services/handlers/create-link */ 93320);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;









/**
 * Handler to treat links to create a wiki page.
 */
class AddonModWikiCreateLinkHandlerLazyService extends _addons_mod_wiki_services_handlers_create_link__WEBPACK_IMPORTED_MODULE_6__.AddonModWikiCreateLinkHandlerService {
  /**
   * Check if the current view is a wiki page of the same wiki.
   *
   * @param route Activated route if current route is wiki index page, null otherwise.
   * @param subwikiId Subwiki ID to check.
   * @param siteId Site ID.
   * @returns Promise resolved with boolean: whether current view belongs to the same wiki.
   */
  currentStateIsSameWiki(route, subwikiId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!route) {
        // Current view isn't wiki index.
        return false;
      }
      const params = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParams(route);
      const queryParams = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteQueryParams(route);
      if (Number(queryParams.subwikiId) === subwikiId) {
        // Same subwiki, so it's same wiki.
        return true;
      }
      const options = {
        cmId: Number(params.cmId),
        readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */,
        siteId
      };
      if (Number(queryParams.pageId)) {
        // Get the page contents to check the subwiki.
        try {
          const page = yield _wiki__WEBPACK_IMPORTED_MODULE_4__.AddonModWiki.getPageContents(Number(queryParams.pageId), options);
          return page.subwikiid == subwikiId;
        } catch {
          // Not found, check next case.
        }
      }
      try {
        // Get the wiki.
        const wiki = yield _wiki__WEBPACK_IMPORTED_MODULE_4__.AddonModWiki.getWiki(Number(params.courseId), Number(params.cmId), options);
        // Check if the subwiki belongs to this wiki.
        return yield _wiki__WEBPACK_IMPORTED_MODULE_4__.AddonModWiki.wikiHasSubwiki(wiki.id, subwikiId, options);
      } catch {
        // Not found, return false.
        return false;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  handleAction(siteId, courseId, params) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_7__.CoreLoadings.show();
      const AddonModWikiIndexPage = yield Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_reminders_components_date_date_ts"), __webpack_require__.e("default-src_core_features_course_components_module-completion_module-completion_ts"), __webpack_require__.e("default-src_core_features_course_components_module-completion-legacy_module-completion-legacy_ts"), __webpack_require__.e("default-src_core_features_course_components_module_module_ts"), __webpack_require__.e("default-src_core_features_block_components_side-blocks-button_side-blocks-button_ts"), __webpack_require__.e("default-src_core_features_course_components_course-section_course-section_ts"), __webpack_require__.e("default-src_core_features_course_components_course-format_course-format_ts"), __webpack_require__.e("default-src_core_features_course_pages_contents_contents_ts"), __webpack_require__.e("default-src_core_features_course_components_module-navigation_module-navigation_ts"), __webpack_require__.e("default-src_core_features_course_components_module-info_module-info_ts"), __webpack_require__.e("default-src_core_features_course_classes_main-resource-component_ts"), __webpack_require__.e("default-src_core_features_tag_components_list_list_ts"), __webpack_require__.e("default-src_addons_mod_wiki_services_wiki-sync_ts"), __webpack_require__.e("default-src_addons_mod_wiki_components_index_index_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_addons_mod_wiki_pages_index_index_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../../pages/index */ 49072));
      try {
        const route = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getCurrentRoute({
          pageComponent: AddonModWikiIndexPage.default
        });
        if (!route) {
          // Current view isn't wiki index.
          return;
        }
        const subwikiId = parseInt(params.swid, 10);
        const wikiId = parseInt(params.wid, 10);
        let path = _constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_WIKI_PAGE_NAME;
        // Check if the link is inside the same wiki.
        const isSameWiki = yield _this.currentStateIsSameWiki(route, subwikiId, siteId);
        if (isSameWiki) {
          // User is seeing the wiki, we can get the module from the wiki params.
          const routeParams = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParams(route);
          path = `${path}/${routeParams.courseId}/${routeParams.cmId}/edit`;
        } else if (wikiId) {
          // The URL specifies which wiki it belongs to. Get the module.
          const module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getModuleBasicInfoByInstance(wikiId, _constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_WIKI_MODNAME, {
            siteId,
            readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
          });
          path = `${path}/${module.course}/${module.id}/edit`;
        } else {
          // Cannot get module ID.
          path = `${path}/${courseId || 0}/0/edit`;
        }
        // Open the page.
        _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.navigateToSitePath(path, {
          params: {
            pageTitle: params.title,
            subwikiId: subwikiId
          },
          siteId
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant('addon.mod_wiki.errorloadingpage')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModWikiCreateLinkHandlerLazyService_BaseFactory;
    return function AddonModWikiCreateLinkHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWikiCreateLinkHandlerLazyService_BaseFactory || (ɵAddonModWikiCreateLinkHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetInheritedFactory"](AddonModWikiCreateLinkHandlerLazyService)))(__ngFactoryType__ || AddonModWikiCreateLinkHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineInjectable"]({
    token: AddonModWikiCreateLinkHandlerLazyService,
    factory: AddonModWikiCreateLinkHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWikiCreateLinkHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_3__.makeSingleton)(AddonModWikiCreateLinkHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_wiki_services_handlers_create-link-lazy_ts.js.map