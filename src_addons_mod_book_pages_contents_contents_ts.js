"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_book_pages_contents_contents_ts"],{

/***/ 18735
/*!********************************************************!*\
  !*** ./src/addons/mod/book/pages/contents/contents.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModBookContentsPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _classes_items_management_swipe_slides_items_manager__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/items-management/swipe-slides-items-manager */ 62198);
/* harmony import */ var _classes_items_management_swipe_slides_items_manager_source__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/items-management/swipe-slides-items-manager-source */ 1602);
/* harmony import */ var _components_swipe_slides_swipe_slides__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../core/components/swipe-slides/swipe-slides */ 55306);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/course/services/module-prefetch-delegate */ 8979);
/* harmony import */ var _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/tag/services/tag */ 41094);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_book__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/book */ 79313);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../constants */ 492);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_tag_components_list_list__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @features/tag/components/list/list */ 25367);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navigation_bar_navigation_bar__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/components/navigation-bar/navigation-bar */ 46036);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _core_directives_reading_mode__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/directives/reading-mode */ 61307);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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

































function AddonModBookContentsPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("click", function AddonModBookContentsPage_Conditional_9_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵresetView"](ctx_r1.showToc());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](2, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](1, 1, "addon.mod_book.toc"));
  }
}
function AddonModBookContentsPage_ng_template_17_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "div", 15)(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](4, "core-tag-list", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const chapter_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]().item;
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](3, 2, "core.tag.tags"), ": ");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("tags", chapter_r3.tags);
  }
}
function AddonModBookContentsPage_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](1, "core-format-text", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](2, AddonModBookContentsPage_ng_template_17_Conditional_2_Template, 5, 4, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const chapter_r3 = ctx.item;
    const active_r4 = ctx.active;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.cmId)("text", chapter_r3.content)("contextInstanceId", ctx_r1.cmId)("courseId", ctx_r1.courseId)("disabled", !active_r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"]((chapter_r3.tags == null ? null : chapter_r3.tags.length) > 0 ? 2 : -1);
  }
}
function AddonModBookContentsPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "core-navigation-bar", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("action", function AddonModBookContentsPage_Conditional_18_Template_core_navigation_bar_action_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵresetView"](ctx_r1.changeChapter($event.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("items", ctx_r1.navigationItems);
  }
}
/**
 * Page that displays a book contents.
 */
