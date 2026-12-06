"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_block_components_only-title-block_only-title-block_ts"],{

/***/ 77886
/*!*********************************************************************************!*\
  !*** ./src/core/features/block/components/only-title-block/only-title-block.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreBlockOnlyTitleComponent: () => (/* binding */ CoreBlockOnlyTitleComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_base_block_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../classes/base-block-component */ 3484);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;






/**
 * Component to render blocks with only a title and link.
 */
class CoreBlockOnlyTitleComponent extends _classes_base_block_component__WEBPACK_IMPORTED_MODULE_1__.CoreBlockBaseComponent {
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.fetchContentDefaultError = `Error getting block data: ${_this.block.contents?.title ?? _this.title}`;
      yield _superprop_getNgOnInit().call(_this);
    })();
  }
  /**
   * Go to the block page.
   */
  gotoBlock() {
    if (!this.link) {
      return;
    }
    const navOptions = this.navOptions || {};
    if (this.linkParams) {
      navOptions.params = this.linkParams;
    }
    _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.navigateToSitePath(this.link, navOptions);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreBlockOnlyTitleComponent_BaseFactory;
    return function CoreBlockOnlyTitleComponent_Factory(__ngFactoryType__) {
      return (ɵCoreBlockOnlyTitleComponent_BaseFactory || (ɵCoreBlockOnlyTitleComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](CoreBlockOnlyTitleComponent)))(__ngFactoryType__ || CoreBlockOnlyTitleComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: CoreBlockOnlyTitleComponent,
    selectors: [["core-block-only-title"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵInheritDefinitionFeature"]],
    decls: 5,
    vars: 4,
    consts: [["button", "", 1, "ion-text-wrap", "divider", 3, "click", "detail"]],
    template: function CoreBlockOnlyTitleComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-item", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function CoreBlockOnlyTitleComponent_Template_ion_item_click_0_listener() {
          return ctx.gotoBlock();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "ion-label")(2, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("detail", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](4, 2, ctx.title));
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_3__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonLabel, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   ion-item-divider[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2Jsb2NrL2NvbXBvbmVudHMvb25seS10aXRsZS1ibG9jay9vbmx5LXRpdGxlLWJsb2NrLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0k7RUFDSSxlQUFBO0FBQVIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgaW9uLWl0ZW0tZGl2aWRlciB7XG4gICAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_block_components_only-title-block_only-title-block_ts.js.map