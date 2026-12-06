"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_user_pages_participants_participants_ts"],{

/***/ 40974
/*!*******************************************************************!*\
  !*** ./src/core/features/user/pages/participants/participants.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreUserParticipantsPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../components/split-view/split-view */ 29492);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_user_classes_participants_source__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/user/classes/participants-source */ 32379);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_keyboard__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/keyboard */ 8426);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../search/components/search-box/search-box */ 75357);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _pipes_time_ago__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../pipes/time-ago */ 93453);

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

























const _forTrack0 = ($index, $item) => $item.id;
function CoreUserParticipantsPage_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](0, "core-empty-box", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 1, "core.user.noparticipants"));
  }
}
function CoreUserParticipantsPage_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](0, "core-empty-box", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 2, "core.noresults"));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵattribute"]("role", ctx_r0.searchQuery ? "alert" : null);
  }
}
function CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "coreTimeAgo");
  }
  if (rf & 2) {
    const participant_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 1, participant_r3.lastcourseaccess), " ");
  }
}
function CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 1, "core.never"), " ");
  }
}
function CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "p")(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](4, CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_2_Conditional_4_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](5, CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_2_Conditional_5_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const participant_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](3, 3, "core.user.lastcourseaccess"), ": ");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](participant_r3.lastcourseaccess ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](!participant_r3.lastcourseaccess ? 5 : -1);
  }
}
function CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "coreTimeAgo");
  }
  if (rf & 2) {
    const participant_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 1, participant_r3.lastaccess), " ");
  }
}
function CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 1, "core.never"), " ");
  }
}
function CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "p")(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](4, CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_3_Conditional_4_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](5, CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_3_Conditional_5_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const participant_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](3, 3, "core.lastaccess"), ": ");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](participant_r3.lastaccess ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](!participant_r3.lastaccess ? 5 : -1);
  }
}
function CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](2, CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_2_Template, 6, 5, "p")(3, CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Conditional_3_Template, 6, 5, "p");
  }
  if (rf & 2) {
    const participant_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](participant_r3.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"]("lastcourseaccess" in participant_r3 && participant_r3.lastcourseaccess !== undefined ? 2 : participant_r3.lastaccess !== undefined ? 3 : -1);
  }
}
function CoreUserParticipantsPage_Conditional_9_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](1, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const participant_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("text", participant_r3.fullname)("highlight", ctx_r0.searchQuery)("filter", false);
  }
}
function CoreUserParticipantsPage_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function CoreUserParticipantsPage_Conditional_9_For_2_Template_ion_item_click_0_listener() {
      const participant_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵresetView"](ctx_r0.participants.select(participant_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](1, "core-user-avatar", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](3, CoreUserParticipantsPage_Conditional_9_For_2_Conditional_3_Template, 4, 2)(4, CoreUserParticipantsPage_Conditional_9_For_2_Conditional_4_Template, 2, 3, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const participant_r3 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵattribute"]("aria-current", ctx_r0.participants.getItemAriaCurrent(participant_r3))("aria-label", participant_r3.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("user", participant_r3)("linkProfile", false)("checkOnline", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](!ctx_r0.searchQuery ? 3 : 4);
  }
}
function CoreUserParticipantsPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrepeaterCreate"](1, CoreUserParticipantsPage_Conditional_9_For_2_Template, 5, 7, "ion-item", 7, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrepeater"](ctx_r0.participants.items);
  }
}
/**
 * Page that displays the list of course participants.
 */