class AddonModBookContentsPage {
  constructor() {
    this.swipeSlidesComponent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_swipe_slides_swipe_slides__WEBPACK_IMPORTED_MODULE_5__.CoreSwipeSlidesComponent, ...(ngDevMode ? [{
      debugName: "swipeSlidesComponent"
    }] : []));
    this.title = '';
    this.component = _constants__WEBPACK_IMPORTED_MODULE_17__.ADDON_MOD_BOOK_COMPONENT;
    this.displayNavBar = true;
    this.navigationItems = [];
    this.swiperOpts = {
      autoHeight: true,
      observer: true,
      observeParents: true,
      scrollOnChange: 'top'
    };
    this.loaded = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    try {
      this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.getRequiredRouteNumberParam('cmId');
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      this.initialChapterId = _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.getRouteNumberParam('chapterId');
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.back();
      return;
    }
    const source = new AddonModBookSlidesItemsManagerSource(this.courseId, this.cmId, _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_8__.CoreTag.areTagsAvailableInSite(), this.initialChapterId);
    this.manager = new _classes_items_management_swipe_slides_items_manager__WEBPACK_IMPORTED_MODULE_3__.CoreSwipeSlidesItemsManager(source);
    this.managerUnsubscribe = this.manager.addListener({
      onSelectedItemUpdated: item => {
        this.onChapterViewed(item.id);
      }
    });
    this.fetchContent();
  }
  get module() {
    return this.manager?.getSource().module;
  }
  get book() {
    return this.manager?.getSource().book;
  }
  get chapters() {
    return this.manager?.getSource().chapters || [];
  }
  /**
   * Download book contents and load the current chapter.
   *
   * @param refresh Whether we're refreshing data.
   * @returns Promise resolved when done.
   */
  fetchContent() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false) {
      try {
        const source = _this.manager?.getSource();
        if (!source) {
          return;
        }
        const {
          book
        } = yield source.loadBookData();
        _this.displayNavBar = book.navstyle != 0 /* AddonModBookNavStyle.TOC_ONLY */;
        _this.title = book.name;
        yield source.loadContents(refresh);
        yield source.load();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('core.course.errorgetmodule')
        });
      } finally {
        _this.loaded = true;
      }
    }).apply(this, arguments);
  }
  /**
   * Change the current chapter.
   *
   * @param chapterId Chapter to load.
   */
  changeChapter(chapterId) {
    if (!chapterId) {
      return;
    }
    this.swipeSlidesComponent()?.slideToItem({
      id: chapterId
    });
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   * @returns Promise resolved when done.
   */
  doRefresh(refresher) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.manager) {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__.CorePromiseUtils.ignoreErrors(Promise.all([_this2.manager.getSource().invalidateContent(), _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreCourseModulePrefetchDelegate.invalidateCourseUpdates(_this2.courseId) // To detect if book was updated.
        ]));
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__.CorePromiseUtils.ignoreErrors(_this2.fetchContent(true));
      refresher?.complete();
    })();
  }
  /**
   * Show the TOC.
   */
  showToc() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Create the toc modal.
      const visibleChapter = _this3.manager?.getSelectedItem();
      const {
        AddonModBookTocComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_book_components_toc_toc_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../../components/toc/toc */ 9213));
      const modalData = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_18__.CoreModals.openSideModal({
        component: AddonModBookTocComponent,
        componentProps: {
          moduleId: _this3.cmId,
          chapters: _this3.chapters,
          selected: visibleChapter?.id,
          courseId: _this3.courseId,
          book: _this3.book
        }
      });
      if (modalData) {
        _this3.changeChapter(modalData);
      }
    })();
  }
  /**
   * Update data related to chapter being viewed.
   *
   * @param chapterId Chapter viewed.
   * @returns Promise resolved when done.
   */
  onChapterViewed(chapterId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this4.displayNavBar) {
        _this4.navigationItems = _this4.getNavigationItems(chapterId);
      }
      if (_this4.book) {
        _services_book__WEBPACK_IMPORTED_MODULE_14__.AddonModBook.storeLastChapterViewed(_this4.book.id, chapterId, _this4.courseId);
      }
      if (!_this4.module) {
        return;
      }
      // Chapter loaded, log view.
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__.CorePromiseUtils.ignoreErrors(_services_book__WEBPACK_IMPORTED_MODULE_14__.AddonModBook.logView(_this4.module.instance, chapterId));
      _services_analytics__WEBPACK_IMPORTED_MODULE_15__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_15__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'mod_book_view_book',
        name: _this4.module.name,
        data: {
          id: _this4.module.instance,
          category: _constants__WEBPACK_IMPORTED_MODULE_17__.ADDON_MOD_BOOK_MODNAME,
          chapterid: chapterId
        },
        url: _static_url__WEBPACK_IMPORTED_MODULE_16__.CoreUrl.addParamsToUrl(`/mod/book/view.php?id=${_this4.module.id}`, {
          chapterid: chapterId
        })
      });
      const currentChapterIndex = _this4.chapters.findIndex(chapter => chapter.id == chapterId);
      const isLastChapter = currentChapterIndex < 0 || _this4.chapters[currentChapterIndex + 1] === undefined;
      // Module is completed when last chapter is viewed, so we only check completion if the last is reached.
      if (isLastChapter) {
        _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.checkModuleCompletion(_this4.courseId, _this4.module.completiondata);
      }
    })();
  }
  /**
   * Converts chapters to navigation items.
   *
   * @param chapterId Current chapter Id.
   * @returns Navigation items.
   */
  getNavigationItems(chapterId) {
    return this.chapters.map(chapter => ({
      item: chapter,
      title: chapter.title,
      current: chapter.id == chapterId,
      enabled: true
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.manager?.destroy();
    this.managerUnsubscribe?.();
    delete this.manager;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModBookContentsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModBookContentsPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵdefineComponent"]({
    type: AddonModBookContentsPage,
    selectors: [["page-addon-mod-book-contents"]],
    viewQuery: function AddonModBookContentsPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵviewQuerySignal"](ctx.swipeSlidesComponent, _components_swipe_slides_swipe_slides__WEBPACK_IMPORTED_MODULE_5__.CoreSwipeSlidesComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵqueryAdvance"]();
      }
    },
    decls: 19,
    vars: 16,
    consts: [["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], ["aria-haspopup", "true", 3, "ariaLabel"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [1, "core-swipe-slides-container"], [3, "manager", "options"], ["collapsible-footer", "", "appearOnBottom", "", "previousTranslate", "addon.mod_book.navprevtitle", "nextTranslate", "addon.mod_book.navnexttitle", "slot", "fixed", 3, "items"], ["aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-list-ul", "slot", "icon-only", "aria-hidden", "true"], ["core-reading-mode", "", 1, "ion-padding"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId", "disabled"], [1, "ion-margin-top"], [3, "tags"], ["collapsible-footer", "", "appearOnBottom", "", "previousTranslate", "addon.mod_book.navprevtitle", "nextTranslate", "addon.mod_book.navnexttitle", "slot", "fixed", 3, "action", "items"]],
    template: function AddonModBookContentsPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](7, "core-format-text", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](8, "ion-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](9, AddonModBookContentsPage_Conditional_9_Template, 3, 3, "ion-button", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](10, "ion-content")(11, "ion-refresher", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("ionRefresh", function AddonModBookContentsPage_Template_ion_refresher_ionRefresh_11_listener($event) {
          return ctx.doRefresh($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](12, "ion-refresher-content", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](14, "core-loading", 7)(15, "div", 8)(16, "core-swipe-slides", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtemplate"](17, AddonModBookContentsPage_ng_template_17_Template, 3, 7, "ng-template");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](18, AddonModBookContentsPage_Conditional_18_Template, 1, 1, "core-navigation-bar", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](4, 12, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.cmId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx.loaded ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](13, 14, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("manager", ctx.manager)("options", ctx.swiperOpts);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx.loaded && ctx.displayNavBar && ctx.navigationItems.length > 1 ? 18 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_21__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonBackButton, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_25__.CoreLoadingComponent, _core_components_navigation_bar_navigation_bar__WEBPACK_IMPORTED_MODULE_26__.CoreNavigationBarComponent, _components_swipe_slides_swipe_slides__WEBPACK_IMPORTED_MODULE_5__.CoreSwipeSlidesComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_27__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_28__.CoreFormatTextDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_29__.CoreCollapsibleFooterDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_30__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_31__.CoreUpdateNonReactiveAttributesDirective, _core_directives_reading_mode__WEBPACK_IMPORTED_MODULE_32__.CoreReadingModeDirective, _features_tag_components_list_list__WEBPACK_IMPORTED_MODULE_20__.CoreTagListComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_33__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .core-swipe-slides-container[_ngcontent-%COMP%]   ion-card[_ngcontent-%COMP%] {\n  flex: none;\n}\n[_nghost-%COMP%]   .has-collapsible-footer[_ngcontent-%COMP%]     swiper-container::part(container) {\n  padding-bottom: 50px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2Jvb2svcGFnZXMvY29udGVudHMvY29udGVudHMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFFUTtFQUNJLFVBQUE7QUFEWjtBQUtJO0VBQ0ksb0JBQUE7QUFIUiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICAuY29yZS1zd2lwZS1zbGlkZXMtY29udGFpbmVyIHtcbiAgICAgICAgaW9uLWNhcmQge1xuICAgICAgICAgICAgZmxleDogbm9uZTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC5oYXMtY29sbGFwc2libGUtZm9vdGVyIDo6bmctZGVlcCBzd2lwZXItY29udGFpbmVyOjpwYXJ0KGNvbnRhaW5lcikge1xuICAgICAgICBwYWRkaW5nLWJvdHRvbTogNTBweDtcbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
/**
 * Helper to manage swiping within a collection of chapters.
 */
_staticBlock();
class AddonModBookSlidesItemsManagerSource extends _classes_items_management_swipe_slides_items_manager_source__WEBPACK_IMPORTED_MODULE_4__.CoreSwipeSlidesItemsManagerSource {
  constructor(courseId, cmId, tagsEnabled, initialChapterId) {
    super(initialChapterId ? {
      id: initialChapterId
    } : undefined);
    this.chapters = [];
    this.contentsMap = {};
    this.courseId = courseId;
    this.cmId = cmId;
    this.tagsEnabled = tagsEnabled;
  }
  /**
   * @inheritdoc
   */
  getItemId(item) {
    return item.id;
  }
  /**
   * Load book data from WS.
   *
   * @returns Promise resolved when done.
   */
  loadBookData() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this5.module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getModule(_this5.cmId, _this5.courseId);
      _this5.book = yield _services_book__WEBPACK_IMPORTED_MODULE_14__.AddonModBook.getBook(_this5.courseId, _this5.cmId);
      if (!_this5.initialItem) {
        // No chapter ID specified. Calculate last viewed.
        const lastViewed = yield _services_book__WEBPACK_IMPORTED_MODULE_14__.AddonModBook.getLastChapterViewed(_this5.book.id);
        if (lastViewed) {
          _this5.initialItem = {
            id: lastViewed
          };
        }
      }
      return {
        module: _this5.module,
        book: _this5.book
      };
    })();
  }
  /**
   * Load module contents.
   *
   * @param refresh Whether we're refreshing data.
   */
  loadContents() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false) {
      if (!_this6.module) {
        return;
      }
      const contents = yield _this6.getModuleContents(refresh);
      _this6.contentsMap = _services_book__WEBPACK_IMPORTED_MODULE_14__.AddonModBook.getContentsMap(contents);
      _this6.chapters = _services_book__WEBPACK_IMPORTED_MODULE_14__.AddonModBook.getTocList(contents);
    }).apply(this, arguments);
  }
  /**
   * Get module contents.
   *
   * @param refresh Whether we're refreshing data.
   * @returns Module contents.
   */
  getModuleContents() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false) {
      if (!_this7.module) {
        return [];
      }
      const ignoreCache = refresh && _services_network__WEBPACK_IMPORTED_MODULE_9__.CoreNetwork.isOnline();
      try {
        return yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getModuleContents(_this7.module, _this7.courseId, undefined, false, ignoreCache);
      } catch (error) {
        // Error loading contents. If we ignored cache, try to get the cached value.
        if (ignoreCache && !_this7.module.contents) {
          return yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getModuleContents(_this7.module);
        } else if (!_this7.module.contents) {
          // Not able to load contents, throw the error.
          throw error;
        }
        return _this7.module.contents;
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  loadItems() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const newChapters = yield Promise.all(_this8.chapters.map(/*#__PURE__*/function () {
          var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (chapter) {
            const content = yield _services_book__WEBPACK_IMPORTED_MODULE_14__.AddonModBook.getChapterContent(_this8.contentsMap, chapter.id, _this8.cmId);
            return {
              id: chapter.id,
              content,
              tags: _this8.tagsEnabled ? _this8.contentsMap[chapter.id].tags : []
            };
          });
          return function (_x) {
            return _ref.apply(this, arguments);
          };
        }()));
        return newChapters;
      } catch (error) {
        if (!_services_error_helper__WEBPACK_IMPORTED_MODULE_11__.CoreErrorHelper.getErrorMessageFromError(error)) {
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_2__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.mod_book.errorchapter'));
        }
        throw error;
      }
    })();
  }
  /**
   * Perform the invalidate content function.
   *
   * @returns Resolved when done.
   */
  invalidateContent() {
    return _services_book__WEBPACK_IMPORTED_MODULE_14__.AddonModBook.invalidateContent(this.cmId, this.courseId);
  }
}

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

