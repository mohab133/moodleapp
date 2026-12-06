"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_components_module-description_module-description_ts"],{

/***/ 91336
/*!**************************************************************************************!*\
  !*** ./src/core/features/course/components/module-description/module-description.ts ***!
  \**************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleDescriptionComponent: () => (/* binding */ CoreCourseModuleDescriptionComponent)
/* harmony export */ });
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_collapsible_item__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../directives/collapsible-item */ 35407);
var _staticBlock;







function CoreCourseModuleDescriptionComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-label")(2, "ion-note", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r0.note());
  }
}
function CoreCourseModuleDescriptionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 0)(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "core-format-text", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](4, CoreCourseModuleDescriptionComponent_Conditional_0_Conditional_4_Template, 4, 1, "ion-item", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r0.description())("component", ctx_r0.component())("componentId", ctx_r0.componentId())("contextLevel", ctx_r0.contextLevel())("contextInstanceId", ctx_r0.contextInstanceId())("courseId", ctx_r0.courseId());
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.note() ? 4 : -1);
  }
}
/**
 * Component to display the description of a module.
 *
 * This directive is meant to display a module description in a similar way throughout all the app.
 *
 * You can add a note at the right side of the description by using the 'note' attribute.
 *
 * You can also pass a component and componentId to be used in format-text.
 *
 * Module descriptions are shortened by default, allowing the user to see the full description by clicking in it.
 * If you want the whole description to be shown you can use the 'showFull' attribute.
 *
 * Example usage:
 *
 * <core-course-module-description [description]="myDescription"></core-course-module-description>
 *
 * @deprecated since 4.0 use core-course-module-info instead.
 * Keeping this a bit more to avoid plugins breaking.
 */
class CoreCourseModuleDescriptionComponent {
  constructor() {
    this.description = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "description"
    }] : [])); // The description to display.
    this.note = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "note"
    }] : [])); // A note to display along with the description.
    this.component = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "component"
    }] : [])); // Component for format text directive.
    this.componentId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "componentId"
    }] : [])); // Component ID to use in conjunction with the component.
    this.showFull = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(false, ...(ngDevMode ? [{
      debugName: "showFull",
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean
    }] : [{
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean
    }])); // Whether to always display the full description.
    this.contextLevel = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "contextLevel"
    }] : [])); // The context level.
    this.contextInstanceId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "contextInstanceId"
    }] : [])); // The instance ID related to the context.
    this.courseId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "courseId"
    }] : [])); // Course ID the text belongs to. It can be used to improve performance with filters.
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseModuleDescriptionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseModuleDescriptionComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreCourseModuleDescriptionComponent,
    selectors: [["core-course-module-description"]],
    hostVars: 2,
    hostBindings: function CoreCourseModuleDescriptionComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("deprecated", true);
      }
    },
    inputs: {
      description: [1, "description"],
      note: [1, "note"],
      component: [1, "component"],
      componentId: [1, "componentId"],
      showFull: [1, "showFull"],
      contextLevel: [1, "contextLevel"],
      contextInstanceId: [1, "contextInstanceId"],
      courseId: [1, "courseId"]
    },
    decls: 1,
    vars: 1,
    consts: [[1, "ion-text-wrap"], ["collapsible-item", "", 3, "text", "component", "componentId", "contextLevel", "contextInstanceId", "courseId"], ["slot", "end"]],
    template: function CoreCourseModuleDescriptionComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](0, CoreCourseModuleDescriptionComponent_Conditional_0_Template, 5, 7, "ion-card");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.description() ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_0__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonNote, _directives_format_text__WEBPACK_IMPORTED_MODULE_5__.CoreFormatTextDirective, _directives_collapsible_item__WEBPACK_IMPORTED_MODULE_6__.CoreCollapsibleItemDirective],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_course_components_module-description_module-description_ts.js.map