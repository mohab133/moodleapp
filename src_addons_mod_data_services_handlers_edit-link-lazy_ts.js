"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_services_handlers_edit-link-lazy_ts"],{

/***/ 92259
/*!*****************************************************************!*\
  !*** ./src/addons/mod/data/services/handlers/edit-link-lazy.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataEditLinkHandler: () => (/* binding */ AddonModDataEditLinkHandler),
/* harmony export */   AddonModDataEditLinkHandlerLazyService: () => (/* binding */ AddonModDataEditLinkHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants */ 95209);
/* harmony import */ var _addons_mod_data_services_handlers_edit_link__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/mod/data/services/handlers/edit-link */ 268);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;







/**
 * Content links handler for database add or edit entry.
 * Match mod/data/edit.php?d=6&rid=6 with a valid data and optional record id.
 */
class AddonModDataEditLinkHandlerLazyService extends _addons_mod_data_services_handlers_edit_link__WEBPACK_IMPORTED_MODULE_6__.AddonModDataEditLinkHandlerService {
  constructor() {
    super(...arguments);
    this.name = 'AddonModDataEditLinkHandler';
    this.featureName = _constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_DATA_FEATURE_NAME;
    this.pattern = /\/mod\/data\/edit\.php.*([?&](d|rid)=\d+)/;
  }
  /**
   * @inheritdoc
   */
  handleAction(siteId, params) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_3__.CoreLoadings.show();
      const dataId = parseInt(params.d, 10);
      const rId = params.rid || '';
      try {
        const module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getModuleBasicInfoByInstance(dataId, 'data', {
          siteId,
          readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
        });
        const pageParams = {
          title: module.name
        };
        yield _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_DATA_PAGE_NAME}/${module.course}/${module.id}/edit/${rId}`, {
          siteId,
          params: pageParams
        });
      } finally {
        // Just in case. In fact we need to dismiss the modal before showing a toast or error message.
        modal.dismiss();
      }
    })();
  }
  /**
   * @inheritdoc
   */
  isEnabled(siteId, url, params) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (params.d === undefined) {
        // Id not defined. Cannot treat the URL.
        return false;
      }
      return true;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModDataEditLinkHandlerLazyService_BaseFactory;
    return function AddonModDataEditLinkHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModDataEditLinkHandlerLazyService_BaseFactory || (ɵAddonModDataEditLinkHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetInheritedFactory"](AddonModDataEditLinkHandlerLazyService)))(__ngFactoryType__ || AddonModDataEditLinkHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjectable"]({
    token: AddonModDataEditLinkHandlerLazyService,
    factory: AddonModDataEditLinkHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModDataEditLinkHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_4__.makeSingleton)(AddonModDataEditLinkHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_services_handlers_edit-link-lazy_ts.js.map