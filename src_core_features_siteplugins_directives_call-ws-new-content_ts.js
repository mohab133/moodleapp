"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_siteplugins_directives_call-ws-new-content_ts"],{

/***/ 13229
/*!*************************************************************************!*\
  !*** ./src/core/features/siteplugins/directives/call-ws-new-content.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsCallWSNewContentDirective: () => (/* binding */ CoreSitePluginsCallWSNewContentDirective)
/* harmony export */ });
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var ts_md5__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ts-md5 */ 53265);
/* harmony import */ var _classes_call_ws_click_directive__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../classes/call-ws-click-directive */ 84851);
/* harmony import */ var _services_siteplugins__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/siteplugins */ 32832);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
var _staticBlock;






/**
 * Directive to call a WS when the element is clicked and load a new content passing the WS result as args. This new content
 * can be displayed in a new page or in the same page (only if current page is already displaying a site plugin content).
 *
 * If you don't need to load some new content when done, @see CoreSitePluginsCallWSDirective.
 *
 * @see CoreSitePluginsCallWSOnClickBaseDirective.
 *
 * Example usages:
 *
 * A button to get some data from the server without using cache, showing default confirm and displaying a new page:
 *
 * <ion-button core-site-plugins-call-ws-new-content name="mod_certificate_get_issued_certificates"
 *             [params]="{certificateid: <% certificate.id %>}" [preSets]="{getFromCache: 0, saveToCache: 0}" confirmMessage
 *             title="<% certificate.name %>" component="mod_certificate" method="mobile_issues_view"
 *             [args]="{cmid: <% cmid %>, courseid: <% courseid %>}">
 *     {{ 'plugin.mod_certificate_coursecertificate.getissued' | translate }}
 * </ion-button>
 *
 * A button to get some data from the server using cache, without confirm, displaying new content in same page and using
 * userid from otherdata:
 *
 * <ion-button core-site-plugins-call-ws-new-content name="mod_certificate_get_issued_certificates"
 *             [params]="{certificateid: <% certificate.id %>}" component="mod_certificate" method="mobile_issues_view"
 *             [args]="{cmid: <% cmid %>, courseid: <% courseid %>}" samePage="true" [useOtherData]="['userid']">
 *     {{ 'plugin.mod_certificate_coursecertificate.getissued' | translate }}
 * </ion-button>
 */
class CoreSitePluginsCallWSNewContentDirective extends _classes_call_ws_click_directive__WEBPACK_IMPORTED_MODULE_2__.CoreSitePluginsCallWSOnClickBaseDirective {
  constructor() {
    super(...arguments);
    this.samePage = false; // Whether to display the content in same page or open a new one.
    this.ptrEnabled = true; // Whether PTR should be enabled in the new page.
  }
  /**
   * @inheritdoc
   */
  wsCallSuccess(result) {
    let args = this.args || {};
    if (this.parentContent) {
      args = _services_siteplugins__WEBPACK_IMPORTED_MODULE_3__.CoreSitePlugins.loadOtherDataInArgs(this.args, this.parentContent.otherData, this.useOtherData);
    }
    // Add the properties from the WS call result to the args.
    args = Object.assign(args, result);
    let jsData = this.jsData || {};
    if (jsData === true) {
      jsData = this.parentContent?.data || {};
    }
    if (this.samePage) {
      // Update the parent content (if it exists).
      this.parentContent?.updateContent(args, this.component, this.method, jsData, this.newContentPreSets);
    } else {
      const component = this.component || this.parentContent?.component;
      const method = this.method || this.parentContent?.method;
      const hash = ts_md5__WEBPACK_IMPORTED_MODULE_1__.Md5.hashAsciiStr(JSON.stringify(args));
      _services_navigator__WEBPACK_IMPORTED_MODULE_0__.CoreNavigator.navigateToSitePath(`siteplugins/content/${component}/${method}/${hash}`, {
        params: {
          title: this.title || this.parentContent?.pageTitle,
          args,
          initResult: this.parentContent?.initResult,
          jsData,
          preSets: this.newContentPreSets,
          ptrEnabled: this.ptrEnabled,
          contextLevel: this.contextLevel ?? this.parentContent?.contextLevel,
          contextInstanceId: this.contextInstanceId ?? this.parentContent?.contextInstanceId,
          courseId: this.courseId ?? this.parentContent?.courseId ?? args.courseid
        }
      });
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsCallWSNewContentDirective_BaseFactory;
    return function CoreSitePluginsCallWSNewContentDirective_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsCallWSNewContentDirective_BaseFactory || (ɵCoreSitePluginsCallWSNewContentDirective_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetInheritedFactory"](CoreSitePluginsCallWSNewContentDirective)))(__ngFactoryType__ || CoreSitePluginsCallWSNewContentDirective);
    };
  })(), this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineDirective"]({
    type: CoreSitePluginsCallWSNewContentDirective,
    selectors: [["", "core-site-plugins-call-ws-new-content", ""]],
    inputs: {
      component: "component",
      method: "method",
      args: "args",
      title: "title",
      samePage: [2, "samePage", "samePage", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_4__.toBoolean],
      useOtherData: "useOtherData",
      form: "form",
      jsData: "jsData",
      newContentPreSets: "newContentPreSets",
      contextLevel: "contextLevel",
      contextInstanceId: "contextInstanceId",
      courseId: "courseId",
      ptrEnabled: [2, "ptrEnabled", "ptrEnabled", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_4__.toBoolean]
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵInheritDefinitionFeature"]]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_siteplugins_directives_call-ws-new-content_ts.js.map