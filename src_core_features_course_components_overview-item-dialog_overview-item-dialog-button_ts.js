"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_components_overview-item-dialog_overview-item-dialog-button_ts"],{

/***/ 4699
/*!*************************************************************************************************!*\
  !*** ./src/core/features/course/components/overview-item-dialog/overview-item-dialog-button.ts ***!
  \*************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseOverviewItemDialogButtonComponent: () => (/* binding */ CoreCourseOverviewItemDialogButtonComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/overlays/popovers */ 24813);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);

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
 * Component to display a button to open a dialog in an overview item.
 */
class CoreCourseOverviewItemDialogButtonComponent {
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
  }
  /**
   * Open the dialog.
   *
   * @param event Click event.
   */
  openDialog(event) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.preventDefault();
      event.stopPropagation();
      let target = event.target;
      if (target && target.tagName !== 'ION-BUTTON') {
        target = target.parentElement;
      }
      const {
        CoreCourseOverviewItemDialogPopoverComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_course_components_overview-item-dialog_overview-item-dialog-popover_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./overview-item-dialog-popover */ 22626));
      _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_3__.CorePopovers.openWithoutResult({
        component: CoreCourseOverviewItemDialogPopoverComponent,
        componentProps: {
          courseId: _this.courseId(),
          cmId: _this.activity().cmid,
          title: _this.item().parsedData.title,
          description: _this.item().parsedData.description,
          items: _this.item().parsedData.items
        },
        event: {
          target
        }
      });
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseOverviewItemDialogButtonComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseOverviewItemDialogButtonComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: CoreCourseOverviewItemDialogButtonComponent,
    selectors: [["core-course-overview-item-dialog-button"]],
    inputs: {
      courseId: [1, "courseId"],
      activity: [1, "activity"],
      item: [1, "item"]
    },
    decls: 6,
    vars: 1,
    consts: [["fill", "outline", 1, "chip", "ion-text-nowrap", 3, "click"], [1, "ion-display-flex", "ion-align-items-center", "ion-justify-content-between", "ion-flex-grow-1"], [1, "ion-no-margin"], ["role", "presentation", "aria-hidden", "true", 1, "select-icon"], [1, "select-icon-inner"]],
    template: function CoreCourseOverviewItemDialogButtonComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-button", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function CoreCourseOverviewItemDialogButtonComponent_Template_ion_button_click_0_listener($event) {
          return ctx.openDialog($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "div", 1)(2, "p", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](5, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx.item().parsedData.buttoncontent);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_2__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButton, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_6__.CoreUpdateNonReactiveAttributesDirective],
    styles: ["[_nghost-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  min-width: 5rem;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2NvdXJzZS9jb21wb25lbnRzL292ZXJ2aWV3LWl0ZW0tZGlhbG9nL292ZXJ2aWV3LWl0ZW0tZGlhbG9nLWJ1dHRvbi5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNJO0VBQ0ksZUFBQTtBQUFSIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICAgIGlvbi1idXR0b24ge1xuICAgICAgICBtaW4td2lkdGg6IDVyZW07XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_course_components_overview-item-dialog_overview-item-dialog-button_ts.js.map