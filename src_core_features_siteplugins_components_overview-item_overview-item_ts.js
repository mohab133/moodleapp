"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_siteplugins_components_overview-item_overview-item_ts"],{

/***/ 27538
/*!*********************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/overview-item/overview-item.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsOverviewItemComponent: () => (/* binding */ CoreSitePluginsOverviewItemComponent)
/* harmony export */ });
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/compile/components/compile-html/compile-html */ 74978);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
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
 * Component to render a site plugin overview item.
 */
class CoreSitePluginsOverviewItemComponent {
  constructor() {
    this.courseId = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "courseId"
    }] : []));
    this.activity = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "activity"
    }] : []));
    this.item = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "item"
    }] : []));
    this.html = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "html"
    }] : []));
    this.otherData = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "otherData"
    }] : []));
    // Pass jsData even if there's no JS code because the JS variables can be used in the HTML.
    this.jsData = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => ({
      courseId: this.courseId(),
      activity: this.activity(),
      item: this.item(),
      // Make a copy of otherdata to make it unique for each item and activity.
      INIT_OTHERDATA: {
        ...(this.otherData() ?? {})
      } // eslint-disable-line @typescript-eslint/naming-convention
    }), ...(ngDevMode ? [{
      debugName: "jsData"
    }] : []));
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSitePluginsOverviewItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePluginsOverviewItemComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: CoreSitePluginsOverviewItemComponent,
    selectors: [["core-site-plugins-overview-item"]],
    inputs: {
      courseId: [1, "courseId"],
      activity: [1, "activity"],
      item: [1, "item"],
      html: [1, "html"],
      otherData: [1, "otherData"]
    },
    decls: 1,
    vars: 2,
    consts: [[3, "text", "jsData"]],
    template: function CoreSitePluginsOverviewItemComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "core-compile-html", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("text", ctx.html())("jsData", ctx.jsData());
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_0__.CoreSharedModule, _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_3__.CoreCompileHtmlComponent],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_siteplugins_components_overview-item_overview-item_ts.js.map