"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_tag_pages_search_search_ts"],{

/***/ 33695
/*!******************************************************!*\
  !*** ./src/core/features/tag/pages/search/search.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreTagSearchPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/tag/services/tag */ 41094);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/contentlinks/services/contentlinks-helper */ 10883);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_keyboard__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/keyboard */ 8426);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _mainmenu_components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../mainmenu/components/user-menu-button/user-menu-button */ 19547);
/* harmony import */ var _search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../search/components/search-box/search-box */ 75357);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_combobox_combobox__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../components/combobox/combobox */ 7570);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;






















const _c0 = a0 => ({
  $a: a0
});
function CoreTagSearchPage_Conditional_19_ion_select_option_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-select-option", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const collection_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("value", collection_r3.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", collection_r3.name);
  }
}
function CoreTagSearchPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-col", 6)(1, "core-combobox", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("selectionChange", function CoreTagSearchPage_Conditional_19_Template_core_combobox_selectionChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵresetView"](ctx_r1.searchTags(ctx_r1.query, $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "ion-select-option", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](5, CoreTagSearchPage_Conditional_19_ion_select_option_5_Template, 2, 2, "ion-select-option", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("selection", ctx_r1.collectionId)("disabled", ctx_r1.searching);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("value", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](4, 5, "core.tag.inalltagcoll"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngForOf", ctx_r1.collections);
  }
}
function CoreTagSearchPage_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](0, "core-empty-box", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind2"](1, 1, "core.tag.notagsfound", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpureFunction1"](4, _c0, ctx_r1.query)));
  }
}
function CoreTagSearchPage_Conditional_22_ion_badge_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-badge", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function CoreTagSearchPage_Conditional_22_ion_badge_1_Template_ion_badge_click_0_listener() {
      const tag_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵresetView"](ctx_r1.openTag(tag_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const tag_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵclassMap"]("size" + tag_r5.size);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](tag_r5.name);
  }
}
function CoreTagSearchPage_Conditional_22_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind2"](2, 1, "core.tag.showingfirsttags", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpureFunction1"](4, _c0, ctx_r1.cloud.tags.length)), " ");
  }
}
function CoreTagSearchPage_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CoreTagSearchPage_Conditional_22_ion_badge_1_Template, 3, 3, "ion-badge", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](2, CoreTagSearchPage_Conditional_22_Conditional_2_Template, 3, 6, "p", 15);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngForOf", ctx_r1.cloud.tags);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx_r1.cloud.tags.length < ctx_r1.cloud.totalcount ? 2 : -1);
  }
}
/**
 * Page that displays most used tags and allows searching.
 */
