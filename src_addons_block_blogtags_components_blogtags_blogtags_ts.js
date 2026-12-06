"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_block_blogtags_components_blogtags_blogtags_ts"],{

/***/ 68272
/*!*******************************************************************!*\
  !*** ./src/addons/block/blogtags/components/blogtags/blogtags.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBlockBlogTagsComponent: () => (/* binding */ AddonBlockBlogTagsComponent)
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







function AddonBlockBlogTagsComponent_Conditional_0_Template(rf, ctx) {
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
function AddonBlockBlogTagsComponent_Conditional_2_Template(rf, ctx) {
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
function AddonBlockBlogTagsComponent_Conditional_3_Template(rf, ctx) {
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
 * Component to render a blo gtags block.
 */
class AddonBlockBlogTagsComponent extends _features_block_components_pre_rendered_block_pre_rendered_block__WEBPACK_IMPORTED_MODULE_1__.CoreBlockPreRenderedComponent {
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonBlockBlogTagsComponent_BaseFactory;
    return function AddonBlockBlogTagsComponent_Factory(__ngFactoryType__) {
      return (ɵAddonBlockBlogTagsComponent_BaseFactory || (ɵAddonBlockBlogTagsComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](AddonBlockBlogTagsComponent)))(__ngFactoryType__ || AddonBlockBlogTagsComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonBlockBlogTagsComponent,
    selectors: [["addon-block-blog-tags"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵInheritDefinitionFeature"]],
    decls: 4,
    vars: 6,
    consts: [[1, "ion-text-wrap", 3, "sticky"], ["placeholderType", "column", "placeholderHeight", "120px", 3, "hideUntil", "fullscreen", "placeholderLimit"], [1, "ion-text-wrap", "core-block-content"], [1, "ion-text-wrap", "core-block-footer"], ["contextLevel", "block", 3, "text", "contextInstanceId", "courseId"]],
    template: function AddonBlockBlogTagsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](0, AddonBlockBlogTagsComponent_Conditional_0_Template, 5, 6, "ion-item-divider", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](2, AddonBlockBlogTagsComponent_Conditional_2_Template, 3, 3, "ion-item", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](3, AddonBlockBlogTagsComponent_Conditional_3_Template, 3, 3, "ion-item", 3);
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
    styles: ["[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list {\n  list-style: none;\n  margin: 0;\n  -webkit-padding-start: 0;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li {\n  padding: 0.2em;\n  display: inline-block;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li a {\n  background: var(--primary);\n  color: var(--primary-contrast);\n  padding: 3px 8px;\n  -webkit-font-smoothing: antialiased;\n  display: inline-block;\n  min-width: 10px;\n  font-weight: bold;\n  line-height: 1;\n  text-align: center;\n  white-space: nowrap;\n  contain: content;\n  vertical-align: baseline;\n  text-decoration: none;\n  border-radius: var(--mdl-shape-borderRadius-xs);\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s20 {\n  font-size: 1.5em;\n  font-weight: bold;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s19 {\n  font-size: 1.5em;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s18 {\n  font-size: 1.4em;\n  font-weight: bold;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s17 {\n  font-size: 1.4em;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s16 {\n  font-size: 1.3em;\n  font-weight: bold;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s15 {\n  font-size: 1.3em;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s14 {\n  font-size: 1.2em;\n  font-weight: bold;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s13 {\n  font-size: 1.2em;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s12, \n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s11 {\n  font-size: 1.1em;\n  font-weight: bold;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s10, \n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s9 {\n  font-size: 1.1em;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s8, \n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s7 {\n  font-size: 1em;\n  font-weight: bold;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s6, \n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s5 {\n  font-size: 1em;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s4, \n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s3 {\n  font-size: 0.9em;\n  font-weight: bold;\n}\n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s2, \n[_nghost-%COMP%]   .core-block-content[_ngcontent-%COMP%]     ul.inline-list li .s1 {\n  font-size: 0.9em;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvYmxvY2svYmxvZ3RhZ3MvY29tcG9uZW50cy9ibG9ndGFncy9ibG9ndGFncy5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNJO0VBQ0ksZ0JBQUE7RUFDQSxTQUFBO0VBQ0Esd0JBQUE7QUFBUjtBQUVRO0VBQ0ksY0FBQTtFQUNBLHFCQUFBO0FBQVo7QUFFWTtFQUNJLDBCQUFBO0VBQ0EsOEJBQUE7RUFDQSxnQkFBQTtFQUNBLG1DQUFBO0VBQ0EscUJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGdCQUFBO0VBQ0Esd0JBQUE7RUFDQSxxQkFBQTtFQUNBLCtDQUFBO0FBQWhCO0FBRVk7RUFDSSxnQkFBQTtFQUNBLGlCQUFBO0FBQWhCO0FBR1k7RUFDSSxnQkFBQTtBQURoQjtBQUlZO0VBQ0ksZ0JBQUE7RUFDQSxpQkFBQTtBQUZoQjtBQUtZO0VBQ0ksZ0JBQUE7QUFIaEI7QUFNWTtFQUNJLGdCQUFBO0VBQ0EsaUJBQUE7QUFKaEI7QUFPWTtFQUNJLGdCQUFBO0FBTGhCO0FBUVk7RUFDSSxnQkFBQTtFQUNBLGlCQUFBO0FBTmhCO0FBU1k7RUFDSSxnQkFBQTtBQVBoQjtBQVVZOztFQUVJLGdCQUFBO0VBQ0EsaUJBQUE7QUFSaEI7QUFXWTs7RUFFSSxnQkFBQTtBQVRoQjtBQVlZOztFQUVJLGNBQUE7RUFDQSxpQkFBQTtBQVZoQjtBQWFZOztFQUVJLGNBQUE7QUFYaEI7QUFjWTs7RUFFSSxnQkFBQTtFQUNBLGlCQUFBO0FBWmhCO0FBZVk7O0VBRUksZ0JBQUE7QUFiaEIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCAuY29yZS1ibG9jay1jb250ZW50IDo6bmctZGVlcCB7XG4gICAgdWwuaW5saW5lLWxpc3Qge1xuICAgICAgICBsaXN0LXN0eWxlOiBub25lO1xuICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgIC13ZWJraXQtcGFkZGluZy1zdGFydDogMDtcblxuICAgICAgICBsaSB7XG4gICAgICAgICAgICBwYWRkaW5nOiAuMmVtO1xuICAgICAgICAgICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuXG4gICAgICAgICAgICBhIHtcbiAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1wcmltYXJ5KTtcbiAgICAgICAgICAgICAgICBjb2xvcjogdmFyKC0tcHJpbWFyeS1jb250cmFzdCk7XG4gICAgICAgICAgICAgICAgcGFkZGluZzogM3B4IDhweDtcbiAgICAgICAgICAgICAgICAtd2Via2l0LWZvbnQtc21vb3RoaW5nOiBhbnRpYWxpYXNlZDtcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgICAgICAgICAgICAgbWluLXdpZHRoOiAxMHB4O1xuICAgICAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgICAgICAgICAgICAgIGxpbmUtaGVpZ2h0OiAxO1xuICAgICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICAgICAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgICAgICAgICAgICAgIGNvbnRhaW46IGNvbnRlbnQ7XG4gICAgICAgICAgICAgICAgdmVydGljYWwtYWxpZ246IGJhc2VsaW5lO1xuICAgICAgICAgICAgICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbiAgICAgICAgICAgICAgICBib3JkZXItcmFkaXVzOiB2YXIoLS1tZGwtc2hhcGUtYm9yZGVyUmFkaXVzLXhzKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC5zMjAge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMS41ZW07XG4gICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5zMTkge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMS41ZW07XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5zMTgge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMS40ZW07XG4gICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5zMTcge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMS40ZW07XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5zMTYge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMS4zZW07XG4gICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5zMTUge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMS4zZW07XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5zMTQge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMS4yZW07XG4gICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5zMTMge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMS4yZW07XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5zMTIsXG4gICAgICAgICAgICAuczExIHtcbiAgICAgICAgICAgICAgICBmb250LXNpemU6IDEuMWVtO1xuICAgICAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAuczEwLFxuICAgICAgICAgICAgLnM5IHtcbiAgICAgICAgICAgICAgICBmb250LXNpemU6IDEuMWVtO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAuczgsXG4gICAgICAgICAgICAuczcge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMWVtO1xuICAgICAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAuczYsXG4gICAgICAgICAgICAuczUge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMWVtO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAuczQsXG4gICAgICAgICAgICAuczMge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMC45ZW07XG4gICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5zMixcbiAgICAgICAgICAgIC5zMSB7XG4gICAgICAgICAgICAgICAgZm9udC1zaXplOiAwLjllbTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_block_blogtags_components_blogtags_blogtags_ts.js.map