"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_tag_pages_index_index_ts"],{

/***/ 29813
/*!****************************************************!*\
  !*** ./src/core/features/tag/pages/index/index.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreTagIndexPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/tag/services/tag */ 41094);
/* harmony import */ var _features_tag_services_tag_area_delegate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/tag/services/tag-area-delegate */ 88452);
/* harmony import */ var _services_screen__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/screen */ 93417);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../components/split-view/split-view */ 29492);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;



















const _c0 = a0 => ({
  count: a0
});
const _c1 = a0 => ({
  $a: a0
});
function CoreTagIndexPage_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-item", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "ion-icon", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "ion-label", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 1, "core.tag.warningareasnotsupported"));
  }
}
function CoreTagIndexPage_Conditional_15_ion_item_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-badge", 12)(1, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const area_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](area_r2.badge);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](5, 2, "core.tag.tagareabadgedescription", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](5, _c0, area_r2.badge)));
  }
}
function CoreTagIndexPage_Conditional_15_ion_item_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function CoreTagIndexPage_Conditional_15_ion_item_2_Template_ion_item_click_0_listener() {
      const area_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r2.openArea(area_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "ion-label")(3, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](6, CoreTagIndexPage_Conditional_15_ion_item_2_Conditional_6_Template, 6, 7, "ion-badge", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const area_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](1, 5, area_r2.nameKey))("aria-current", area_r2.id === ctx_r2.selectedAreaId ? "page" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](5, 7, area_r2.nameKey));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](area_r2.badge ? 6 : -1);
  }
}
function CoreTagIndexPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](1, CoreTagIndexPage_Conditional_15_Conditional_1_Template, 5, 3, "ion-item", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](2, CoreTagIndexPage_Conditional_15_ion_item_2_Template, 7, 9, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx_r2.hasUnsupportedAreas ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r2.areas);
  }
}
function CoreTagIndexPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](0, "core-empty-box", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](1, 1, "core.tag.noresultsfor", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](4, _c1, ctx_r2.tagName)));
  }
}
/**
 * Page that displays the tag index.
 */