class CoreTagSearchPage {
  constructor() {
    this.query = '';
    this.collections = [];
    this.loaded = false;
    this.searching = false;
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_7__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _services_analytics__WEBPACK_IMPORTED_MODULE_8__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_8__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'core_tag_get_tag_cloud',
        name: _singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('core.tag.searchtags'),
        data: {
          category: 'tag'
        },
        url: '/tag/search.php'
      });
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.collectionId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('collectionId') || 0;
    this.query = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('query') || '';
    _services_sites__WEBPACK_IMPORTED_MODULE_10__.CoreSites.loginNavigationFinished();
    this.fetchData().finally(() => {
      this.loaded = true;
    });
  }
  fetchData() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield Promise.all([_this.fetchCollections(), _this.fetchTags()]);
        if (!_this.query) {
          _this.logView();
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.showError(error, {
          default: 'Error loading tags.'
        });
      }
    })();
  }
  /**
   * Fetch tag collections.
   *
   * @returns Resolved when done.
   */
  fetchCollections() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const collections = yield _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_3__.CoreTag.getTagCollections();
      collections.forEach(collection => {
        if (!collection.name && collection.isdefault) {
          collection.name = _singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('core.tag.defautltagcoll');
        }
      });
      _this2.collections = collections;
    })();
  }
  /**
   * Fetch tags.
   *
   * @returns Resolved when done.
   */
  fetchTags() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.cloud = yield _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_3__.CoreTag.getTagCloud(_this3.collectionId, undefined, undefined, _this3.query);
      _this3.logSearch?.();
    })();
  }
  /**
   * Go to tag index page.
   *
   * @param tag Tag to open.
   */
  openTag(tag) {
    const url = _static_url__WEBPACK_IMPORTED_MODULE_2__.CoreUrl.decodeURI(tag.viewurl);
    _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_5__.CoreContentLinksHelper.handleLink(url);
  }
  /**
   * Refresh data.
   *
   * @param refresher Refresher event.
   */
  refreshData(refresher) {
    _static_promise_utils__WEBPACK_IMPORTED_MODULE_1__.CorePromiseUtils.allPromises([_features_tag_services_tag__WEBPACK_IMPORTED_MODULE_3__.CoreTag.invalidateTagCollections(), _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_3__.CoreTag.invalidateTagCloud(this.collectionId, undefined, undefined, this.query)]).finally(() => this.fetchData().finally(() => {
      refresher?.complete();
    }));
  }
  /**
   * Search tags.
   *
   * @param query Search query.
   * @param collectionId Collection ID to use.
   * @returns Resolved when done.
   */
  searchTags(query, collectionId) {
    this.searching = true;
    this.query = query;
    if (collectionId !== undefined) {
      this.collectionId = collectionId;
    }
    this.logSearch = _static_time__WEBPACK_IMPORTED_MODULE_7__.CoreTime.once(() => this.performLogSearch());
    _static_keyboard__WEBPACK_IMPORTED_MODULE_9__.CoreKeyboard.close();
    return this.fetchTags().catch(error => {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.showError(error, {
        default: 'Error loading tags.'
      });
    }).finally(() => {
      this.searching = false;
    });
  }
  /**
   * Log search.
   */
  performLogSearch() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.query) {
        return;
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_8__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_8__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'core_tag_get_tag_cloud',
        name: _singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('core.tag.searchtags'),
        data: {
          category: 'tag'
        },
        url: `/tag/search.php&query=${_this4.query}&tc=${_this4.collectionId}&go=${_singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('core.search')}`
      });
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreTagSearchPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreTagSearchPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineComponent"]({
    type: CoreTagSearchPage,
    selectors: [["page-core-tag-search"]],
    decls: 23,
    vars: 19,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [1, "ion-no-padding", "ion-wrap"], ["size", "12", "size-sm", "6", 1, "ion-no-padding"], ["autocorrect", "off", "searchArea", "CoreTag", 3, "searchTextChange", "searchText", "disabled", "spellcheck", "autoFocus"], [3, "hideUntil"], ["icon", "fas-tags", "role", "alert", 3, "message"], [3, "selectionChange", "selection", "disabled"], [1, "ion-text-wrap", 3, "value"], ["class", "ion-text-wrap", 3, "value", 4, "ngFor", "ngForOf"], [1, "ion-text-center", "core-tag-cloud"], ["class", "ion-text-wrap", 3, "click", 4, "ngFor", "ngForOf"], [1, "ion-text-center"], [1, "ion-text-wrap", 3, "click"]],
    template: function CoreTagSearchPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](9, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](10, "core-user-menu-button");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](11, "ion-content")(12, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("ionRefresh", function CoreTagSearchPage_Template_ion_refresher_ionRefresh_12_listener($event) {
          return ctx.refreshData($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](13, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](15, "ion-grid")(16, "ion-row", 5)(17, "ion-col", 6)(18, "core-search-box", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("searchTextChange", function CoreTagSearchPage_Template_core_search_box_searchTextChange_18_listener($event) {
          return ctx.searchTags($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](19, CoreTagSearchPage_Conditional_19_Template, 6, 7, "ion-col", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](20, "core-loading", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](21, CoreTagSearchPage_Conditional_21_Template, 2, 6, "core-empty-box", 9)(22, CoreTagSearchPage_Conditional_22_Template, 3, 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](4, 13, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](8, 15, "core.tag.searchtags"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](14, 17, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵattribute"]("col-sm-6", ctx.collections && ctx.collections.length > 1 ? "" : null);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("searchText", ctx.query)("disabled", ctx.searching)("spellcheck", false)("autoFocus", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx.collections && ctx.collections.length > 1 ? 19 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("hideUntil", ctx.loaded && !ctx.searching);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](!ctx.cloud || !ctx.cloud.tags || !ctx.cloud.tags.length ? 21 : 22);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_17__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonGrid, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonBackButton, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_19__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_20__.CoreLoadingComponent, _components_combobox_combobox__WEBPACK_IMPORTED_MODULE_21__.CoreComboboxComponent, _directives_content__WEBPACK_IMPORTED_MODULE_22__.CoreContentDirective, _mainmenu_components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_13__.CoreMainMenuUserButtonComponent, _search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_14__.CoreSearchBoxComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   core-search-box[_ngcontent-%COMP%]   ion-card[_ngcontent-%COMP%] {\n  width: 100% !important;\n  margin: 0 !important;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%] {\n  margin: 8px;\n  cursor: pointer;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size20[_ngcontent-%COMP%] {\n  font-size: 3.4rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size19[_ngcontent-%COMP%] {\n  font-size: 3.3rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size18[_ngcontent-%COMP%] {\n  font-size: 3.2rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size17[_ngcontent-%COMP%] {\n  font-size: 3.1rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size16[_ngcontent-%COMP%] {\n  font-size: 3rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size15[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size14[_ngcontent-%COMP%] {\n  font-size: 2.8rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size13[_ngcontent-%COMP%] {\n  font-size: 2.7rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size12[_ngcontent-%COMP%] {\n  font-size: 2.6rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size11[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size10[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size9[_ngcontent-%COMP%] {\n  font-size: 2.3rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size8[_ngcontent-%COMP%] {\n  font-size: 2.2rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size7[_ngcontent-%COMP%] {\n  font-size: 2.1rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size6[_ngcontent-%COMP%] {\n  font-size: 2rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size5[_ngcontent-%COMP%] {\n  font-size: 1.9rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size4[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size3[_ngcontent-%COMP%] {\n  font-size: 1.7rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size2[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size1[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n[_nghost-%COMP%]   .core-tag-cloud[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%]   .size0[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3RhZy9wYWdlcy9zZWFyY2gvc2VhcmNoLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0k7RUFDSSxzQkFBQTtFQUNBLG9CQUFBO0FBQVI7QUFHSTtFQUNJLFdBQUE7RUFDQSxlQUFBO0FBRFI7QUFHUTtFQUNJLGlCQUFBO0FBRFo7QUFJUTtFQUNJLGlCQUFBO0FBRlo7QUFLUTtFQUNJLGlCQUFBO0FBSFo7QUFNUTtFQUNJLGlCQUFBO0FBSlo7QUFPUTtFQUNJLGVBQUE7QUFMWjtBQVFRO0VBQ0ksaUJBQUE7QUFOWjtBQVNRO0VBQ0ksaUJBQUE7QUFQWjtBQVVRO0VBQ0ksaUJBQUE7QUFSWjtBQVdRO0VBQ0ksaUJBQUE7QUFUWjtBQVlRO0VBQ0ksaUJBQUE7QUFWWjtBQWFRO0VBQ0ksaUJBQUE7QUFYWjtBQWNRO0VBQ0ksaUJBQUE7QUFaWjtBQWVRO0VBQ0ksaUJBQUE7QUFiWjtBQWdCUTtFQUNJLGlCQUFBO0FBZFo7QUFpQlE7RUFDSSxlQUFBO0FBZlo7QUFrQlE7RUFDSSxpQkFBQTtBQWhCWjtBQW1CUTtFQUNJLGlCQUFBO0FBakJaO0FBb0JRO0VBQ0ksaUJBQUE7QUFsQlo7QUFxQlE7RUFDSSxpQkFBQTtBQW5CWjtBQXNCUTtFQUNJLGlCQUFBO0FBcEJaO0FBdUJRO0VBQ0ksaUJBQUE7QUFyQloiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgY29yZS1zZWFyY2gtYm94IGlvbi1jYXJkIHtcbiAgICAgICAgd2lkdGg6IDEwMCUgIWltcG9ydGFudDtcbiAgICAgICAgbWFyZ2luOiAwICFpbXBvcnRhbnQ7XG4gICAgfVxuXG4gICAgLmNvcmUtdGFnLWNsb3VkIGlvbi1iYWRnZSB7XG4gICAgICAgIG1hcmdpbjogOHB4O1xuICAgICAgICBjdXJzb3I6IHBvaW50ZXI7XG5cbiAgICAgICAgLnNpemUyMCB7XG4gICAgICAgICAgICBmb250LXNpemU6IDMuNHJlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaXplMTkge1xuICAgICAgICAgICAgZm9udC1zaXplOiAzLjNyZW07XG4gICAgICAgIH1cblxuICAgICAgICAuc2l6ZTE4IHtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMy4ycmVtO1xuICAgICAgICB9XG5cbiAgICAgICAgLnNpemUxNyB7XG4gICAgICAgICAgICBmb250LXNpemU6IDMuMXJlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaXplMTYge1xuICAgICAgICAgICAgZm9udC1zaXplOiAzcmVtO1xuICAgICAgICB9XG5cbiAgICAgICAgLnNpemUxNSB7XG4gICAgICAgICAgICBmb250LXNpemU6IDIuOXJlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaXplMTQge1xuICAgICAgICAgICAgZm9udC1zaXplOiAyLjhyZW07XG4gICAgICAgIH1cblxuICAgICAgICAuc2l6ZTEzIHtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMi43cmVtO1xuICAgICAgICB9XG5cbiAgICAgICAgLnNpemUxMiB7XG4gICAgICAgICAgICBmb250LXNpemU6IDIuNnJlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaXplMTEge1xuICAgICAgICAgICAgZm9udC1zaXplOiAyLjVyZW07XG4gICAgICAgIH1cblxuICAgICAgICAuc2l6ZTEwIHtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMi40cmVtO1xuICAgICAgICB9XG5cbiAgICAgICAgLnNpemU5IHtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMi4zcmVtO1xuICAgICAgICB9XG5cbiAgICAgICAgLnNpemU4IHtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMi4ycmVtO1xuICAgICAgICB9XG5cbiAgICAgICAgLnNpemU3IHtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMi4xcmVtO1xuICAgICAgICB9XG5cbiAgICAgICAgLnNpemU2IHtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMnJlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaXplNSB7XG4gICAgICAgICAgICBmb250LXNpemU6IDEuOXJlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaXplNCB7XG4gICAgICAgICAgICBmb250LXNpemU6IDEuOHJlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaXplMyB7XG4gICAgICAgICAgICBmb250LXNpemU6IDEuN3JlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaXplMiB7XG4gICAgICAgICAgICBmb250LXNpemU6IDEuNnJlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaXplMSB7XG4gICAgICAgICAgICBmb250LXNpemU6IDEuNXJlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaXplMCB7XG4gICAgICAgICAgICBmb250LXNpemU6IDEuNHJlbTtcbiAgICAgICAgfVxuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_tag_pages_search_search_ts.js.map