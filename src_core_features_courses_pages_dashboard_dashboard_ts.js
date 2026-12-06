"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_courses_pages_dashboard_dashboard_ts"],{

/***/ 75959
/*!****************************************************************!*\
  !*** ./src/core/features/courses/pages/dashboard/dashboard.ts ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreCoursesDashboardPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _services_courses__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/courses */ 66110);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_courses_services_dashboard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/courses/services/dashboard */ 50572);
/* harmony import */ var _features_block_components_block_block__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/block/components/block/block */ 44666);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/block/services/block-delegate */ 87126);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _block_components_side_blocks_button_side_blocks_button__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../block/components/side-blocks-button/side-blocks-button */ 42922);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_block_constants__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @features/block/constants */ 43281);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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


























const _forTrack0 = ($index, $item) => $item.instanceid;
function CoreCoursesDashboardPage_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("click", function CoreCoursesDashboardPage_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openSearch());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](2, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](1, 1, "core.courses.searchcourses"));
  }
}
function CoreCoursesDashboardPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("click", function CoreCoursesDashboardPage_Conditional_17_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openSearch());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](1, "ion-icon", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](5, "ion-icon", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](4, 1, "core.courses.searchcourses"));
  }
}
function CoreCoursesDashboardPage_Conditional_18_For_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](0, "core-block", 21);
  }
  if (rf & 2) {
    const block_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("block", block_r4)("instanceId", ctx_r1.userId);
  }
}
function CoreCoursesDashboardPage_Conditional_18_For_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](0, CoreCoursesDashboardPage_Conditional_18_For_7_Conditional_0_Template, 1, 2, "core-block", 21);
  }
  if (rf & 2) {
    const block_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](block_r4.visible ? 0 : -1);
  }
}
function CoreCoursesDashboardPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "div", 19)(1, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](2, "\u0623\u0647\u0645 \u0645\u0627 \u062A\u062D\u062A\u0627\u062C\u0647 \u0627\u0644\u064A\u0648\u0645");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](4, "\u064A\u062A\u0645 \u0627\u0644\u062A\u062D\u062F\u064A\u062B \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](5, "ion-list", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeaterCreate"](6, CoreCoursesDashboardPage_Conditional_18_For_7_Template, 1, 1, null, null, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeater"](ctx_r1.blocks());
  }
}
function CoreCoursesDashboardPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](0, "core-block-side-blocks-button", 12);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("instanceId", ctx_r1.userId);
  }
}
function CoreCoursesDashboardPage_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](1, "core-empty-box", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](2, 1, "core.course.nocontentavailable"));
  }
}
/**
 * Page that displays the dashboard page.
 */
