"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_courses_pages_my_my_ts"],{

/***/ 53861
/*!**************************************************!*\
  !*** ./src/core/features/courses/pages/my/my.ts ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreCoursesMyPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _classes_page_loads_manager__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/page-loads-manager */ 19310);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _features_block_components_block_block__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/block/components/block/block */ 44666);
/* harmony import */ var _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/block/services/block-delegate */ 87126);
/* harmony import */ var _features_courses_services_dashboard__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/courses/services/dashboard */ 50572);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_courses__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/courses */ 66110);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _components_site_logo_site_logo__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../components/site-logo/site-logo */ 43074);
/* harmony import */ var _mainmenu_components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../mainmenu/components/user-menu-button/user-menu-button */ 19547);
/* harmony import */ var _block_components_side_blocks_button_side_blocks_button__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../block/components/side-blocks-button/side-blocks-button */ 42922);
/* harmony import */ var _addons_block_myoverview_constants__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @addons/block/myoverview/constants */ 41003);
/* harmony import */ var _features_courses_services_my__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @features/courses/services/my */ 42072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _directives_page_title__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../directives/page-title */ 49111);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;






























function CoreCoursesMyPage_Conditional_22_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("click", function CoreCoursesMyPage_Conditional_22_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.myOverviewBlock.prefetchCourses());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](2, "ion-icon", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 2, ctx_r1.myOverviewBlock.prefetchCoursesData.statusTranslatable));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("name", ctx_r1.myOverviewBlock.prefetchCoursesData.icon);
  }
}
function CoreCoursesMyPage_Conditional_22_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-badge", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵattribute"]("aria-valuemax", ctx_r1.myOverviewBlock.prefetchCoursesData.total)("aria-valuenow", ctx_r1.myOverviewBlock.prefetchCoursesData.count)("aria-valuetext", ctx_r1.myOverviewBlock.prefetchCoursesData.badgeA11yText);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", ctx_r1.myOverviewBlock.prefetchCoursesData.badge, " ");
  }
}
function CoreCoursesMyPage_Conditional_22_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "core.loading"));
  }
}
function CoreCoursesMyPage_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](1, CoreCoursesMyPage_Conditional_22_Conditional_1_Template, 3, 4, "ion-button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](2, CoreCoursesMyPage_Conditional_22_Conditional_2_Template, 2, 4, "ion-badge", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](3, CoreCoursesMyPage_Conditional_22_Conditional_3_Template, 2, 3, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](!ctx_r1.myOverviewBlock.prefetchCoursesData.loading ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx_r1.myOverviewBlock.prefetchCoursesData.badge ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx_r1.myOverviewBlock.prefetchCoursesData.loading ? 3 : -1);
  }
}
function CoreCoursesMyPage_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-block", 12);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("block", ctx_r1.loadedBlock)("instanceId", ctx_r1.userId);
  }
}
function CoreCoursesMyPage_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-block-side-blocks-button", 13);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("instanceId", ctx_r1.userId)("myDashboardPage", ctx_r1.myPageCourses);
  }
}
function CoreCoursesMyPage_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-empty-box", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "core.course.nocontentavailable"));
  }
}
/**
 * Page that shows a my courses.
 */