/***/ 42022
/*!************************************************************!*\
  !*** ./src/core/classes/items-management/items-manager.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreItemsManager: () => (/* binding */ CoreItemsManager)
/* harmony export */ });
/* harmony import */ var _classes_errors_silenterror__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @classes/errors/silenterror */ 29306);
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
 * Helper to manage a collection of items in a page.
 */
class CoreItemsManager {
  constructor(source) {
    this.itemsMap = null;
    this.selectedItem = null;
    this.listeners = [];
    this.setSource(source);
  }
  /**
   * Get source.
   *
   * @returns Source.
   */
  getSource() {
    if (!this.source) {
      throw new _classes_errors_silenterror__WEBPACK_IMPORTED_MODULE_0__.CoreSilentError('Source is missing from items manager');
    }
    return this.source.instance;
  }
  /**
   * Set source.
   *
   * @param newSource New source.
   */
  setSource(newSource) {
    if (this.source) {
      this.source.unsubscribe();
      delete this.source;
      this.onSourceReset();
    }
    if (newSource) {
      this.source = {
        instance: newSource,
        unsubscribe: newSource.addListener({
          onItemsUpdated: items => this.onSourceItemsUpdated(items),
          onReset: () => this.onSourceReset()
        })
      };
      const items = newSource.getItems();
      if (items) {
        this.onSourceItemsUpdated(items);
      }
    }
  }
  /**
   * Process page destroyed operations.
   */
  destroy() {
    this.setSource(null);
  }
  /**
   * Get selected item.
   *
   * @returns Selected item, null if none.
   */
  getSelectedItem() {
    return this.selectedItem;
  }
  /**
   * Set selected item.
   *
   * @param item Item, null if none.
   */
  setSelectedItem(item) {
    if (item === this.selectedItem) {
      return;
    }
    this.selectedItem = item;
    this.listeners.forEach(listener => listener.onSelectedItemUpdated?.call(listener, item));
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
   * Called when source items have been updated.
   *
   * @param items New items.
   */
  onSourceItemsUpdated(items) {
    this.itemsMap = items.reduce((map, item) => {
      map[this.getItemId(item)] = item;
      return map;
    }, {});
  }
  /**
   * Called when source has been updated.
   */
  onSourceReset() {
    this.itemsMap = null;
    this.selectedItem = null;
  }
  /**
   * Get item by ID.
   *
   * @param id ID
   * @returns Item, null if not found.
   */
  getItemById(id) {
    return this.itemsMap?.[id] ?? null;
  }
}

/***/ },