class CoreCoursesDashboardPage {
  constructor() {
    this.blocksComponents = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChildren)(_features_block_components_block_block__WEBPACK_IMPORTED_MODULE_7__.CoreBlockComponent, ...(ngDevMode ? [{
      debugName: "blocksComponents"
    }] : []));
    this.hasMainBlocks = false;
    this.hasSideBlocks = false;
    this.searchEnabled = false;
    this.downloadCourseEnabled = false;
    this.downloadCoursesEnabled = false;
    this.blocks = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)([], ...(ngDevMode ? [{
      debugName: "blocks"
    }] : []));
    this.loaded = false;
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_18__.ActivatedRoute);
    // Refresh the enabled flags if site is updated.
    this.updateSiteObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.SITE_UPDATED, () => {
      this.searchEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.isSearchCoursesDisabledInSite();
      this.downloadCourseEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.isDownloadCourseDisabledInSite();
      this.downloadCoursesEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.isDownloadCoursesDisabledInSite();
    }, _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId());
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_10__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.logView('dashboard'));
      _services_analytics__WEBPACK_IMPORTED_MODULE_11__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_11__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'core_my_view_page',
        name: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.courses.mymoodle'),
        data: {
          category: 'course',
          page: 'dashboard'
        },
        url: '/my/'
      });
    }));
    // Re-evaluate if blocks are supported if the list of handlers changed (e.g. site plugins added).
    this.blockSubscription = _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreBlockDelegate.blocksUpdateObservable.subscribe(() => {
      if (!this.allBlocks) {
        return;
      }
      this.hasMainBlocks = _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreBlockDelegate.hasSupportedBlock(this.allBlocks.mainBlocks);
      this.hasSideBlocks = _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreBlockDelegate.hasSupportedBlock(this.allBlocks.sideBlocks);
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.searchEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.isSearchCoursesDisabledInSite();
    this.downloadCourseEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.isDownloadCourseDisabledInSite();
    this.downloadCoursesEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.isDownloadCoursesDisabledInSite();
    this.loadContent();
  }
  /**
   * Convenience function to fetch the dashboard data.
   *
   * @returns Promise resolved when done.
   */
  loadContent() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const available = yield _features_courses_services_dashboard__WEBPACK_IMPORTED_MODULE_6__.CoreCoursesDashboard.isWSAvailable();
      const disabled = yield _features_courses_services_dashboard__WEBPACK_IMPORTED_MODULE_6__.CoreCoursesDashboard.isDisabled();
      if (available && !disabled) {
        _this.userId = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteUserId();
        try {
          _this.allBlocks = yield _features_courses_services_dashboard__WEBPACK_IMPORTED_MODULE_6__.CoreCoursesDashboard.getDashboardBlocks();
          _this.blocks.set(_this.allBlocks.mainBlocks);
          _this.hasMainBlocks = _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreBlockDelegate.hasSupportedBlock(_this.allBlocks.mainBlocks);
          _this.hasSideBlocks = _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreBlockDelegate.hasSupportedBlock(_this.allBlocks.sideBlocks);
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.showError(error);
          // Cannot get the blocks, just show dashboard if needed.
          _this.loadFallbackBlocks();
        }
      } else if (!available) {
        // Not available, but not disabled either. Use fallback.
        _this.loadFallbackBlocks();
      } else {
        // Disabled.
        _this.blocks.set([]);
      }
      _this.loaded = true;
      _this.logView();
    })();
  }
  /**
   * Load fallback blocks to shown before 3.6 when dashboard blocks are not supported.
   */
  loadFallbackBlocks() {
    this.blocks.set(_features_block_constants__WEBPACK_IMPORTED_MODULE_17__.CORE_BLOCKS_DASHBOARD_FALLBACK_BLOCKS.map(blockName => ({
      name: blockName,
      visible: true
    })));
    this.hasMainBlocks = _features_block_constants__WEBPACK_IMPORTED_MODULE_17__.CORE_BLOCKS_DASHBOARD_FALLBACK_BLOCKS.some(blockName => _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreBlockDelegate.isBlockSupported(blockName));
  }
  /**
   * Refresh the dashboard data.
   *
   * @param refresher Refresher.
   */
  refreshDashboard(refresher) {
    var _this2 = this;
    const promises = [];
    promises.push(_features_courses_services_dashboard__WEBPACK_IMPORTED_MODULE_6__.CoreCoursesDashboard.invalidateDashboardBlocks());
    // Invalidate the blocks.
    this.blocksComponents()?.forEach(blockComponent => {
      promises.push(blockComponent.invalidate());
    });
    _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.allPromisesIgnoringErrors(promises).finally(() => {
      this.loadContent().finally(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.allPromisesIgnoringErrors(_this2.blocksComponents()?.map(blockComponent => blockComponent.reload()));
        refresher?.complete();
      }));
    });
  }
  /**
   * Go to search courses.
   */
  openSearch() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.navigateToSitePath('/courses/list', {
        params: {
          mode: 'search'
        }
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.updateSiteObserver.off();
    this.blockSubscription.unsubscribe();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCoursesDashboardPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCoursesDashboardPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵdefineComponent"]({
    type: CoreCoursesDashboardPage,
    selectors: [["page-core-courses-dashboard"]],
    viewQuery: function CoreCoursesDashboardPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵviewQuerySignal"](ctx.blocksComponents, _features_block_components_block_block__WEBPACK_IMPORTED_MODULE_7__.CoreBlockComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵqueryAdvance"]();
      }
    },
    decls: 21,
    vars: 11,
    consts: [["slot", "end", "prepend", ""], ["fill", "clear", 3, "ariaLabel"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["placeholderType", "column", "placeholderHeight", "96px", 3, "hideUntil"], ["aria-labelledby", "menoufia-dashboard-title", 1, "menoufia-dashboard-hero"], [1, "menoufia-dashboard-hero__copy"], [1, "menoufia-dashboard-hero__eyebrow"], ["id", "menoufia-dashboard-title"], ["aria-hidden", "true", 1, "menoufia-dashboard-hero__mark"], ["name", "school-outline"], ["type", "button", 1, "menoufia-dashboard-search"], ["slot", "fixed", "contextLevel", "user", 3, "instanceId"], [1, "menoufia-dashboard-empty"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-magnifying-glass", "slot", "icon-only", "aria-hidden", "true"], ["type", "button", 1, "menoufia-dashboard-search", 3, "click"], ["name", "search-outline", "aria-hidden", "true"], ["name", "arrow-back-outline", "aria-hidden", "true"], [1, "menoufia-dashboard-section-heading"], [1, "list-item-limited-width", "menoufia-dashboard-blocks"], ["contextLevel", "user", 3, "block", "instanceId"], ["icon", "fas-cubes", 3, "message"]],
    template: function CoreCoursesDashboardPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](1, CoreCoursesDashboardPage_Conditional_1_Template, 3, 3, "ion-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](2, "ion-content")(3, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("ionRefresh", function CoreCoursesDashboardPage_Template_ion_refresher_ionRefresh_3_listener($event) {
          return ctx.refreshDashboard($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](4, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](6, "core-loading", 4)(7, "section", 5)(8, "div", 6)(9, "span", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](10, "\u0645\u0646\u0635\u0629 \u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0645\u0646\u0648\u0641\u064A\u0629");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](11, "h2", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](12, "\u062E\u0644\u064A\u0643 \u0639\u0627\u0631\u0641 \u064A\u0648\u0645\u0643 \u0627\u0644\u062F\u0631\u0627\u0633\u064A");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](13, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](14, "\u0627\u0644\u0645\u0648\u0627\u062F \u0648\u0627\u0644\u0645\u0647\u0627\u0645 \u0648\u0627\u0644\u062A\u062D\u062F\u064A\u062B\u0627\u062A \u0627\u0644\u0645\u0647\u0645\u0629 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F.");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](15, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](16, "ion-icon", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](17, CoreCoursesDashboardPage_Conditional_17_Template, 6, 3, "button", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](18, CoreCoursesDashboardPage_Conditional_18_Template, 8, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](19, CoreCoursesDashboardPage_Conditional_19_Template, 1, 1, "core-block-side-blocks-button", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](20, CoreCoursesDashboardPage_Conditional_20_Template, 3, 3, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.searchEnabled ? 1 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](5, 9, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](11);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.searchEnabled ? 17 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.hasMainBlocks ? 18 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.hasSideBlocks ? 19 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](!ctx.hasMainBlocks ? 20 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_16__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonRefresherContent, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_21__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_22__.CoreLoadingComponent, _components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_23__.CoreNavBarButtonsComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_24__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_25__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_26__.CoreUpdateNonReactiveAttributesDirective, _features_block_components_block_block__WEBPACK_IMPORTED_MODULE_7__.CoreBlockComponent, _block_components_side_blocks_button_side_blocks_button__WEBPACK_IMPORTED_MODULE_15__.CoreBlockSideBlocksButtonComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_27__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  --menoufia-ink: #18312f;\n  --menoufia-muted: #6c7b79;\n  --menoufia-emerald: #087f6a;\n  --menoufia-surface: #ffffff;\n  --menoufia-canvas: #f7faf9;\n  display: block;\n  background: var(--menoufia-canvas);\n}\n\nion-content[_ngcontent-%COMP%] {\n  --background: var(--menoufia-canvas);\n}\n\n.menoufia-dashboard-hero[_ngcontent-%COMP%], \n.menoufia-dashboard-search[_ngcontent-%COMP%], \n.menoufia-dashboard-section-heading[_ngcontent-%COMP%], \n.menoufia-dashboard-blocks[_ngcontent-%COMP%], \n.menoufia-dashboard-empty[_ngcontent-%COMP%] {\n  width: min(100% - 32px, 720px);\n  margin-inline: auto;\n}\n\n.menoufia-dashboard-hero[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row-reverse;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-top: 18px;\n  padding: 22px;\n  border-radius: 24px;\n  color: #ffffff;\n  background: linear-gradient(135deg, #087f6a 0%, #126554 100%);\n  box-shadow: 0 10px 24px rgba(8, 127, 106, 0.18);\n  direction: rtl;\n  text-align: right;\n}\n\n.menoufia-dashboard-hero__copy[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n\n.menoufia-dashboard-hero__eyebrow[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 8px;\n  color: #bfe1d9;\n  font-size: 12px;\n  font-weight: 700;\n}\n\n.menoufia-dashboard-hero[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #ffffff;\n  font-size: 25px;\n  font-weight: 800;\n  line-height: 1.25;\n}\n\n.menoufia-dashboard-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 8px 0 0;\n  color: #d5eee8;\n  font-size: 14px;\n  line-height: 1.5;\n}\n\n.menoufia-dashboard-hero__mark[_ngcontent-%COMP%] {\n  display: grid;\n  flex: 0 0 52px;\n  width: 52px;\n  height: 52px;\n  place-items: center;\n  border-radius: 17px;\n  color: #f4dca5;\n  background: rgba(255, 255, 255, 0.12);\n  font-size: 26px;\n}\n\n.menoufia-dashboard-search[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row-reverse;\n  align-items: center;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 15px 16px;\n  border: 1px solid #e5ecea;\n  border-radius: 17px;\n  color: var(--menoufia-muted);\n  background: var(--menoufia-surface);\n  font: inherit;\n  text-align: right;\n  cursor: pointer;\n}\n\n.menoufia-dashboard-search[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%]:first-child {\n  color: var(--menoufia-emerald);\n  font-size: 20px;\n}\n\n.menoufia-dashboard-search[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 14px;\n}\n\n.menoufia-dashboard-search[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%]:last-child {\n  color: #9aa7a4;\n  font-size: 16px;\n}\n\n.menoufia-dashboard-section-heading[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row-reverse;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  margin-top: 26px;\n  direction: rtl;\n  text-align: right;\n}\n\n.menoufia-dashboard-section-heading[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--menoufia-ink);\n  font-size: 18px;\n  font-weight: 800;\n}\n\n.menoufia-dashboard-section-heading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #9aa7a4;\n  font-size: 11px;\n}\n\n.menoufia-dashboard-blocks[_ngcontent-%COMP%] {\n  padding: 0;\n  background: transparent;\n}\n\n.menoufia-dashboard-blocks[_ngcontent-%COMP%]    > core-block[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 10px;\n  overflow: hidden;\n  border: 1px solid #e5ecea;\n  border-radius: 19px;\n  background: var(--menoufia-surface);\n  box-shadow: 0 3px 12px rgba(24, 49, 47, 0.04);\n}\n\n.menoufia-dashboard-empty[_ngcontent-%COMP%] {\n  padding: 28px 0;\n}\n\n@media (min-width: 768px) {\n  .menoufia-dashboard-hero[_ngcontent-%COMP%], \n   .menoufia-dashboard-search[_ngcontent-%COMP%], \n   .menoufia-dashboard-section-heading[_ngcontent-%COMP%], \n   .menoufia-dashboard-blocks[_ngcontent-%COMP%], \n   .menoufia-dashboard-empty[_ngcontent-%COMP%] {\n    width: min(100% - 48px, 900px);\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2NvdXJzZXMvcGFnZXMvZGFzaGJvYXJkL2Rhc2hib2FyZC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksdUJBQUE7RUFDQSx5QkFBQTtFQUNBLDJCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLGNBQUE7RUFDQSxrQ0FBQTtBQUNKOztBQUVBO0VBQ0ksb0NBQUE7QUFDSjs7QUFFQTs7Ozs7RUFLSSw4QkFBQTtFQUNBLG1CQUFBO0FBQ0o7O0FBRUE7RUFDSSxhQUFBO0VBQ0EsMkJBQUE7RUFDQSxtQkFBQTtFQUNBLDhCQUFBO0VBQ0EsU0FBQTtFQUNBLGdCQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsY0FBQTtFQUNBLDZEQUFBO0VBQ0EsK0NBQUE7RUFDQSxjQUFBO0VBQ0EsaUJBQUE7QUFDSjs7QUFFQTtFQUNJLFlBQUE7QUFDSjs7QUFFQTtFQUNJLGNBQUE7RUFDQSxrQkFBQTtFQUNBLGNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUFDSjs7QUFFQTtFQUNJLFNBQUE7RUFDQSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsaUJBQUE7QUFDSjs7QUFFQTtFQUNJLGVBQUE7RUFDQSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0FBQ0o7O0FBRUE7RUFDSSxhQUFBO0VBQ0EsY0FBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGNBQUE7RUFDQSxxQ0FBQTtFQUNBLGVBQUE7QUFDSjs7QUFFQTtFQUNJLGFBQUE7RUFDQSwyQkFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLGdCQUFBO0VBQ0Esa0JBQUE7RUFDQSx5QkFBQTtFQUNBLG1CQUFBO0VBQ0EsNEJBQUE7RUFDQSxtQ0FBQTtFQUNBLGFBQUE7RUFDQSxpQkFBQTtFQUNBLGVBQUE7QUFDSjs7QUFFQTtFQUNJLDhCQUFBO0VBQ0EsZUFBQTtBQUNKOztBQUVBO0VBQ0ksT0FBQTtFQUNBLGVBQUE7QUFDSjs7QUFFQTtFQUNJLGNBQUE7RUFDQSxlQUFBO0FBQ0o7O0FBRUE7RUFDSSxhQUFBO0VBQ0EsMkJBQUE7RUFDQSxxQkFBQTtFQUNBLDhCQUFBO0VBQ0EsU0FBQTtFQUNBLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLGlCQUFBO0FBQ0o7O0FBRUE7RUFDSSxTQUFBO0VBQ0EsMEJBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUFDSjs7QUFFQTtFQUNJLGNBQUE7RUFDQSxlQUFBO0FBQ0o7O0FBRUE7RUFDSSxVQUFBO0VBQ0EsdUJBQUE7QUFDSjs7QUFFQTtFQUNJLGNBQUE7RUFDQSxnQkFBQTtFQUNBLGdCQUFBO0VBQ0EseUJBQUE7RUFDQSxtQkFBQTtFQUNBLG1DQUFBO0VBQ0EsNkNBQUE7QUFDSjs7QUFFQTtFQUNJLGVBQUE7QUFDSjs7QUFFQTtFQUNJOzs7OztJQUtJLDhCQUFBO0VBQ047QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICAtLW1lbm91ZmlhLWluazogIzE4MzEyZjtcbiAgICAtLW1lbm91ZmlhLW11dGVkOiAjNmM3Yjc5O1xuICAgIC0tbWVub3VmaWEtZW1lcmFsZDogIzA4N2Y2YTtcbiAgICAtLW1lbm91ZmlhLXN1cmZhY2U6ICNmZmZmZmY7XG4gICAgLS1tZW5vdWZpYS1jYW52YXM6ICNmN2ZhZjk7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tbWVub3VmaWEtY2FudmFzKTtcbn1cblxuaW9uLWNvbnRlbnQge1xuICAgIC0tYmFja2dyb3VuZDogdmFyKC0tbWVub3VmaWEtY2FudmFzKTtcbn1cblxuLm1lbm91ZmlhLWRhc2hib2FyZC1oZXJvLFxuLm1lbm91ZmlhLWRhc2hib2FyZC1zZWFyY2gsXG4ubWVub3VmaWEtZGFzaGJvYXJkLXNlY3Rpb24taGVhZGluZyxcbi5tZW5vdWZpYS1kYXNoYm9hcmQtYmxvY2tzLFxuLm1lbm91ZmlhLWRhc2hib2FyZC1lbXB0eSB7XG4gICAgd2lkdGg6IG1pbigxMDAlIC0gMzJweCwgNzIwcHgpO1xuICAgIG1hcmdpbi1pbmxpbmU6IGF1dG87XG59XG5cbi5tZW5vdWZpYS1kYXNoYm9hcmQtaGVybyB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93LXJldmVyc2U7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gICAgZ2FwOiAxNnB4O1xuICAgIG1hcmdpbi10b3A6IDE4cHg7XG4gICAgcGFkZGluZzogMjJweDtcbiAgICBib3JkZXItcmFkaXVzOiAyNHB4O1xuICAgIGNvbG9yOiAjZmZmZmZmO1xuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwODdmNmEgMCUsICMxMjY1NTQgMTAwJSk7XG4gICAgYm94LXNoYWRvdzogMCAxMHB4IDI0cHggcmdiYSg4LCAxMjcsIDEwNiwgMC4xOCk7XG4gICAgZGlyZWN0aW9uOiBydGw7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7XG59XG5cbi5tZW5vdWZpYS1kYXNoYm9hcmQtaGVyb19fY29weSB7XG4gICAgbWluLXdpZHRoOiAwO1xufVxuXG4ubWVub3VmaWEtZGFzaGJvYXJkLWhlcm9fX2V5ZWJyb3cge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIG1hcmdpbi1ib3R0b206IDhweDtcbiAgICBjb2xvcjogI2JmZTFkOTtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcbn1cblxuLm1lbm91ZmlhLWRhc2hib2FyZC1oZXJvIGgyIHtcbiAgICBtYXJnaW46IDA7XG4gICAgY29sb3I6ICNmZmZmZmY7XG4gICAgZm9udC1zaXplOiAyNXB4O1xuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XG4gICAgbGluZS1oZWlnaHQ6IDEuMjU7XG59XG5cbi5tZW5vdWZpYS1kYXNoYm9hcmQtaGVybyBwIHtcbiAgICBtYXJnaW46IDhweCAwIDA7XG4gICAgY29sb3I6ICNkNWVlZTg7XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxLjU7XG59XG5cbi5tZW5vdWZpYS1kYXNoYm9hcmQtaGVyb19fbWFyayB7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBmbGV4OiAwIDAgNTJweDtcbiAgICB3aWR0aDogNTJweDtcbiAgICBoZWlnaHQ6IDUycHg7XG4gICAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcbiAgICBib3JkZXItcmFkaXVzOiAxN3B4O1xuICAgIGNvbG9yOiAjZjRkY2E1O1xuICAgIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xMik7XG4gICAgZm9udC1zaXplOiAyNnB4O1xufVxuXG4ubWVub3VmaWEtZGFzaGJvYXJkLXNlYXJjaCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93LXJldmVyc2U7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBnYXA6IDEwcHg7XG4gICAgbWFyZ2luLXRvcDogMTRweDtcbiAgICBwYWRkaW5nOiAxNXB4IDE2cHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2U1ZWNlYTtcbiAgICBib3JkZXItcmFkaXVzOiAxN3B4O1xuICAgIGNvbG9yOiB2YXIoLS1tZW5vdWZpYS1tdXRlZCk7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tbWVub3VmaWEtc3VyZmFjZSk7XG4gICAgZm9udDogaW5oZXJpdDtcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5tZW5vdWZpYS1kYXNoYm9hcmQtc2VhcmNoIGlvbi1pY29uOmZpcnN0LWNoaWxkIHtcbiAgICBjb2xvcjogdmFyKC0tbWVub3VmaWEtZW1lcmFsZCk7XG4gICAgZm9udC1zaXplOiAyMHB4O1xufVxuXG4ubWVub3VmaWEtZGFzaGJvYXJkLXNlYXJjaCBzcGFuIHtcbiAgICBmbGV4OiAxO1xuICAgIGZvbnQtc2l6ZTogMTRweDtcbn1cblxuLm1lbm91ZmlhLWRhc2hib2FyZC1zZWFyY2ggaW9uLWljb246bGFzdC1jaGlsZCB7XG4gICAgY29sb3I6ICM5YWE3YTQ7XG4gICAgZm9udC1zaXplOiAxNnB4O1xufVxuXG4ubWVub3VmaWEtZGFzaGJvYXJkLXNlY3Rpb24taGVhZGluZyB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93LXJldmVyc2U7XG4gICAgYWxpZ24taXRlbXM6IGJhc2VsaW5lO1xuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICBnYXA6IDEycHg7XG4gICAgbWFyZ2luLXRvcDogMjZweDtcbiAgICBkaXJlY3Rpb246IHJ0bDtcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcbn1cblxuLm1lbm91ZmlhLWRhc2hib2FyZC1zZWN0aW9uLWhlYWRpbmcgaDMge1xuICAgIG1hcmdpbjogMDtcbiAgICBjb2xvcjogdmFyKC0tbWVub3VmaWEtaW5rKTtcbiAgICBmb250LXNpemU6IDE4cHg7XG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcbn1cblxuLm1lbm91ZmlhLWRhc2hib2FyZC1zZWN0aW9uLWhlYWRpbmcgc3BhbiB7XG4gICAgY29sb3I6ICM5YWE3YTQ7XG4gICAgZm9udC1zaXplOiAxMXB4O1xufVxuXG4ubWVub3VmaWEtZGFzaGJvYXJkLWJsb2NrcyB7XG4gICAgcGFkZGluZzogMDtcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbn1cblxuLm1lbm91ZmlhLWRhc2hib2FyZC1ibG9ja3MgPiBjb3JlLWJsb2NrIHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBtYXJnaW4tdG9wOiAxMHB4O1xuICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2U1ZWNlYTtcbiAgICBib3JkZXItcmFkaXVzOiAxOXB4O1xuICAgIGJhY2tncm91bmQ6IHZhcigtLW1lbm91ZmlhLXN1cmZhY2UpO1xuICAgIGJveC1zaGFkb3c6IDAgM3B4IDEycHggcmdiYSgyNCwgNDksIDQ3LCAwLjA0KTtcbn1cblxuLm1lbm91ZmlhLWRhc2hib2FyZC1lbXB0eSB7XG4gICAgcGFkZGluZzogMjhweCAwO1xufVxuXG5AbWVkaWEgKG1pbi13aWR0aDogNzY4cHgpIHtcbiAgICAubWVub3VmaWEtZGFzaGJvYXJkLWhlcm8sXG4gICAgLm1lbm91ZmlhLWRhc2hib2FyZC1zZWFyY2gsXG4gICAgLm1lbm91ZmlhLWRhc2hib2FyZC1zZWN0aW9uLWhlYWRpbmcsXG4gICAgLm1lbm91ZmlhLWRhc2hib2FyZC1ibG9ja3MsXG4gICAgLm1lbm91ZmlhLWRhc2hib2FyZC1lbXB0eSB7XG4gICAgICAgIHdpZHRoOiBtaW4oMTAwJSAtIDQ4cHgsIDkwMHB4KTtcbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_courses_pages_dashboard_dashboard_ts.js.map