class CoreCoursesMyPage {
  constructor() {
    var _this = this;
    this.block = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_features_block_components_block_block__WEBPACK_IMPORTED_MODULE_6__.CoreBlockComponent, ...(ngDevMode ? [{
      debugName: "block"
    }] : []));
    this.downloadCoursesEnabled = false;
    this.loaded = false;
    this.myPageCourses = "__courses" /* CoreCoursesMyPageName.COURSES */;
    this.hasSideBlocks = false;
    this.supportsMyParam = false;
    this.onReadyPromise = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_5__.CorePromisedValue();
    this.loadsManager = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_classes_page_loads_manager__WEBPACK_IMPORTED_MODULE_4__.PageLoadsManager);
    // Refresh the enabled flags if site is updated.
    this.updateSiteObserver = _static_events__WEBPACK_IMPORTED_MODULE_11__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_11__.CoreEvents.SITE_UPDATED, /*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.downloadCoursesEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_12__.CoreCourses.isDownloadCoursesDisabledInSite();
    }), _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteId());
    this.userId = _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteUserId();
    this.loadsManagerSubscription = this.loadsManager.onRefreshPage.subscribe(() => {
      this.loaded = false;
      this.loadContent();
    });
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.effect)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const dynamicComponent = _this.block()?.dynamicComponent();
      if (dynamicComponent) {
        yield dynamicComponent.ready();
        _this.myOverviewBlock = dynamicComponent.instance;
      }
    }));
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_13__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(_services_courses__WEBPACK_IMPORTED_MODULE_12__.CoreCourses.logView('my'));
      _services_analytics__WEBPACK_IMPORTED_MODULE_14__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_14__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'core_my_view_page',
        name: _singletons__WEBPACK_IMPORTED_MODULE_15__.Translate.instant('core.courses.mycourses'),
        data: {
          category: 'course',
          page: 'my'
        },
        url: '/my/courses.php'
      });
    }));
    // Re-evaluate if blocks are supported if the list of handlers changed (e.g. site plugins added).
    this.blockSubscription = _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreBlockDelegate.blocksUpdateObservable.subscribe(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.sideBlocks) {
        return;
      }
      _this.hasSideBlocks = _this.supportsMyParam && _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreBlockDelegate.hasSupportedBlock(_this.sideBlocks);
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.downloadCoursesEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_12__.CoreCourses.isDownloadCoursesDisabledInSite();
      _this2.supportsMyParam = !!_services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSite()?.isVersionGreaterEqualThan('4.0');
      _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.loginNavigationFinished();
      _this2.loadContent(true);
    })();
  }
  /**
   * Load data.
   *
   * @param firstLoad Whether it's the first load.
   */
  loadContent() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (firstLoad = false) {
      const loadWatcher = _this3.loadsManager.startPageLoad(_this3, !!firstLoad);
      const available = yield _features_courses_services_dashboard__WEBPACK_IMPORTED_MODULE_8__.CoreCoursesDashboard.isWSAvailable();
      const disabled = _features_courses_services_my__WEBPACK_IMPORTED_MODULE_23__.CoreCoursesMy.isDisabledInSite();
      if (available && !disabled) {
        try {
          const blocks = yield loadWatcher.watchRequest(_features_courses_services_dashboard__WEBPACK_IMPORTED_MODULE_8__.CoreCoursesDashboard.getDashboardBlocksObservable({
            myPage: _this3.supportsMyParam ? _this3.myPageCourses : undefined,
            readingStrategy: loadWatcher.getReadingStrategy()
          }));
          // My overview block should always be in main blocks, but check side blocks too just in case.
          _this3.loadedBlock = blocks.mainBlocks.concat(blocks.sideBlocks).find(block => block.name === _addons_block_myoverview_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_BLOCK_MYOVERVIEW_BLOCK_NAME);
          _this3.sideBlocks = blocks.sideBlocks;
          _this3.hasSideBlocks = _this3.supportsMyParam && _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreBlockDelegate.hasSupportedBlock(_this3.sideBlocks);
          yield _static_wait__WEBPACK_IMPORTED_MODULE_16__.CoreWait.nextTicks(2);
          if (!_this3.loadedBlock && !_this3.supportsMyParam) {
            // In old sites, display the block even if not found in Dashboard.
            // This is because the "My courses" page doesn't exist in the site so it can't be configured.
            _this3.loadFallbackBlock();
          }
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_17__.CoreAlerts.showError(error);
          // Cannot get the blocks, just show the block if needed.
          _this3.loadFallbackBlock();
        }
      } else if (!available) {
        // WS not available, show fallback block.
        _this3.loadFallbackBlock();
      } else {
        _this3.loadedBlock = undefined;
      }
      _this3.loaded = true;
      _this3.onReadyPromise.resolve();
      _this3.logView();
    }).apply(this, arguments);
  }
  /**
   * Load fallback blocks.
   */
  loadFallbackBlock() {
    this.loadedBlock = {
      name: _addons_block_myoverview_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_BLOCK_MYOVERVIEW_BLOCK_NAME,
      visible: true
    };
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   */
  refresh(refresher) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_features_courses_services_dashboard__WEBPACK_IMPORTED_MODULE_8__.CoreCoursesDashboard.invalidateDashboardBlocks("__courses" /* CoreCoursesMyPageName.COURSES */));
      // Invalidate the blocks.
      if (_this4.myOverviewBlock) {
        promises.push(_static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(_this4.myOverviewBlock.invalidateContent()));
      }
      Promise.all(promises).finally(() => {
        _this4.loadContent().finally(() => {
          refresher?.complete();
        });
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.updateSiteObserver?.off();
    this.loadsManagerSubscription.unsubscribe();
    this.blockSubscription.unsubscribe();
  }
  /**
   * @inheritdoc
   */
  ready() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return yield _this5.onReadyPromise;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCoursesMyPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCoursesMyPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdefineComponent"]({
    type: CoreCoursesMyPage,
    selectors: [["page-core-courses-my"]],
    viewQuery: function CoreCoursesMyPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵviewQuerySignal"](ctx.block, _features_block_components_block_block__WEBPACK_IMPORTED_MODULE_6__.CoreBlockComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵqueryAdvance"]();
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵProvidersFeature"]([{
      provide: _classes_page_loads_manager__WEBPACK_IMPORTED_MODULE_4__.PageLoadsManager,
      useClass: _classes_page_loads_manager__WEBPACK_IMPORTED_MODULE_4__.PageLoadsManager
    }])],
    decls: 26,
    vars: 19,
    consts: [["slot", "start"], [3, "text"], [3, "core-page-title"], ["logoType", "top"], ["slot", "end"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [1, "ion-text-wrap", "divider"], ["id", "core-courses-my-title", 1, "big"], ["slot", "end", 1, "flex-row"], [1, "core-button-spinner"], ["contextLevel", "user", "labelledBy", "core-courses-my-title", 3, "block", "instanceId"], ["slot", "fixed", "contextLevel", "user", 3, "instanceId", "myDashboardPage"], ["icon", "fas-cubes", 3, "message"], ["fill", "clear", "size", "default"], ["role", "progressbar", 1, "core-course-download-courses-progress"], ["fill", "clear", "size", "default", 3, "click"], ["slot", "icon-only", "aria-hidden", "true", 3, "name"]],
    template: function CoreCoursesMyPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](5, "ion-title")(6, "h1", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](8, "core-site-logo", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](9, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](10, "core-user-menu-button");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](11, "ion-content")(12, "ion-refresher", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("ionRefresh", function CoreCoursesMyPage_Template_ion_refresher_ionRefresh_12_listener($event) {
          return ctx.refresh($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](13, "ion-refresher-content", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](15, "core-loading", 7)(16, "ion-item", 8)(17, "ion-label")(18, "h2", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](19);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](20, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](21, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](22, CoreCoursesMyPage_Conditional_22_Template, 4, 3, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](23, CoreCoursesMyPage_Conditional_23_Template, 1, 2, "core-block", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](24, CoreCoursesMyPage_Conditional_24_Template, 1, 2, "core-block-side-blocks-button", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](25, CoreCoursesMyPage_Conditional_25_Template, 2, 3, "core-empty-box", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](4, 11, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("core-page-title", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](7, 13, "core.courses.mycourses"));
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](14, 15, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](20, 17, "core.courses.mycourses"));
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx.downloadCoursesEnabled && ctx.myOverviewBlock && ctx.myOverviewBlock.filteredCourses.length > 0 ? 22 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"]((ctx.loadedBlock == null ? null : ctx.loadedBlock.visible) ? 23 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx.hasSideBlocks ? 24 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](!ctx.loadedBlock ? 25 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_18__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonSpinner, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonBackButton, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_26__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_27__.CoreLoadingComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_28__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_29__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_30__.CoreUpdateNonReactiveAttributesDirective, _directives_page_title__WEBPACK_IMPORTED_MODULE_31__.CorePageTitleDirective, _components_site_logo_site_logo__WEBPACK_IMPORTED_MODULE_19__.CoreSiteLogoComponent, _mainmenu_components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_20__.CoreMainMenuUserButtonComponent, _features_block_components_block_block__WEBPACK_IMPORTED_MODULE_6__.CoreBlockComponent, _block_components_side_blocks_button_side_blocks_button__WEBPACK_IMPORTED_MODULE_21__.CoreBlockSideBlocksButtonComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_32__.TranslatePipe],
    styles: ["[_nghost-%COMP%]     ion-item-divider {\n  display: none !important;\n}\n\n[_nghost-%COMP%]     core-loading {\n  --internal-loading-inline-min-height: calc(100vh - var(--core-header-toolbar-height));\n}\n\nion-tabs.placement-bottom[_nghost-%COMP%]     core-loading, ion-tabs.placement-bottom   [_nghost-%COMP%]     core-loading {\n  --internal-loading-inline-min-height: calc(100vh - var(--core-header-toolbar-height) - var(--bottom-tabs-size) - 2px);\n}\n\ncore-block[_ngcontent-%COMP%]     ion-card.addon-block-myoverview {\n  --border-width: 0;\n  margin: 0;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2NvdXJzZXMvcGFnZXMvbXkvbXkuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLHdCQUFBO0FBQ0o7O0FBQ0E7RUFDSSxxRkFBQTtBQUVKOztBQUNBO0VBQ0kscUhBQUE7QUFFSjs7QUFDQTtFQUNJLGlCQUFBO0VBQ0EsU0FBQTtBQUVKIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3QgOjpuZy1kZWVwIGlvbi1pdGVtLWRpdmlkZXIge1xuICAgIGRpc3BsYXk6IG5vbmUgIWltcG9ydGFudDtcbn1cbjpob3N0IDo6bmctZGVlcCBjb3JlLWxvYWRpbmcge1xuICAgIC0taW50ZXJuYWwtbG9hZGluZy1pbmxpbmUtbWluLWhlaWdodDogY2FsYygxMDB2aCAtIHZhcigtLWNvcmUtaGVhZGVyLXRvb2xiYXItaGVpZ2h0KSk7XG59XG5cbjpob3N0LWNvbnRleHQoaW9uLXRhYnMucGxhY2VtZW50LWJvdHRvbSkgOjpuZy1kZWVwIGNvcmUtbG9hZGluZyB7XG4gICAgLS1pbnRlcm5hbC1sb2FkaW5nLWlubGluZS1taW4taGVpZ2h0OiBjYWxjKDEwMHZoIC0gdmFyKC0tY29yZS1oZWFkZXItdG9vbGJhci1oZWlnaHQpIC0gdmFyKC0tYm90dG9tLXRhYnMtc2l6ZSkgLSAycHgpO1xufVxuXG5jb3JlLWJsb2NrIDo6bmctZGVlcCBpb24tY2FyZC5hZGRvbi1ibG9jay1teW92ZXJ2aWV3IHtcbiAgICAtLWJvcmRlci13aWR0aDogMDtcbiAgICBtYXJnaW46IDA7XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_courses_pages_my_my_ts.js.map