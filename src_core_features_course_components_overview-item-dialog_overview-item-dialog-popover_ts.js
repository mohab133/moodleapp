"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_components_overview-item-dialog_overview-item-dialog-popover_ts"],{

/***/ 22626
/*!**************************************************************************************************!*\
  !*** ./src/core/features/course/components/overview-item-dialog/overview-item-dialog-popover.ts ***!
  \**************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseOverviewItemDialogPopoverComponent: () => (/* binding */ CoreCourseOverviewItemDialogPopoverComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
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





const _c0 = (a0, a1) => ({
  label: a0,
  value: a1
});
const _c1 = a0 => ({
  $a: a0
});
const _forTrack0 = ($index, $item) => $item.label;
function CoreCourseOverviewItemDialogPopoverComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r0.title())("contextInstanceId", ctx_r0.cmId())("courseId", ctx_r0.courseId());
  }
}
function CoreCourseOverviewItemDialogPopoverComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r0.description())("contextInstanceId", ctx_r0.cmId())("courseId", ctx_r0.courseId());
  }
}
function CoreCourseOverviewItemDialogPopoverComponent_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "li", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("innerHTML", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](1, 1, "core.labelvalue", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](7, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction2"](4, _c0, item_r2.label, `<span class='core-bold'>${item_r2.value}</span>`))), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeHtml"]);
  }
}
function CoreCourseOverviewItemDialogPopoverComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ul");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrepeaterCreate"](1, CoreCourseOverviewItemDialogPopoverComponent_Conditional_3_For_2_Template, 2, 9, "li", 3, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrepeater"](ctx_r0.items());
  }
}
/**
 * Popover to display the overview item dialog content.
 */
class CoreCourseOverviewItemDialogPopoverComponent {
  constructor() {
    this.courseId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "courseId"
    }] : []));
    this.cmId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "cmId"
    }] : []));
    this.title = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "title"
    }] : []));
    this.description = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "description"
    }] : []));
    this.items = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)([], ...(ngDevMode ? [{
      debugName: "items"
    }] : []));
    // Wrap items values in a span to be able to apply styles like it's done in LMS.
    this.formattedItems = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.computed)(() => this.items().map(item => ({
      label: item.label,
      value: `<span class="core-course-overview-item-dialog-item-value">${item.value}</span>`
    })), ...(ngDevMode ? [{
      debugName: "formattedItems"
    }] : []));
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseOverviewItemDialogPopoverComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseOverviewItemDialogPopoverComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreCourseOverviewItemDialogPopoverComponent,
    selectors: [["core-course-overview-item-dialog-popover"]],
    inputs: {
      courseId: [1, "courseId"],
      cmId: [1, "cmId"],
      title: [1, "title"],
      description: [1, "description"],
      items: [1, "items"]
    },
    decls: 4,
    vars: 3,
    consts: [[1, "ion-padding"], [1, "core-bold"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], [3, "innerHTML"]],
    template: function CoreCourseOverviewItemDialogPopoverComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, CoreCourseOverviewItemDialogPopoverComponent_Conditional_1_Template, 2, 3, "p", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](2, CoreCourseOverviewItemDialogPopoverComponent_Conditional_2_Template, 2, 3, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](3, CoreCourseOverviewItemDialogPopoverComponent_Conditional_3_Template, 3, 0, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.title() ? 1 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.description() ? 2 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.items().length ? 3 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_2__.CoreSharedModule, _directives_format_text__WEBPACK_IMPORTED_MODULE_4__.CoreFormatTextDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_course_components_overview-item-dialog_overview-item-dialog-popover_ts.js.map