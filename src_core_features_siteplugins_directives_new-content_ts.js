"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_siteplugins_directives_new-content_ts"],{

/***/ 86981
/*!*****************************************************************!*\
  !*** ./src/core/features/siteplugins/directives/new-content.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsNewContentDirective: () => (/* binding */ CoreSitePluginsNewContentDirective)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var ts_md5__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ts-md5 */ 53265);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/plugin-content/plugin-content */ 46526);
/* harmony import */ var _services_siteplugins__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/siteplugins */ 32832);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
var _staticBlock;
// (C) Copyright 2015 Moodle Pty Ltd.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.








/**
 * Directive to display a new site plugin content when clicked. This new content can be displayed in a new page or in the
 * current page (only if the current page is already displaying a site plugin content).
 *
 * Example usages:
 *
 * A button to go to a new content page:
 *
 * <ion-button core-site-plugins-new-content title="<% certificate.name %>" component="mod_certificate"
 *             method="mobile_issues_view" [args]="{cmid: <% cmid %>, courseid: <% courseid %>}">
 *     {{ 'plugin.mod_certificate_coursecertificate.viewissued' | translate }}
 * </ion-button>
 *
 * A button to load new content in current page using a param from otherdata:
 *
 * <ion-button core-site-plugins-new-content component="mod_certificate" method="mobile_issues_view"
 *         [args]="{cmid: <% cmid %>, courseid: <% courseid %>}" samePage="true" [useOtherData]="['userid']">
 *     {{ 'plugin.mod_certificate_coursecertificate.viewissued' | translate }}
 * </ion-button>
 */
class CoreSitePluginsNewContentDirective {
  constructor() {
    this.samePage = false; // Whether to display the content in same page or open a new one.
    this.ptrEnabled = true; // Whether PTR should be enabled in the new page.
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_1__.ElementRef).nativeElement;
    this.parentContent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsPluginContentComponent, {
      optional: true
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.element.addEventListener('click', ev => {
      ev.preventDefault();
      ev.stopPropagation();
      let args = this.args || {};
      if (this.parentContent) {
        args = _services_siteplugins__WEBPACK_IMPORTED_MODULE_5__.CoreSitePlugins.loadOtherDataInArgs(this.args, this.parentContent.otherData, this.useOtherData);
      }
      if (this.form && document.forms[this.form]) {
        args = Object.assign(args, _static_form__WEBPACK_IMPORTED_MODULE_6__.CoreForms.getDataFromForm(document.forms[this.form]));
      }
      let jsData = this.jsData || {};
      if (jsData === true) {
        jsData = this.parentContent?.data || {};
      }
      if (this.samePage) {
        // Update the parent content (if it exists).
        this.parentContent?.updateContent(args, this.component, this.method, jsData, this.preSets);
      } else {
        const component = this.component || this.parentContent?.component;
        const method = this.method || this.parentContent?.method;
        const hash = ts_md5__WEBPACK_IMPORTED_MODULE_2__.Md5.hashAsciiStr(JSON.stringify(args));
        _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigateToSitePath(`siteplugins/content/${component}/${method}/${hash}`, {
          params: {
            title: this.title || this.parentContent?.pageTitle,
            args,
            initResult: this.parentContent?.initResult,
            jsData,
            preSets: this.preSets,
            ptrEnabled: this.ptrEnabled,
            contextLevel: this.contextLevel ?? this.parentContent?.contextLevel,
            contextInstanceId: this.contextInstanceId ?? this.parentContent?.contextInstanceId,
            courseId: this.courseId ?? this.parentContent?.courseId ?? args.courseid
          }
        });
      }
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSitePluginsNewContentDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePluginsNewContentDirective)();
  }, this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineDirective"]({
    type: CoreSitePluginsNewContentDirective,
    selectors: [["", "core-site-plugins-new-content", ""]],
    inputs: {
      component: "component",
      method: "method",
      args: "args",
      title: "title",
      samePage: [2, "samePage", "samePage", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean],
      useOtherData: "useOtherData",
      form: "form",
      jsData: "jsData",
      preSets: "preSets",
      contextLevel: "contextLevel",
      contextInstanceId: "contextInstanceId",
      courseId: "courseId",
      ptrEnabled: [2, "ptrEnabled", "ptrEnabled", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean]
    }
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_siteplugins_directives_new-content_ts.js.map