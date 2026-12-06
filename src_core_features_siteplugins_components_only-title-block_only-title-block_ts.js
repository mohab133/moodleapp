"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_siteplugins_components_only-title-block_only-title-block_ts"],{

/***/ 74786
/*!***************************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/only-title-block/only-title-block.ts ***!
  \***************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsOnlyTitleBlockComponent: () => (/* binding */ CoreSitePluginsOnlyTitleBlockComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var ts_md5__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ts-md5 */ 53265);
/* harmony import */ var _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/block/classes/base-block-component */ 3484);
/* harmony import */ var _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/block/services/block-delegate */ 87126);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;









/**
 * Component to render blocks with only a title and link.
 */
class CoreSitePluginsOnlyTitleBlockComponent extends _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_2__.CoreBlockBaseComponent {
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
    const handlerName = _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_3__.CoreBlockDelegate.getHandlerName(this.block.name);
    const handler = _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_4__.CoreSitePlugins.getSitePluginHandler(handlerName);
    if (!handler) {
      return;
    }
    const args = {
      contextlevel: this.contextLevel,
      instanceid: this.instanceId
    };
    const hash = ts_md5__WEBPACK_IMPORTED_MODULE_1__.Md5.hashAsciiStr(JSON.stringify(args));
    _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.navigateToSitePath(`siteplugins/content/${handler.plugin.component}/${handler.handlerSchema.method}/${hash}`, {
      params: {
        title: this.title,
        args,
        initResult: handler.initResult,
        ptrEnabled: handler.handlerSchema.ptrenabled,
        contextLevel: 'block',
        contextInstanceId: this.instanceId
      }
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsOnlyTitleBlockComponent_BaseFactory;
    return function CoreSitePluginsOnlyTitleBlockComponent_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsOnlyTitleBlockComponent_BaseFactory || (ɵCoreSitePluginsOnlyTitleBlockComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetInheritedFactory"](CoreSitePluginsOnlyTitleBlockComponent)))(__ngFactoryType__ || CoreSitePluginsOnlyTitleBlockComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreSitePluginsOnlyTitleBlockComponent,
    selectors: [["core-siteplugins-only-title-block"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵInheritDefinitionFeature"]],
    decls: 5,
    vars: 4,
    consts: [["button", "", 1, "divider", "ion-text-wrap", 3, "click", "detail"]],
    template: function CoreSitePluginsOnlyTitleBlockComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ion-item", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function CoreSitePluginsOnlyTitleBlockComponent_Template_ion_item_click_0_listener() {
          return ctx.gotoBlock();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "ion-label")(2, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("detail", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](4, 2, ctx.title));
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonLabel, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslatePipe],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvb25seS10aXRsZS1ibG9jay9vbmx5LXRpdGxlLWJsb2NrLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLFFBQVEsaUJBQWlCLEVBQUUiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7IGRpc3BsYXk6IGNvbnRlbnRzOyB9Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_siteplugins_components_only-title-block_only-title-block_ts.js.map