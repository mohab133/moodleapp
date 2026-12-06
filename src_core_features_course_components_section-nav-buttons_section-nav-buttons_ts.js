"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_components_section-nav-buttons_section-nav-buttons_ts"],{

/***/ 87368
/*!****************************************************************************************!*\
  !*** ./src/core/features/course/components/section-nav-buttons/section-nav-buttons.ts ***!
  \****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseSectionNavButtonsComponent: () => (/* binding */ CoreCourseSectionNavButtonsComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/constants */ 86123);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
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












function CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-button", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      const previousSectionValue_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](0);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.sectionChange.emit(previousSectionValue_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "ion-icon", 3)(3, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    const previousSectionValue_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](1, 3, "core.previous") + ": " + previousSectionValue_r3.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("text", previousSectionValue_r3.name)("contextInstanceId", ctx_r1.courseId());
  }
}
function CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-button", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      const nextSectionValue_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](1);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.sectionChange.emit(nextSectionValue_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "core-format-text", 4)(3, "ion-icon", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    const nextSectionValue_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](1, 3, "core.next") + ": " + nextSectionValue_r5.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("text", nextSectionValue_r5.name)("contextInstanceId", ctx_r1.courseId());
  }
}
function CoreCourseSectionNavButtonsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](1, CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_1_Template, 4, 5, "ion-button", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](2, CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_2_Template, 4, 5, "ion-button", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    const previousSectionValue_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](0);
    const nextSectionValue_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](previousSectionValue_r3 ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](nextSectionValue_r5 ? 2 : -1);
  }
}
/**
 * Component to display previous/next section navigation buttons.
 *
 * Example usage:
 * <core-course-section-nav-buttons [currentSectionId]="selectedSection?.id" [allSections]="sections"
 *     [courseId]="course.id" (sectionChange)="sectionChanged($event)" />
 */
class CoreCourseSectionNavButtonsComponent {
  constructor() {
    this.currentSectionId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "currentSectionId"
    }] : []));
    this.allSections = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "allSections"
    }] : []));
    this.courseId = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "courseId"
    }] : []));
    this.enabled = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "enabled"
    }] : []));
    this.previousSection = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const enabled = this.enabled();
      const currentSectionId = this.currentSectionId();
      const allSections = this.allSections();
      if (!enabled || currentSectionId === undefined || !allSections) {
        return undefined;
      }
      if (currentSectionId === _features_course_constants__WEBPACK_IMPORTED_MODULE_4__.CORE_COURSE_ALL_SECTIONS_ID) {
        return undefined;
      }
      const currentIndex = allSections.findIndex(section => section.id === currentSectionId);
      for (let i = currentIndex - 1; i >= 1; i--) {
        if (_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_5__.CoreCourseHelper.canDisplaySectionOnCourse(allSections[i])) {
          return allSections[i];
        }
      }
      return undefined;
    }, ...(ngDevMode ? [{
      debugName: "previousSection"
    }] : []));
    this.nextSection = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const enabled = this.enabled();
      const currentSectionId = this.currentSectionId();
      const allSections = this.allSections();
      if (!enabled || currentSectionId === undefined || !allSections) {
        return undefined;
      }
      if (currentSectionId === _features_course_constants__WEBPACK_IMPORTED_MODULE_4__.CORE_COURSE_ALL_SECTIONS_ID) {
        return undefined;
      }
      const currentIndex = allSections.findIndex(section => section.id === currentSectionId);
      for (let i = currentIndex + 1; i < allSections.length; i++) {
        if (_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_5__.CoreCourseHelper.canDisplaySectionOnCourse(allSections[i])) {
          return allSections[i];
        }
      }
      return undefined;
    }, ...(ngDevMode ? [{
      debugName: "nextSection"
    }] : []));
    this.sectionChange = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.output)();
    const siteId = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId();
    this.updateSiteObserver = _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.SITE_UPDATED, () => {
      this.checkFeatureEnabled();
    }, siteId);
    this.checkFeatureEnabled();
  }
  /**
   * Check if the feature is enabled.
   */
  checkFeatureEnabled() {
    const site = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getRequiredCurrentSite();
    const disabled = site.isFeatureDisabled(CoreCourseSectionNavButtonsComponent.FEATURE_NAME);
    this.enabled.set(!disabled);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.updateSiteObserver.off();
  }
  static #_ = (() => _staticBlock = () => (this.FEATURE_NAME = 'NoDelegate_CoreCourseSectionNavigation', this.ɵfac = function CoreCourseSectionNavButtonsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseSectionNavButtonsComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
    type: CoreCourseSectionNavButtonsComponent,
    selectors: [["core-course-section-nav-buttons"]],
    inputs: {
      currentSectionId: [1, "currentSectionId"],
      allSections: [1, "allSections"],
      courseId: [1, "courseId"]
    },
    outputs: {
      sectionChange: "sectionChange"
    },
    decls: 3,
    vars: 3,
    consts: [[1, "core-course-section-nav-buttons", "list-item-limited-width"], ["expand", "block", 1, "ion-text-nowrap", 3, "ariaLabel"], ["expand", "block", 1, "ion-text-nowrap", 3, "click", "ariaLabel"], ["name", "fas-arrow-left", "slot", "start", "aria-hidden", "true"], ["contextLevel", "course", 3, "text", "contextInstanceId"], ["name", "fas-arrow-right", "slot", "end", "aria-hidden", "true"]],
    template: function CoreCourseSectionNavButtonsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdeclareLet"](0)(1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](2, CoreCourseSectionNavButtonsComponent_Conditional_2_Template, 3, 2, "div", 0);
      }
      if (rf & 2) {
        const previousSectionValue_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstoreLet"](ctx.previousSection());
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
        const nextSectionValue_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstoreLet"](ctx.nextSection());
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](previousSectionValue_r6 || nextSectionValue_r7 ? 2 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_3__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonIcon, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_10__.CoreFaIconDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_11__.CoreFormatTextDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__.TranslatePipe],
    styles: [".core-course-section-nav-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding-left: 8px;\n  padding-right: 8px;\n}\n.core-course-section-nav-buttons[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  flex: 1;\n  margin-left: 4px;\n  margin-right: 4px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2NvdXJzZS9jb21wb25lbnRzL3NlY3Rpb24tbmF2LWJ1dHRvbnMvc2VjdGlvbi1uYXYtYnV0dG9ucy5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksYUFBQTtFQUNBLDhCQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtBQUNKO0FBQ0k7RUFDSSxPQUFBO0VBQ0EsZ0JBQUE7RUFDQSxpQkFBQTtBQUNSIiwic291cmNlc0NvbnRlbnQiOlsiLmNvcmUtY291cnNlLXNlY3Rpb24tbmF2LWJ1dHRvbnMge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIHBhZGRpbmctbGVmdDogOHB4O1xuICAgIHBhZGRpbmctcmlnaHQ6IDhweDtcblxuICAgIGlvbi1idXR0b24ge1xuICAgICAgICBmbGV4OiAxO1xuICAgICAgICBtYXJnaW4tbGVmdDogNHB4O1xuICAgICAgICBtYXJnaW4tcmlnaHQ6IDRweDtcbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_course_components_section-nav-buttons_section-nav-buttons_ts.js.map