"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_siteplugins_directives_call-ws-on-load_ts"],{

/***/ 4331
/*!*********************************************************************!*\
  !*** ./src/core/features/siteplugins/directives/call-ws-on-load.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsCallWSOnLoadDirective: () => (/* binding */ CoreSitePluginsCallWSOnLoadDirective)
/* harmony export */ });
/* harmony import */ var _classes_call_ws_directive__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../classes/call-ws-directive */ 39046);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
var _staticBlock;


/**
 * Directive to call a WS as soon as its loaded.
 * This directive is meant for actions to do in the background, like calling logging WebServices.
 *
 * If you want to call a WS when the user clicks on a certain element, @see CoreSitePluginsCallWSDirective.
 *
 * @see CoreSitePluginsCallWSBaseDirective.
 *
 * Example usage:
 *
 * <span core-site-plugins-call-ws-on-load name="mod_certificate_view_certificate" [params]="{certificateid: <% certificate.id %>}"
 *     [preSets]="{getFromCache: 0, saveToCache: 0}"></span>
 */
class CoreSitePluginsCallWSOnLoadDirective extends _classes_call_ws_directive__WEBPACK_IMPORTED_MODULE_0__.CoreSitePluginsCallWSBaseDirective {
  /**
   * @inheritdoc
   */
  ngOnInit() {
    super.ngOnInit();
    // Call the WS immediately.
    this.callWS().catch(() => {
      // Ignore errors.
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsCallWSOnLoadDirective_BaseFactory;
    return function CoreSitePluginsCallWSOnLoadDirective_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsCallWSOnLoadDirective_BaseFactory || (ɵCoreSitePluginsCallWSOnLoadDirective_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetInheritedFactory"](CoreSitePluginsCallWSOnLoadDirective)))(__ngFactoryType__ || CoreSitePluginsCallWSOnLoadDirective);
    };
  })(), this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineDirective"]({
    type: CoreSitePluginsCallWSOnLoadDirective,
    selectors: [["", "core-site-plugins-call-ws-on-load", ""]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵInheritDefinitionFeature"]]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_siteplugins_directives_call-ws-on-load_ts.js.map