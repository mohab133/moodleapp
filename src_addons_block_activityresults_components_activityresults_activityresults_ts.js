"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_block_activityresults_components_activityresults_activityresults_ts"],{

/***/ 56874
/*!****************************************************************************************!*\
  !*** ./src/addons/block/activityresults/components/activityresults/activityresults.ts ***!
  \****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBlockActivityResultsComponent: () => (/* binding */ AddonBlockActivityResultsComponent)
/* harmony export */ });
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_block_components_pre_rendered_block_pre_rendered_block__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/block/components/pre-rendered-block/pre-rendered-block */ 2638);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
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







function AddonBlockActivityResultsComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item-divider", 0)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("sticky", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](4, 4, ctx_r0.title))("contextInstanceId", ctx_r0.block.instanceid)("courseId", ctx_r0.courseId);
  }
}
function AddonBlockActivityResultsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item", 2)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("text", ctx_r0.block.contents == null ? null : ctx_r0.block.contents.content)("contextInstanceId", ctx_r0.block.instanceid)("courseId", ctx_r0.courseId);
  }
}
function AddonBlockActivityResultsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item", 3)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("text", ctx_r0.block.contents == null ? null : ctx_r0.block.contents.footer)("contextInstanceId", ctx_r0.block.instanceid)("courseId", ctx_r0.courseId);
  }
}
/**
 * Component to render a activity results block.
 */
class AddonBlockActivityResultsComponent extends _features_block_components_pre_rendered_block_pre_rendered_block__WEBPACK_IMPORTED_MODULE_1__.CoreBlockPreRenderedComponent {
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonBlockActivityResultsComponent_BaseFactory;
    return function AddonBlockActivityResultsComponent_Factory(__ngFactoryType__) {
      return (ɵAddonBlockActivityResultsComponent_BaseFactory || (ɵAddonBlockActivityResultsComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](AddonBlockActivityResultsComponent)))(__ngFactoryType__ || AddonBlockActivityResultsComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonBlockActivityResultsComponent,
    selectors: [["addon-block-activity-results"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵInheritDefinitionFeature"]],
    decls: 4,
    vars: 6,
    consts: [[1, "ion-text-wrap", 3, "sticky"], ["placeholderType", "column", "placeholderHeight", "120px", 3, "hideUntil", "fullscreen", "placeholderLimit"], [1, "ion-text-wrap", "core-block-content"], [1, "ion-text-wrap", "core-block-footer"], ["contextLevel", "block", 3, "text", "contextInstanceId", "courseId"]],
    template: function AddonBlockActivityResultsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](0, AddonBlockActivityResultsComponent_Conditional_0_Template, 5, 6, "ion-item-divider", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](2, AddonBlockActivityResultsComponent_Conditional_2_Template, 3, 3, "ion-item", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](3, AddonBlockActivityResultsComponent_Conditional_3_Template, 3, 3, "ion-item", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.title ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("hideUntil", ctx.loaded)("fullscreen", false)("placeholderLimit", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"]((ctx.block.contents == null ? null : ctx.block.contents.content) ? 2 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"]((ctx.block.contents == null ? null : ctx.block.contents.footer) ? 3 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_0__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonLabel, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_4__.CoreLoadingComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_5__.CoreFormatTextDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     table.grades {\n  text-align: start;\n  width: 100%;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     table.grades .number {\n  text-align: start;\n  width: 10%;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     table.grades .name {\n  text-align: start;\n  width: 77%;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     table.grades .grade {\n  text-align: end;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvYmxvY2svYWN0aXZpdHlyZXN1bHRzL2NvbXBvbmVudHMvYWN0aXZpdHlyZXN1bHRzL2FjdGl2aXR5cmVzdWx0cy5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNJO0VBQ0ksaUJBQUE7RUFDQSxXQUFBO0FBQVI7QUFFUTtFQUNJLGlCQUFBO0VBQ0EsVUFBQTtBQUFaO0FBR1E7RUFDSSxpQkFBQTtFQUNBLFVBQUE7QUFEWjtBQUlRO0VBQ0ksZUFBQTtBQUZaIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3QgLmNvcmUtYmxvY2stY29udGVudCA6Om5nLWRlZXAge1xuICAgIHRhYmxlLmdyYWRlcyB7XG4gICAgICAgIHRleHQtYWxpZ246IHN0YXJ0O1xuICAgICAgICB3aWR0aDogMTAwJTtcblxuICAgICAgICAubnVtYmVyIHtcbiAgICAgICAgICAgIHRleHQtYWxpZ246IHN0YXJ0O1xuICAgICAgICAgICAgd2lkdGg6IDEwJTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5uYW1lIHtcbiAgICAgICAgICAgIHRleHQtYWxpZ246IHN0YXJ0O1xuICAgICAgICAgICAgd2lkdGg6IDc3JTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5ncmFkZSB7XG4gICAgICAgICAgICB0ZXh0LWFsaWduOiBlbmQ7XG4gICAgICAgIH1cbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_block_activityresults_components_activityresults_activityresults_ts.js.map