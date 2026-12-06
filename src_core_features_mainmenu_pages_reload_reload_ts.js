"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_mainmenu_pages_reload_reload_ts"],{

/***/ 65662
/*!***********************************************************!*\
  !*** ./src/core/features/mainmenu/pages/reload/reload.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreMainMenuReloadPage)
/* harmony export */ });
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
var _staticBlock;






/**
 * Page that displays a loading and then opens the main menu again.
 */
class CoreMainMenuReloadPage {
  /**
   * Runs when the page has fully entered and is now the active page.
   * This event will fire, whether it was the first load or a cached page.
   *
   * This is not done on the ngOnInit because it can happen the page is revisited before destroyed.
   */
  ionViewDidEnter() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_0__.CoreNavigator.navigate('/main', {
      reset: true
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreMainMenuReloadPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreMainMenuReloadPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: CoreMainMenuReloadPage,
    selectors: [["page-core-mainmenu-reload"]],
    decls: 2,
    vars: 0,
    template: function CoreMainMenuReloadPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-content");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "core-loading");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonContent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_4__.CoreLoadingComponent, _directives_content__WEBPACK_IMPORTED_MODULE_5__.CoreContentDirective],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_mainmenu_pages_reload_reload_ts.js.map