"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_forum_pages_search_search_ts-src_core_classes_items-management_paginated-items-fa0987"],{

/***/ 96455
/*!*****************************************************!*\
  !*** ./src/addons/mod/forum/pages/search/search.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModForumSearchPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/mod/forum/services/forum */ 16179);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/contentlinks/services/contentlinks-helper */ 10883);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_search_classes_global_search_results_source__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/search/classes/global-search-results-source */ 45155);
/* harmony import */ var _features_search_services_global_search__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/search/services/global-search */ 89014);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _features_search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @features/search/components/search-box/search-box */ 75357);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_search_components_global_search_result_global_search_result__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @features/search/components/global-search-result/global-search-result */ 4193);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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



























const _c0 = a0 => ({
  $a: a0
});
function AddonModForumSearchPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r0.forum.name);
  }
}
function AddonModForumSearchPage_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](2, 1, "addon.block_searchforums.pluginname"));
  }
}
function AddonModForumSearchPage_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "core-alert-card", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](1, "core-format-text", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("text", ctx_r0.searchBanner);
  }
}
function AddonModForumSearchPage_Conditional_12_core_search_global_search_result_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "core-search-global-search-result", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("onClick", function AddonModForumSearchPage_Conditional_12_core_search_global_search_result_1_Template_core_search_global_search_result_onClick_0_listener() {
      const result_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r0.visitResult(result_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const result_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("result", result_r3)("showCourse", false);
  }
}
function AddonModForumSearchPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, AddonModForumSearchPage_Conditional_12_core_search_global_search_result_1_Template, 1, 2, "core-search-global-search-result", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngForOf", ctx_r0.resultsSource.getItems());
  }
}
function AddonModForumSearchPage_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](2, 1, "core.search.empty"));
  }
}
function AddonModForumSearchPage_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p")(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "p")(5, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](3, 2, "core.search.noresults", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpureFunction1"](7, _c0, ctx_r0.resultsSource.getQuery())));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](7, 5, "core.search.noresultshelp"));
  }
}
function AddonModForumSearchPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "core-empty-box", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, AddonModForumSearchPage_Conditional_14_Conditional_1_Template, 3, 3, "p")(2, AddonModForumSearchPage_Conditional_14_Conditional_2_Template, 8, 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("dimmed", !ctx_r0.resultsSource.isLoaded());
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](!ctx_r0.resultsSource.isLoaded() ? 1 : 2);
  }
}
class AddonModForumSearchPage {
  constructor() {
    this.loadMoreError = false;
    this.searchBanner = null;
    this.resultsSource = new _features_search_classes_global_search_results_source__WEBPACK_IMPORTED_MODULE_5__.CoreSearchGlobalSearchResultsSource('', {});
    this.ready = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_2__.CorePromisedValue();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const site = _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getRequiredCurrentSite();
        const searchBanner = site.config?.searchbanner?.trim() ?? '';
        const courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        const forumId = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRouteNumberParam('forumId');
        const filters = {
          courseIds: [courseId]
        };
        if (_static_utils__WEBPACK_IMPORTED_MODULE_11__.CoreUtils.isTrueOrOne(site.config?.searchbannerenable) && searchBanner.length > 0) {
          _this.searchBanner = searchBanner;
        }
        if (forumId) {
          _this.forum = yield _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_1__.AddonModForum.getForumById(courseId, forumId);
          const module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__.CoreCourse.getModule(_this.forum.cmid, courseId);
          filters.searchAreaIds = ['mod_forum-post'];
          if (module.contextid) {
            filters.contextIds = [module.contextid];
          }
          _this.searchAreaId = `AddonModForumSearch-${courseId}-${_this.forum.id}`;
        } else {
          filters.searchAreaIds = ['mod_forum-activity', 'mod_forum-post'];
          _this.searchAreaId = `AddonModForumSearch-${courseId}`;
        }
        _this.resultsSource.setFilters(filters);
        _this.ready.resolve();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.back();
        return;
      }
    })();
  }
  /**
   * Perform a new search.
   *
   * @param query Search query.
   */
  search(query) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (query.trim() === '') {
        _this2.clearSearch();
        return;
      }
      yield _this2.ready;
      _this2.resultsSource.setQuery(query);
      if (_this2.resultsSource.hasEmptyQuery()) {
        return;
      }
      yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_15__.CoreLoadings.showOperationModals('core.searching', true, /*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        yield _this2.resultsSource.reload();
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_features_search_services_global_search__WEBPACK_IMPORTED_MODULE_6__.CoreSearchGlobalSearch.logViewResults(_this2.resultsSource.getQuery(), _this2.resultsSource.getFilters()));
        _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
          type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
          ws: 'core_search_view_results',
          name: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.search.globalsearch'),
          data: {
            query,
            filters: JSON.stringify(_this2.resultsSource.getFilters())
          },
          url: _static_url__WEBPACK_IMPORTED_MODULE_10__.CoreUrl.addParamsToUrl('/search/index.php', {
            q: query
          })
        });
      }));
    })();
  }
  /**
   * Clear search results.
   */
  clearSearch() {
    this.loadMoreError = false;
    this.resultsSource.setQuery('');
    this.resultsSource.reset();
  }
  /**
   * Visit a result's origin.
   *
   * @param result Result to visit.
   */
  visitResult(result) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_3__.CoreContentLinksHelper.handleLink(result.url);
    })();
  }
  /**
   * Load more results.
   *
   * @param complete Notify completion.
   */
  loadMoreResults(complete) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this3.resultsSource?.load();
      } catch {
        _this3.loadMoreError = true;
      } finally {
        complete();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModForumSearchPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModForumSearchPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdefineComponent"]({
    type: AddonModForumSearchPage,
    selectors: [["page-addon-mod-forum-search"]],
    decls: 15,
    vars: 11,
    consts: [["slot", "start"], [3, "text"], [1, "limited-width"], ["type", "danger"], [3, "searchTextChange", "autoFocus", "searchArea"], [3, "action", "enabled", "error"], ["icon", "fas-magnifying-glass", "role", "alert", 3, "dimmed"], [3, "result", "showCourse", "onClick", 4, "ngFor", "ngForOf"], [3, "onClick", "result", "showCourse"]],
    template: function AddonModForumSearchPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](6, AddonModForumSearchPage_Conditional_6_Template, 2, 1, "h1")(7, AddonModForumSearchPage_Conditional_7_Template, 3, 3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](8, "ion-content", 2)(9, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](10, AddonModForumSearchPage_Conditional_10_Template, 2, 1, "core-alert-card", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](11, "core-search-box", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("searchTextChange", function AddonModForumSearchPage_Template_core_search_box_searchTextChange_11_listener($event) {
          return ctx.search($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](12, AddonModForumSearchPage_Conditional_12_Template, 2, 1, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](13, "core-infinite-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("action", function AddonModForumSearchPage_Template_core_infinite_loading_action_13_listener($event) {
          return ctx.loadMoreResults($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](14, AddonModForumSearchPage_Conditional_14_Template, 3, 2, "core-empty-box", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx.forum ? 6 : 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx.searchBanner ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("autoFocus", true)("searchArea", ctx.searchAreaId);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx.resultsSource.isLoaded() ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("enabled", ctx.resultsSource.isLoaded() && !ctx.resultsSource.isCompleted())("error", ctx.loadMoreError);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx.resultsSource.isEmpty() ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_17__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonBackButton, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_23__.CoreAlertCardComponent, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_24__.CoreEmptyBoxComponent, _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_25__.CoreInfiniteLoadingComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_26__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_27__.CoreContentDirective, _features_search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_16__.CoreSearchBoxComponent, _features_search_components_global_search_result_global_search_result__WEBPACK_IMPORTED_MODULE_18__.CoreSearchGlobalSearchResultComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_28__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 58866
/*!*******************************************************************!*\
  !*** ./src/core/classes/items-management/items-manager-source.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreItemsManagerSource: () => (/* binding */ CoreItemsManagerSource)
/* harmony export */ });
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
 * Items collection source data.
 */
class CoreItemsManagerSource {
  constructor() {
    this.items = null;
    this.listeners = [];
    this.dirty = false;
    this.loaded = false;
    this.loadedPromise = new Promise(resolve => this.resolveLoaded = resolve);
  }
  /**
   * Check whether the source is dirty.
   *
   * @returns Whether the source is dirty.
   */
  isDirty() {
    return this.dirty;
  }
  /**
   * Check whether data is loaded.
   *
   * @returns Whether data is loaded.
   */
  isLoaded() {
    return this.loaded;
  }
  /**
   * Return a promise that is resolved when the data is loaded.
   *
   * @returns Promise.
   */
  waitForLoaded() {
    return this.loadedPromise;
  }
  /**
   * Mark the source as initialized.
   */
  setLoaded() {
    this.loaded = true;
    this.resolveLoaded();
  }
  /**
   * Set whether the source as dirty.
   *
   * When a source is dirty, the next load request will reload items from the beginning.
   *
   * @param dirty Whether source should be marked as dirty or not.
   */
  setDirty(dirty) {
    this.dirty = dirty;
  }
  /**
   * Get collection items.
   *
   * @returns Items.
   */
  getItems() {
    return this.items;
  }
  /**
   * Reset collection data.
   */
  reset() {
    this.items = null;
    this.dirty = false;
    this.loaded = false;
    this.listeners.forEach(listener => listener.onReset?.call(listener));
  }
  /**
   * Register a listener.
   *
   * @param listener Listener.
   * @returns Unsubscribe function.
   */
  addListener(listener) {
    this.listeners.push(listener);
    return () => this.removeListener(listener);
  }
  /**
   * Remove a listener.
   *
   * @param listener Listener.
   */
  removeListener(listener) {
    const index = this.listeners.indexOf(listener);
    if (index === -1) {
      return;
    }
    this.listeners.splice(index, 1);
  }
  /**
   * Update the collection items.
   *
   * @param items Items.
   */
  setItems(items) {
    this.items = items;
    this.setLoaded();
    this.notifyItemsUpdated();
  }
  /**
   * Notify that items have been updated.
   */
  notifyItemsUpdated() {
    this.listeners.forEach(listener => listener.onItemsUpdated?.call(listener, this.items));
  }
}

/***/ },

/***/ 35716
/*!*****************************************************************************!*\
  !*** ./src/core/classes/items-management/paginated-items-manager-source.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CorePaginatedItemsManagerSource: () => (/* binding */ CorePaginatedItemsManagerSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./items-manager-source */ 58866);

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
 * Paginated items collection source data.
 */
