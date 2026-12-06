"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_block_badges_components_badges_badges_ts"],{

/***/ 22985
/*!*************************************************************!*\
  !*** ./src/addons/block/badges/components/badges/badges.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBlockBadgesComponent: () => (/* binding */ AddonBlockBadgesComponent)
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







function AddonBlockBadgesComponent_Conditional_0_Template(rf, ctx) {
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
function AddonBlockBadgesComponent_Conditional_2_Template(rf, ctx) {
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
function AddonBlockBadgesComponent_Conditional_3_Template(rf, ctx) {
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
 * Component to render a badges block.
 */
class AddonBlockBadgesComponent extends _features_block_components_pre_rendered_block_pre_rendered_block__WEBPACK_IMPORTED_MODULE_1__.CoreBlockPreRenderedComponent {
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonBlockBadgesComponent_BaseFactory;
    return function AddonBlockBadgesComponent_Factory(__ngFactoryType__) {
      return (ɵAddonBlockBadgesComponent_BaseFactory || (ɵAddonBlockBadgesComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](AddonBlockBadgesComponent)))(__ngFactoryType__ || AddonBlockBadgesComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonBlockBadgesComponent,
    selectors: [["addon-block-badges"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵInheritDefinitionFeature"]],
    decls: 4,
    vars: 6,
    consts: [[1, "ion-text-wrap", 3, "sticky"], ["placeholderType", "column", "placeholderHeight", "120px", 3, "hideUntil", "fullscreen", "placeholderLimit"], [1, "ion-text-wrap", "core-block-content"], [1, "ion-text-wrap", "core-block-footer"], ["contextLevel", "block", 3, "text", "contextInstanceId", "courseId"]],
    template: function AddonBlockBadgesComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](0, AddonBlockBadgesComponent_Conditional_0_Template, 5, 6, "ion-item-divider", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](2, AddonBlockBadgesComponent_Conditional_2_Template, 3, 3, "ion-item", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](3, AddonBlockBadgesComponent_Conditional_3_Template, 3, 3, "ion-item", 3);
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
    styles: ["[_nghost-%COMP%] {\n  --badge-size: 100px;\n  --badge-container-size: 150px;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.badges {\n  list-style: none;\n  margin: 0;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.badges li {\n  position: relative;\n  display: inline-block;\n  text-align: center;\n  margin-top: 1em;\n  vertical-align: top;\n  width: var(--badge-container-size);\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.badges li .badge-name {\n  display: block;\n  padding: 5px;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.badges li .badge-image {\n  width: var(--badge-size);\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.badges li .expireimage {\n  left: calc((var(--badge-container-size) - var(--badge-size)) / 2);\n  top: 0;\n  position: absolute;\n  z-index: 10;\n  opacity: 0.85;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.badges li .expireimage:not(.icon) {\n  content: \"expired\";\n  background-image: url(\"/assets/img/expired.svg\");\n  background-repeat: no-repeat;\n  background-size: var(--badge-size) var(--badge-size);\n  width: var(--badge-size);\n  height: var(--badge-size);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvYmxvY2svYmFkZ2VzL2NvbXBvbmVudHMvYmFkZ2VzL2JhZGdlcy5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksbUJBQUE7RUFDQSw2QkFBQTtBQUNKO0FBR1E7RUFDSSxnQkFBQTtFQUNBLFNBQUE7QUFEWjtBQUdZO0VBQ0ksa0JBQUE7RUFDQSxxQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLG1CQUFBO0VBQ0Esa0NBQUE7QUFEaEI7QUFHZ0I7RUFDSSxjQUFBO0VBQ0EsWUFBQTtBQURwQjtBQUdnQjtFQUNJLHdCQUFBO0FBRHBCO0FBSWdCO0VBQ0ksaUVBQUE7RUFDQSxNQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0VBQ0EsYUFBQTtBQUZwQjtBQUlvQjtFQUNJLGtCQUFBO0VBQ0EsZ0RBQUE7RUFDQSw0QkFBQTtFQUNBLG9EQUFBO0VBQ0Esd0JBQUE7RUFDQSx5QkFBQTtBQUZ4QiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICAtLWJhZGdlLXNpemU6IDEwMHB4O1xuICAgIC0tYmFkZ2UtY29udGFpbmVyLXNpemU6IDE1MHB4O1xuXG4gICAgLmNvcmUtYmxvY2stY29udGVudCA6Om5nLWRlZXAge1xuXG4gICAgICAgIHVsLmJhZGdlcyB7XG4gICAgICAgICAgICBsaXN0LXN0eWxlOiBub25lO1xuICAgICAgICAgICAgbWFyZ2luOiAwO1xuXG4gICAgICAgICAgICBsaSB7XG4gICAgICAgICAgICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgICAgICAgICAgICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgICAgICAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgICAgICAgbWFyZ2luLXRvcDogMWVtO1xuICAgICAgICAgICAgICAgIHZlcnRpY2FsLWFsaWduOiB0b3A7XG4gICAgICAgICAgICAgICAgd2lkdGg6IHZhcigtLWJhZGdlLWNvbnRhaW5lci1zaXplKTtcblxuICAgICAgICAgICAgICAgIC5iYWRnZS1uYW1lIHtcbiAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogYmxvY2s7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDVweDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgLmJhZGdlLWltYWdlIHtcbiAgICAgICAgICAgICAgICAgICAgd2lkdGg6IHZhcigtLWJhZGdlLXNpemUpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIC5leHBpcmVpbWFnZSB7XG4gICAgICAgICAgICAgICAgICAgIGxlZnQ6IGNhbGMoKHZhcigtLWJhZGdlLWNvbnRhaW5lci1zaXplKSAtIHZhcigtLWJhZGdlLXNpemUpKSAvMik7XG4gICAgICAgICAgICAgICAgICAgIHRvcDogMDtcbiAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICAgICAgICB6LWluZGV4OiAxMDtcbiAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogLjg1O1xuXG4gICAgICAgICAgICAgICAgICAgICY6bm90KC5pY29uKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb250ZW50OiAnZXhwaXJlZCc7XG4gICAgICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoJy9hc3NldHMvaW1nL2V4cGlyZWQuc3ZnJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xuICAgICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZC1zaXplOiB2YXIoLS1iYWRnZS1zaXplKSB2YXIoLS1iYWRnZS1zaXplKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiB2YXIoLS1iYWRnZS1zaXplKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGhlaWdodDogdmFyKC0tYmFkZ2Utc2l6ZSk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_block_badges_components_badges_badges_ts.js.map