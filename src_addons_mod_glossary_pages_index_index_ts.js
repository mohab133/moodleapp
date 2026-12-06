"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_glossary_pages_index_index_ts"],{

/***/ 22552
/*!******************************************************!*\
  !*** ./src/addons/mod/glossary/pages/index/index.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModGlossaryIndexPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _features_course_classes_main_activity_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/classes/main-activity-page */ 2138);
/* harmony import */ var _components_index__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/index */ 14198);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_header__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-header */ 68273);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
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
 * Page that displays a glossary.
 */
class AddonModGlossaryIndexPage extends _features_course_classes_main_activity_page__WEBPACK_IMPORTED_MODULE_1__.CoreCourseModuleMainActivityPage {
  constructor() {
    super(...arguments);
    this.activityComponent = _angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild.required(_components_index__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossaryIndexComponent);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModGlossaryIndexPage_BaseFactory;
    return function AddonModGlossaryIndexPage_Factory(__ngFactoryType__) {
      return (ɵAddonModGlossaryIndexPage_BaseFactory || (ɵAddonModGlossaryIndexPage_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](AddonModGlossaryIndexPage)))(__ngFactoryType__ || AddonModGlossaryIndexPage);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: AddonModGlossaryIndexPage,
    selectors: [["page-addon-mod-glossary-index"]],
    viewQuery: function AddonModGlossaryIndexPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuerySignal"](ctx.activityComponent, _components_index__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossaryIndexComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryAdvance"]();
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵInheritDefinitionFeature"]],
    decls: 11,
    vars: 8,
    consts: [["collapsible", ""], ["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], [3, "dataRetrieved", "module", "courseId"]],
    template: function AddonModGlossaryIndexPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](7, "core-format-text", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](8, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](9, "ion-content")(10, "addon-mod-glossary-index", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("dataRetrieved", function AddonModGlossaryIndexPage_Template_addon_mod_glossary_index_dataRetrieved_10_listener($event) {
          return ctx.updateData($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](4, 6, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.module.id)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("module", ctx.module)("courseId", ctx.courseId);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_3__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonBackButton, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_6__.CoreFormatTextDirective, _core_directives_collapsible_header__WEBPACK_IMPORTED_MODULE_7__.CoreCollapsibleHeaderDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_8__.CoreContentDirective, _components_index__WEBPACK_IMPORTED_MODULE_2__.AddonModGlossaryIndexComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_glossary_pages_index_index_ts.js.map