class CorePaginatedItemsManagerSource extends _items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreItemsManagerSource {
  constructor() {
    super(...arguments);
    this.hasMoreItems = true;
  }
  /**
   * Check whether there are more pages to be loaded.
   *
   * @returns Whether there are more pages to be loaded.
   */
  isCompleted() {
    return !this.hasMoreItems;
  }
  /**
   * Check whether the source is empty or not.
   *
   * @returns Whether the source is empty.
   */
  isEmpty() {
    return !this.isLoaded() || (this.getItems() ?? []).length === 0;
  }
  /**
   * Get the count of pages that have been loaded.
   *
   * @returns Pages loaded.
   */
  getPagesLoaded() {
    if (this.items === null) {
      return 0;
    }
    const pageLength = this.getPageLength();
    if (pageLength === null) {
      return 1;
    }
    return Math.ceil(this.items.length / pageLength);
  }
  /**
   * Reset collection data.
   */
  reset() {
    this.hasMoreItems = true;
    super.reset();
  }
  /**
   * Reload the collection, this resets the data to the first page.
   */
  reload() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.dirty = true;
      yield _this.load();
    })();
  }
  /**
   * Load more items, if any.
   */
  load() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.dirty) {
        const {
          items,
          hasMoreItems
        } = yield _this2.loadPageItems(0);
        _this2.dirty = false;
        _this2.setItems(items, hasMoreItems ?? false);
        return;
      }
      if (!_this2.hasMoreItems) {
        return;
      }
      const {
        items,
        hasMoreItems
      } = yield _this2.loadPageItems(_this2.getPagesLoaded());
      _this2.setItems((_this2.items ?? []).concat(items), hasMoreItems ?? false);
    })();
  }
  /**
   * Get the length of each page in the collection.
   *
   * @returns Page length; null for collections that don't support pagination.
   */
  getPageLength() {
    return null;
  }
  /**
   * Update the collection items.
   *
   * @param items Items.
   * @param hasMoreItems Whether there are more pages to be loaded.
   */
  setItems(items, hasMoreItems = false) {
    this.hasMoreItems = hasMoreItems;
    super.setItems(items);
  }
}

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_forum_pages_search_search_ts-src_core_classes_items-management_paginated-items-fa0987.js.map