class CoreUserParticipantsPage {
  constructor() {
    this.searchQuery = null;
    this.searchInProgress = false;
    this.searchEnabled = false;
    this.fetchMoreParticipantsFailed = false;
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent);
    try {
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      this.participants = new CoreUserParticipantsManager(_classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_8__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_features_user_classes_participants_source__WEBPACK_IMPORTED_MODULE_7__.CoreUserParticipantsSource, [this.courseId]), CoreUserParticipantsPage);
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.back();
      return;
    }
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.searchEnabled = _features_user_services_user__WEBPACK_IMPORTED_MODULE_5__.CoreUser.canSearchParticipantsInSite();
    })();
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.fetchInitialParticipants();
      yield _this2.participants.start(_this2.splitView());
    })();
  }
  /**
   * @inheritdoc
   */
  ionViewDidEnter() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this3.participants.start();
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.participants.destroy();
  }
  /**
   * Clear search.
   */
  clearSearch() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this4.searchQuery === null) {
        // Nothing to clear.
        return;
      }
      const newSource = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_8__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_features_user_classes_participants_source__WEBPACK_IMPORTED_MODULE_7__.CoreUserParticipantsSource, [_this4.courseId]);
      _this4.searchQuery = null;
      _this4.searchInProgress = false;
      _this4.participants.setSource(newSource);
      yield _this4.fetchInitialParticipants();
    })();
  }
  /**
   * Start a new search.
   *
   * @param query Text to search for.
   */
  search(query) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (query.trim() === '') {
        _this5.clearSearch();
        return;
      }
      _static_keyboard__WEBPACK_IMPORTED_MODULE_11__.CoreKeyboard.close();
      const newSource = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_8__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_features_user_classes_participants_source__WEBPACK_IMPORTED_MODULE_7__.CoreUserParticipantsSource, [_this5.courseId, query]);
      _this5.searchInProgress = true;
      _this5.searchQuery = query;
      _this5.participants.setSource(newSource);
      yield _this5.fetchInitialParticipants();
      _this5.searchInProgress = false;
    })();
  }
  /**
   * Refresh participants.
   *
   * @param refresher Refresher.
   */
  refreshParticipants(refresher) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_features_user_services_user__WEBPACK_IMPORTED_MODULE_5__.CoreUser.invalidateParticipantsList(_this6.courseId));
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_this6.fetchParticipants(true));
      refresher?.complete();
    })();
  }
  /**
   * Load a new batch of participants.
   *
   * @param complete Completion callback.
   */
  fetchMoreParticipants(complete) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this7.fetchParticipants(false);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error, {
          default: 'Error loading more participants'
        });
        _this7.fetchMoreParticipantsFailed = true;
      }
      complete();
    })();
  }
  /**
   * Obtain the initial batch of participants.
   */
  fetchInitialParticipants() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this8.fetchParticipants(true);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error, {
          default: 'Error loading participants'
        });
        _this8.participants.reset();
      }
    })();
  }
  /**
   * Update the list of participants.
   *
   * @param reload Whether to reload the list or load the next page.
   */
  fetchParticipants(reload) {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (reload) {
        yield _this9.participants.reload();
      } else {
        yield _this9.participants.load();
      }
      _this9.fetchMoreParticipantsFailed = false;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreUserParticipantsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreUserParticipantsPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineComponent"]({
    type: CoreUserParticipantsPage,
    selectors: [["page-core-user-participants"]],
    viewQuery: function CoreUserParticipantsPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵqueryAdvance"]();
      }
    },
    decls: 11,
    vars: 11,
    consts: [["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["autocorrect", "off", "searchArea", "CoreUserParticipants", 3, "searchTextChange", "disabled", "spellcheck"], ["placeholderType", "listwithavatar", "placeholderHeight", "44px", "placeholderWidth", "44px", 3, "hideUntil"], ["icon", "far-user", 3, "message"], ["icon", "fas-magnifying-glass", 3, "message"], [3, "action", "enabled", "error"], ["button", "", 1, "ion-text-wrap", 3, "detail"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["slot", "start", 3, "user", "linkProfile", "checkOnline"], [1, "item-heading"], [3, "text", "highlight", "filter"]],
    template: function CoreUserParticipantsPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-content")(1, "core-split-view")(2, "ion-refresher", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("ionRefresh", function CoreUserParticipantsPage_Template_ion_refresher_ionRefresh_2_listener($event) {
          return ctx.refreshParticipants($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](3, "ion-refresher-content", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](5, "core-search-box", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("searchTextChange", function CoreUserParticipantsPage_Template_core_search_box_searchTextChange_5_listener($event) {
          return ctx.search($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "core-loading", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](7, CoreUserParticipantsPage_Conditional_7_Template, 2, 3, "core-empty-box", 4)(8, CoreUserParticipantsPage_Conditional_8_Template, 2, 4, "core-empty-box", 5)(9, CoreUserParticipantsPage_Conditional_9_Template, 3, 0, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](10, "core-infinite-loading", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("action", function CoreUserParticipantsPage_Template_core_infinite_loading_action_10_listener($event) {
          return ctx.fetchMoreParticipants($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", !ctx.participants.loaded || ctx.searchInProgress);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](4, 9, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", ctx.searchInProgress)("spellcheck", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("hideUntil", ctx.participants.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx.participants.empty && !ctx.searchInProgress && !ctx.searchQuery ? 7 : ctx.participants.empty && !ctx.searchInProgress && ctx.searchQuery ? 8 : !ctx.participants.empty ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("enabled", ctx.participants.loaded && !ctx.participants.completed)("error", ctx.fetchMoreParticipantsFailed);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_13__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonRefresherContent, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_18__.CoreEmptyBoxComponent, _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_19__.CoreInfiniteLoadingComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_20__.CoreLoadingComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent, _components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_21__.CoreUserAvatarComponent, _directives_format_text__WEBPACK_IMPORTED_MODULE_22__.CoreFormatTextDirective, _directives_content__WEBPACK_IMPORTED_MODULE_23__.CoreContentDirective, _search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_14__.CoreSearchBoxComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__.TranslatePipe, _pipes_time_ago__WEBPACK_IMPORTED_MODULE_25__.CoreTimeAgoPipe],
    encapsulation: 2
  })))();
}
/**
 * Helper to manage the list of participants.
 */
_staticBlock();
class CoreUserParticipantsManager extends _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_3__.CoreListItemsManager {
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_features_user_services_user__WEBPACK_IMPORTED_MODULE_5__.CoreUser.logParticipantsView(_this0.getSource().courseId));
      _services_analytics__WEBPACK_IMPORTED_MODULE_9__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_9__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'core_user_view_user_list',
        name: _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('core.user.participants'),
        data: {
          courseid: _this0.getSource().courseId,
          category: 'user'
        },
        url: `/user/index.php?id=${_this0.getSource().courseId}`
      });
    })();
  }
}

/***/ }

}]);
//# sourceMappingURL=src_core_features_user_pages_participants_participants_ts.js.map