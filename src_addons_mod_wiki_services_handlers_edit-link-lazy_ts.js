"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_wiki_services_handlers_edit-link-lazy_ts"],{

/***/ 41791
/*!*****************************************************************!*\
  !*** ./src/addons/mod/wiki/services/handlers/edit-link-lazy.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWikiEditLinkHandler: () => (/* binding */ AddonModWikiEditLinkHandler),
/* harmony export */   AddonModWikiEditLinkHandlerLazyService: () => (/* binding */ AddonModWikiEditLinkHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _wiki__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../wiki */ 67981);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants */ 51069);
/* harmony import */ var _addons_mod_wiki_services_handlers_edit_link__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/mod/wiki/services/handlers/edit-link */ 32208);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;









/**
 * Handler to treat links to edit a wiki page.
 */
class AddonModWikiEditLinkHandlerLazyService extends _addons_mod_wiki_services_handlers_edit_link__WEBPACK_IMPORTED_MODULE_6__.AddonModWikiEditLinkHandlerService {
  /**
   * @inheritdoc
   */
  handleAction(siteId, params) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_7__.CoreLoadings.show();
      try {
        const pageId = Number(params.pageid);
        const pageContents = yield _wiki__WEBPACK_IMPORTED_MODULE_4__.AddonModWiki.getPageContents(pageId, {
          siteId
        });
        const module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getModuleBasicInfoByInstance(pageContents.wikiid, _constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_WIKI_MODNAME, {
          siteId,
          readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
        });
        let section = '';
        if (params.section !== undefined) {
          section = params.section.replace(/\+/g, ' ');
        }
        yield _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_WIKI_PAGE_NAME}/${module.course}/${module.id}/edit`, {
          params: {
            section: section,
            pageId: pageId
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
    let ɵAddonModWikiEditLinkHandlerLazyService_BaseFactory;
    return function AddonModWikiEditLinkHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWikiEditLinkHandlerLazyService_BaseFactory || (ɵAddonModWikiEditLinkHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetInheritedFactory"](AddonModWikiEditLinkHandlerLazyService)))(__ngFactoryType__ || AddonModWikiEditLinkHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineInjectable"]({
    token: AddonModWikiEditLinkHandlerLazyService,
    factory: AddonModWikiEditLinkHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWikiEditLinkHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_3__.makeSingleton)(AddonModWikiEditLinkHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_wiki_services_handlers_edit-link-lazy_ts.js.map