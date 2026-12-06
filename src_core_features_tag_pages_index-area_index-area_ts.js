"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_tag_pages_index-area_index-area_ts"],{

/***/ 48683
/*!**************************************************************!*\
  !*** ./src/core/features/tag/pages/index-area/index-area.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreTagIndexAreaPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/tag/services/tag */ 41094);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _services_tag_area_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/tag-area-delegate */ 88452);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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















const _c0 = (a0, a1) => ({
  tagarea: a0,
  tag: a1
});
const _c1 = a0 => ({
  $a: a0
});
const _c2 = a0 => ({
  items: a0
});
/**
 * Page that displays the tag index area.
 */
class CoreTagIndexAreaPage {
  constructor() {
    this.tagId = 0;
    this.tagName = '';
    this.collectionId = 0;
    this.areaId = 0;
    this.fromContextId = 0;
    this.contextId = 0;
    this.recursive = true;
    this.areaNameKey = '';
    this.loaded = false;
    this.items = [];
    this.nextPage = 0;
    this.canLoadMore = false;
    this.loadMoreError = false;
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_3__.ActivatedRoute);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.routeSubscription = _this.route.queryParams.subscribe(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        _this.loaded = false;
        _this.areaComponent = undefined; // Re-calculate area component.
        _this.tagId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('tagId') || _this.tagId;
        _this.tagName = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('tagName') || _this.tagName;
        _this.collectionId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('collectionId') || _this.collectionId;
        _this.areaId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('areaId') || _this.areaId;
        _this.fromContextId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('fromContextId') || _this.fromContextId;
        _this.contextId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('contextId') || _this.contextId;
        _this.recursive = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteBooleanParam('recursive') ?? true;
        _this.areaNameKey = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('areaNameKey') || '';
        // Pass the the following parameters to avoid fetching the first page.
        _this.componentName = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('componentName');
        _this.itemType = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('itemType');
        _this.items = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('items') || [];
        _this.nextPage = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('nextPage') || 0;
        _this.canLoadMore = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteBooleanParam('canLoadMore') || false;
        try {
          if (!_this.componentName || !_this.itemType || !_this.items.length || _this.nextPage === 0) {
            yield _this.fetchData(true);
          }
          if (_this.componentName && _this.itemType) {
            _this.areaComponent = yield _services_tag_area_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreTagAreaDelegate.getComponent(_this.componentName, _this.itemType);
          }
        } catch {
          // Ignore errors, they are handled in fetchData.
        } finally {
          _this.loaded = true;
        }
      }));
    })();
  }
  /**
   * Fetch next page of the tag index area.
   *
   * @param refresh Whether to refresh the data or fetch a new page.
   */
  fetchData() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false) {
      _this2.loadMoreError = false;
      const page = refresh ? 0 : _this2.nextPage;
      try {
        const areas = yield _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_2__.CoreTag.getTagIndexPerArea(_this2.tagId, _this2.tagName, _this2.collectionId, _this2.areaId, _this2.fromContextId, _this2.contextId, _this2.recursive, page);
        const area = areas[0];
        const items = yield _services_tag_area_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreTagAreaDelegate.parseContent(area.component, area.itemtype, area.content);
        if (!items || !items.length) {
          // Tag area not supported.
          throw _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.tag.errorareanotsupported');
        }
        if (page === 0) {
          _this2.items = items;
        } else {
          _this2.items.push(...items);
        }
        _this2.componentName = area.component;
        _this2.itemType = area.itemtype;
        _this2.areaNameKey = _services_tag_area_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreTagAreaDelegate.getDisplayNameKey(area.component, area.itemtype);
        _this2.canLoadMore = !!area.nextpageurl;
        _this2.nextPage = page + 1;
      } catch (error) {
        _this2.loadMoreError = true; // Set to prevent infinite calls with infinite-loading.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__.CoreAlerts.showError(error, {
          default: 'Error loading tag index'
        });
      }
    }).apply(this, arguments);
  }
  /**
   * Load more items.
   *
   * @param infiniteComplete Infinite scroll complete function.
   * @returns Resolved when done.
   */
  loadMore(infiniteComplete) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this3.fetchData();
      } finally {
        infiniteComplete?.();
      }
    })();
  }
  /**
   * Refresh data.
   *
   * @param refresher Refresher.
   */
  refreshData(refresher) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_2__.CoreTag.invalidateTagIndexPerArea(_this4.tagId, _this4.tagName, _this4.collectionId, _this4.areaId, _this4.fromContextId, _this4.contextId, _this4.recursive);
      } finally {
        try {
          yield _this4.fetchData(true);
        } finally {
          refresher?.complete();
        }
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.routeSubscription?.unsubscribe();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreTagIndexAreaPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreTagIndexAreaPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: CoreTagIndexAreaPage,
    selectors: [["page-core-tag-index-area"]],
    decls: 17,
    vars: 26,
    consts: [["slot", "start"], [3, "text"], [1, "limited-width"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [3, "component", "data"], [3, "action", "enabled", "error"]],
    template: function CoreTagIndexAreaPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](9, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "ion-content", 2)(11, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ionRefresh", function CoreTagIndexAreaPage_Template_ion_refresher_ionRefresh_11_listener($event) {
          return ctx.refreshData($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](12, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](15, "core-dynamic-component", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "core-infinite-loading", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("action", function CoreTagIndexAreaPage_Template_core_infinite_loading_action_16_listener($event) {
          return ctx.loadMore($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](9, 14, "core.tag.itemstaggedwith", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction1"](22, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction2"](19, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](8, 12, ctx.areaNameKey), ctx.tagName))), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](13, 17, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("component", ctx.areaComponent)("data", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction1"](24, _c2, ctx.items));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("enabled", ctx.canLoadMore)("error", ctx.loadMoreError);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_8__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonBackButton, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_11__.CoreDynamicComponent, _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_12__.CoreInfiniteLoadingComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_13__.CoreLoadingComponent, _directives_content__WEBPACK_IMPORTED_MODULE_14__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_tag_pages_index-area_index-area_ts.js.map