/***/ 1602
/*!********************************************************************************!*\
  !*** ./src/core/classes/items-management/swipe-slides-items-manager-source.ts ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSwipeSlidesItemsManagerSource: () => (/* binding */ CoreSwipeSlidesItemsManagerSource)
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
 * Items collection source data for "swipe slides".
 */
class CoreSwipeSlidesItemsManagerSource extends _items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreItemsManagerSource {
  constructor(initialItem) {
    super();
    this.initialItem = initialItem;
  }
  /**
   * @inheritdoc
   */
  load() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const items = yield _this.loadItems();
      _this.setItems(items);
    })();
  }
  /**
   * Get a certain item.
   *
   * @param id Item ID.
   * @returns Item, null if not found.
   */
  getItem(id) {
    const index = this.getItemIndexById(id);
    return this.items?.[index] ?? null;
  }
  /**
   * Get a certain item index.
   *
   * @param item Item.
   * @returns Item index, -1 if not found.
   */
  getItemIndex(item) {
    return this.getItemIndexById(this.getItemId(item));
  }
  /**
   * Get a certain item index.
   *
   * @param id Item ID.
   * @returns Item index, -1 if not found.
   */
  getItemIndexById(id) {
    const index = this.items?.findIndex(listItem => id === this.getItemId(listItem));
    return index ?? -1;
  }
  /**
   * Get initial item index.
   *
   * @returns Initial item index.
   */
  getInitialItemIndex() {
    if (!this.initialItem) {
      return 0;
    }
    return this.getItemIndex(this.initialItem);
  }
}

/***/ },

/***/ 62198
/*!*************************************************************************!*\
  !*** ./src/core/classes/items-management/swipe-slides-items-manager.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSwipeSlidesItemsManager: () => (/* binding */ CoreSwipeSlidesItemsManager)
/* harmony export */ });
/* harmony import */ var _items_manager__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./items-manager */ 42022);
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
 * Helper class to manage items for core-swipe-slides.
 */
class CoreSwipeSlidesItemsManager extends _items_manager__WEBPACK_IMPORTED_MODULE_0__.CoreItemsManager {
  /**
   * @inheritdoc
   */
  getItemId(item) {
    return this.getSource().getItemId(item);
  }
}

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_book_pages_contents_contents_ts.js.map