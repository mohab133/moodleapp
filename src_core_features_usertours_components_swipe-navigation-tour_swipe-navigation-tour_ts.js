"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_usertours_components_swipe-navigation-tour_swipe-navigation-tour_ts"],{

/***/ 45999
/*!***********************************************************************************************!*\
  !*** ./src/core/features/usertours/components/swipe-navigation-tour/swipe-navigation-tour.ts ***!
  \***********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSwipeNavigationTourComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_usertours_services_user_tours__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/usertours/services/user-tours */ 69751);
/* harmony import */ var _core_base_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/base.module */ 2469);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @directives/fa-icon */ 86198);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;







/**
 * Component showing the User Tour for the Swipe Navigation feature.
 */
class CoreSwipeNavigationTourComponent {
  /**
   * Dismiss User Tour.
   */
  dismiss() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _features_usertours_services_user_tours__WEBPACK_IMPORTED_MODULE_1__.CoreUserTours.dismiss();
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSwipeNavigationTourComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSwipeNavigationTourComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: CoreSwipeNavigationTourComponent,
    selectors: [["core-swipe-navigation-tour"]],
    decls: 7,
    vars: 6,
    consts: [["name", "moodle-swipe-navigation", "aria-hidden", "true"], ["expand", "block", "fill", "outline", 3, "click"]],
    template: function CoreSwipeNavigationTourComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "ion-icon", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](3, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "ion-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CoreSwipeNavigationTourComponent_Template_ion_button_click_4_listener() {
          return ctx.dismiss();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](6, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](3, 2, "core.swipenavigationtourdescription"));
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](6, 4, "core.endonesteptour"), "\n");
      }
    },
    dependencies: [_core_base_module__WEBPACK_IMPORTED_MODULE_2__.CoreBaseModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonIcon, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_3__.CoreFaIconDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_4__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  max-width: 85vw;\n}\n[_nghost-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 150px;\n  min-width: 300px;\n}\n[_nghost-%COMP%]   p[_ngcontent-%COMP%] {\n  text-align: center;\n}\n[_nghost-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  --border-width: 2px;\n  --border-color: white;\n  --background: transparent;\n  --color: white;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3VzZXJ0b3Vycy9jb21wb25lbnRzL3N3aXBlLW5hdmlnYXRpb24tdG91ci9zd2lwZS1uYXZpZ2F0aW9uLXRvdXIuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGVBQUE7QUFDSjtBQUNJO0VBQ0ksV0FBQTtFQUNBLGFBQUE7RUFDQSxnQkFBQTtBQUNSO0FBRUk7RUFDSSxrQkFBQTtBQUFSO0FBR0k7RUFDSSxtQkFBQTtFQUNBLHFCQUFBO0VBQ0EseUJBQUE7RUFDQSxjQUFBO0FBRFIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgbWF4LXdpZHRoOiA4NXZ3O1xuXG4gICAgaW9uLWljb24ge1xuICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgaGVpZ2h0OiAxNTBweDtcbiAgICAgICAgbWluLXdpZHRoOiAzMDBweDtcbiAgICB9XG5cbiAgICBwIHtcbiAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIH1cblxuICAgIGlvbi1idXR0b24ge1xuICAgICAgICAtLWJvcmRlci13aWR0aDogMnB4O1xuICAgICAgICAtLWJvcmRlci1jb2xvcjogd2hpdGU7XG4gICAgICAgIC0tYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgICAgIC0tY29sb3I6IHdoaXRlO1xuICAgIH1cblxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_usertours_components_swipe-navigation-tour_swipe-navigation-tour_ts.js.map