class CoreTagIndexPage {
  constructor() {
    var _this = this;
    this.tagId = 0;
    this.tagName = '';
    this.collectionId = 0;
    this.areaId = 0;
    this.fromContextId = 0;
    this.contextId = 0;
    this.recursive = true;
    this.loaded = false;
    this.hasUnsupportedAreas = false;
    this.areas = [];
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_5__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const params = {
        tc: _this.collectionId || undefined,
        tag: _this.tagName || undefined,
        ta: _this.areaId || undefined,
        from: _this.fromContextId || undefined,
        ctx: _this.contextId || undefined
      };
      _services_analytics__WEBPACK_IMPORTED_MODULE_6__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_6__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'core_tag_get_tagindex_per_area',
        name: _this.tagName || _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.tag.tag'),
        data: {
          id: _this.tagId || undefined,
          ...params,
          category: 'tag'
        },
        url: _static_url__WEBPACK_IMPORTED_MODULE_8__.CoreUrl.addParamsToUrl('/tag/index.php', params)
      });
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.tagId = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteNumberParam('tagId') || _this2.tagId;
      _this2.tagName = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteParam('tagName') || _this2.tagName;
      _this2.collectionId = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteNumberParam('collectionId') || _this2.collectionId;
      _this2.areaId = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteNumberParam('areaId') || _this2.areaId;
      _this2.fromContextId = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteNumberParam('fromContextId') || _this2.fromContextId;
      _this2.contextId = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteNumberParam('contextId') || _this2.contextId;
      _this2.recursive = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteBooleanParam('recursive') ?? true;
      try {
        yield _this2.fetchData();
        if (_services_screen__WEBPACK_IMPORTED_MODULE_3__.CoreScreen.isTablet && _this2.areas && _this2.areas.length > 0) {
          const area = _this2.areas.find(area => area.id == _this2.areaId);
          _this2.openArea(area || _this2.areas[0]);
        }
      } finally {
        _this2.loaded = true;
      }
    })();
  }
  /**
   * Fetch first page of tag index per area.
   *
   * @returns Resolved when done.
   */
  fetchData() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const areas = yield _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_1__.CoreTag.getTagIndexPerArea(_this3.tagId, _this3.tagName, _this3.collectionId, _this3.areaId, _this3.fromContextId, _this3.contextId, _this3.recursive, 0);
        _this3.areas = [];
        _this3.hasUnsupportedAreas = false;
        const areasDisplay = [];
        yield Promise.all(areas.map(/*#__PURE__*/function () {
          var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (area) {
            const items = yield _features_tag_services_tag_area_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreTagAreaDelegate.parseContent(area.component, area.itemtype, area.content);
            if (!items || !items.length) {
              // Tag area not supported, skip.
              _this3.hasUnsupportedAreas = true;
              return;
            }
            areasDisplay.push({
              id: area.ta,
              componentName: area.component,
              itemType: area.itemtype,
              nameKey: _features_tag_services_tag_area_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreTagAreaDelegate.getDisplayNameKey(area.component, area.itemtype),
              items,
              canLoadMore: !!area.nextpageurl,
              badge: items && items.length ? items.length + (area.nextpageurl ? '+' : '') : ''
            });
          });
          return function (_x) {
            return _ref2.apply(this, arguments);
          };
        }()));
        _this3.areas = areasDisplay;
        _this3.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__.CoreAlerts.showError(error, {
          default: 'Error loading tag index'
        });
      }
    })();
  }
  /**
   * Refresh data.
   *
   * @param refresher Refresher.
   */
  refreshData(refresher) {
    _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_1__.CoreTag.invalidateTagIndexPerArea(this.tagId, this.tagName, this.collectionId, this.areaId, this.fromContextId, this.contextId, this.recursive).finally(() => {
      this.fetchData().finally(() => {
        refresher?.complete();
      });
    });
  }
  /**
   * Navigate to an index area.
   *
   * @param area Area.
   */
  openArea(area) {
    if (area.id === this.selectedAreaId) {
      // Already opened.
      return;
    }
    if (_services_screen__WEBPACK_IMPORTED_MODULE_3__.CoreScreen.isTablet) {
      this.selectedAreaId = area.id;
    }
    const params = {
      tagId: this.tagId,
      tagName: this.tagName,
      collectionId: this.collectionId,
      areaId: area.id,
      fromContextId: this.fromContextId,
      contextId: this.contextId,
      recursive: this.recursive,
      areaNameKey: area.nameKey,
      componentName: area.componentName,
      itemType: area.itemType,
      items: area.items.slice(),
      canLoadMore: area.canLoadMore,
      nextPage: 1
    };
    const path = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRelativePathToParent('/tag/index/') + 'index-area';
    _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.navigate(path, {
      params
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreTagIndexPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreTagIndexPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineComponent"]({
    type: CoreTagIndexPage,
    selectors: [["page-core-tag-index"]],
    decls: 17,
    vars: 14,
    consts: [["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], ["icon", "fas-tag", 3, "message"], [1, "core-warning-item"], ["class", "ion-text-wrap", "button", "", 3, "detail", "click", 4, "ngFor", "ngForOf"], ["slot", "start", "name", "fas-triangle-exclamation", "color", "warning", "aria-hidden", "true"], [1, "ion-text-wrap"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], [1, "item-heading"], ["slot", "end"], ["aria-hidden", "true"], [1, "sr-only"]],
    template: function CoreTagIndexPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "ion-content")(10, "core-split-view")(11, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("ionRefresh", function CoreTagIndexPage_Template_ion_refresher_ionRefresh_11_listener($event) {
          return ctx.refreshData($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](12, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](14, "core-loading", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](15, CoreTagIndexPage_Conditional_15_Template, 3, 2, "ion-list")(16, CoreTagIndexPage_Conditional_16_Template, 2, 6, "core-empty-box", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 8, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate2"]("", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](8, 10, "core.tag.tag"), ": ", ctx.tagName);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](13, 12, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx.hasUnsupportedAreas || ctx.areas.length ? 15 : 16);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonBackButton, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_15__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_16__.CoreLoadingComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_17__.CoreSplitViewComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_18__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_19__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_tag_pages_index_index_ts.js.map