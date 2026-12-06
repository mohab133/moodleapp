"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_lesson_pages_index_index_ts"],{

/***/ 65712
/*!****************************************************!*\
  !*** ./src/addons/mod/lesson/pages/index/index.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModLessonIndexPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _features_course_classes_main_activity_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/classes/main-activity-page */ 2138);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _components_index_index__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/index/index */ 10190);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_header__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-header */ 68273);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_page_title__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../../core/directives/page-title */ 49111);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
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
 * Page that displays the lesson entry page.
 */
class AddonModLessonIndexPage extends _features_course_classes_main_activity_page__WEBPACK_IMPORTED_MODULE_1__.CoreCourseModuleMainActivityPage {
  constructor() {
    super(...arguments);
    this.activityComponent = _angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild.required(_components_index_index__WEBPACK_IMPORTED_MODULE_3__.AddonModLessonIndexComponent);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    super.ngOnInit();
    this.group = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteNumberParam('group');
    this.action = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('action');
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModLessonIndexPage_BaseFactory;
    return function AddonModLessonIndexPage_Factory(__ngFactoryType__) {
      return (ɵAddonModLessonIndexPage_BaseFactory || (ɵAddonModLessonIndexPage_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetInheritedFactory"](AddonModLessonIndexPage)))(__ngFactoryType__ || AddonModLessonIndexPage);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: AddonModLessonIndexPage,
    selectors: [["page-addon-mod-lesson-index"]],
    viewQuery: function AddonModLessonIndexPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuerySignal"](ctx.activityComponent, _components_index_index__WEBPACK_IMPORTED_MODULE_3__.AddonModLessonIndexComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryAdvance"]();
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵInheritDefinitionFeature"]],
    decls: 14,
    vars: 15,
    consts: [["collapsible", ""], ["slot", "start"], [3, "text"], ["core-page-title", ""], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], [1, "limited-width"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "dataRetrieved", "module", "courseId", "group", "action"]],
    template: function AddonModLessonIndexPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "ion-title")(6, "h1", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](7, "core-format-text", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](8, "ion-buttons", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "ion-content", 6)(10, "ion-refresher", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ionRefresh", function AddonModLessonIndexPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          let tmp_0_0;
          return (tmp_0_0 = ctx.activityComponent()) == null ? null : tmp_0_0.doRefresh($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](11, "ion-refresher-content", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "addon-mod-lesson-index", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("dataRetrieved", function AddonModLessonIndexPage_Template_addon_mod_lesson_index_dataRetrieved_13_listener($event) {
          return ctx.updateData($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        let tmp_4_0;
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](4, 11, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.module.id)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", (tmp_4_0 = ctx.activityComponent()) == null ? null : tmp_4_0.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](12, 13, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("module", ctx.module)("courseId", ctx.courseId)("group", ctx.group)("action", ctx.action);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_4__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonBackButton, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_7__.CoreFormatTextDirective, _core_directives_collapsible_header__WEBPACK_IMPORTED_MODULE_8__.CoreCollapsibleHeaderDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_9__.CoreContentDirective, _core_directives_page_title__WEBPACK_IMPORTED_MODULE_10__.CorePageTitleDirective, _components_index_index__WEBPACK_IMPORTED_MODULE_3__.AddonModLessonIndexComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_lesson_pages_index_index_ts.js.map