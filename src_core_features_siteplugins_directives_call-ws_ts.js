"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_siteplugins_directives_call-ws_ts"],{

/***/ 58506
/*!*************************************************************!*\
  !*** ./src/core/features/siteplugins/directives/call-ws.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsCallWSDirective: () => (/* binding */ CoreSitePluginsCallWSDirective)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _classes_call_ws_click_directive__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../classes/call-ws-click-directive */ 84851);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;






/**
 * Directive to call a WS when the element is clicked. The action to do when the WS call is successful depends on the input data:
 * display a message, go back or refresh current view.
 *
 * If you want to load a new content when the WS call is done, @see CoreSitePluginsCallWSNewContentDirective.
 *
 * @see CoreSitePluginsCallWSOnClickBaseDirective.
 *
 * Example usages:
 *
 * A button to send some data to the server without using cache, displaying default messages and refreshing on success:
 *
 * <ion-button core-site-plugins-call-ws name="mod_certificate_view_certificate"
 *             [params]="{certificateid: <% certificate.id %>}" [preSets]="{getFromCache: 0, saveToCache: 0}" confirmMessage
 *             successMessage refreshOnSuccess="true">
 *     {{ 'plugin.mod_certificate_coursecertificate.senddata' | translate }}
 * </ion-button>
 *
 * A button to send some data to the server using cache, without confirm, going back on success and using userid from otherdata:
 *
 * <ion-button core-site-plugins-call-ws name="mod_certificate_view_certificate"
 *             [params]="{certificateid: <% certificate.id %>}" goBackOnSuccess="true" [useOtherData]="['userid']">
 *     {{ 'plugin.mod_certificate_coursecertificate.senddata' | translate }}
 * </ion-button>
 */
class CoreSitePluginsCallWSDirective extends _classes_call_ws_click_directive__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsCallWSOnClickBaseDirective {
  constructor() {
    super(...arguments);
    this.goBackOnSuccess = false; // Whether to go back if the WS call is successful.
    this.refreshOnSuccess = false; // Whether to refresh the current view if the WS call is successful.
  }
  /**
   * @inheritdoc
   */
  wsCallSuccess() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.goBackOnSuccess) {
        yield _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.back();
      } else if (_this.refreshOnSuccess && _this.parentContent) {
        _this.parentContent.refreshContent(true);
      }
      if (_this.successMessage !== undefined) {
        // Display the success message.
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_2__.CoreToasts.show({
          message: _this.successMessage || _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.success')
        });
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsCallWSDirective_BaseFactory;
    return function CoreSitePluginsCallWSDirective_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsCallWSDirective_BaseFactory || (ɵCoreSitePluginsCallWSDirective_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetInheritedFactory"](CoreSitePluginsCallWSDirective)))(__ngFactoryType__ || CoreSitePluginsCallWSDirective);
    };
  })(), this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineDirective"]({
    type: CoreSitePluginsCallWSDirective,
    selectors: [["", "core-site-plugins-call-ws", ""]],
    inputs: {
      successMessage: "successMessage",
      goBackOnSuccess: [2, "goBackOnSuccess", "goBackOnSuccess", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_5__.toBoolean],
      refreshOnSuccess: [2, "refreshOnSuccess", "refreshOnSuccess", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_5__.toBoolean]
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵInheritDefinitionFeature"]]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_siteplugins_directives_call-ws_ts.js.map