"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_sharedfiles_pages_list_list_ts"],{

/***/ 35131
/*!**********************************************************!*\
  !*** ./src/core/features/sharedfiles/pages/list/list.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSharedFilesListPage)
/* harmony export */ });
/* harmony import */ var _static_file_utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @static/file-utils */ 31169);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _components_list_list__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../components/list/list */ 87207);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
var _staticBlock;









/**
 * Page to display the list of shared files.
 */
class CoreSharedFilesListPage {
  constructor() {
    this.manage = false;
    this.showSitePicker = false;
    this.path = '';
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.siteId = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteParam('siteId');
    this.mimetypes = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteParam('mimetypes');
    this.manage = !!_services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteBooleanParam('manage');
    this.path = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteParam('path') || '';
    this.showSitePicker = !_services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteParam('hideSitePicker');
    this.calculateTitle(this.path);
  }
  /**
   * Calculate the title.
   *
   * @param path Path to use.
   */
  calculateTitle(path) {
    if (path) {
      this.title = _static_file_utils__WEBPACK_IMPORTED_MODULE_0__.CoreFileUtils.getFileAndDirectoryFromPath(path).name;
    } else {
      this.title = _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.sharedfiles.sharedfiles');
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSharedFilesListPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSharedFilesListPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: CoreSharedFilesListPage,
    selectors: [["page-core-shared-files-list"]],
    decls: 10,
    vars: 11,
    consts: [["slot", "start"], [3, "text"], [3, "onPathChanged", "siteId", "mimetypes", "isModal", "manage", "pick", "path", "showSitePicker"]],
    template: function CoreSharedFilesListPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "ion-content")(9, "core-shared-files-list", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("onPathChanged", function CoreSharedFilesListPage_Template_core_shared_files_list_onPathChanged_9_listener($event) {
          return ctx.calculateTitle($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx.title);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("siteId", ctx.siteId)("mimetypes", ctx.mimetypes)("isModal", false)("manage", ctx.manage)("pick", false)("path", ctx.path)("showSitePicker", ctx.showSitePicker);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_3__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonBackButton, _directives_content__WEBPACK_IMPORTED_MODULE_7__.CoreContentDirective, _components_list_list__WEBPACK_IMPORTED_MODULE_4__.CoreSharedFilesListComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_8__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_sharedfiles_pages_list_list_ts.js.map