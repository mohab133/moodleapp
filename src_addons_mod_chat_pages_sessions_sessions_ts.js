"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_chat_pages_sessions_sessions_ts"],{

/***/ 69375
/*!*************************************************************!*\
  !*** ./src/addons/mod/chat/classes/chat-sessions-source.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModChatSessionsSource: () => (/* binding */ AddonModChatSessionsSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_chat__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../services/chat */ 35853);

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
 * Provides a collection of sessions.
 */
class AddonModChatSessionsSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  constructor(courseId, chatId, cmId) {
    super();
    this.showAll = false;
    this.groupId = 0;
    this.courseId = courseId;
    this.chatId = chatId;
    this.cmId = cmId;
  }
  /**
   * Invalidate chat cache.
   */
  invalidateCache() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__.CorePromiseUtils.allPromisesIgnoringErrors([_services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.invalidateActivityGroupInfo(_this.cmId), _services_chat__WEBPACK_IMPORTED_MODULE_6__.AddonModChat.invalidateSessions(_this.chatId, _this.groupId, _this.showAll)]);
    })();
  }
  /**
   * @inheritdoc
   */
  loadPageItems() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.getActivityGroupInfo(_this2.cmId, false);
      _this2.groupId = _services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.validateGroupId(_this2.groupId, _this2.groupInfo);
      const sessions = yield _services_chat__WEBPACK_IMPORTED_MODULE_6__.AddonModChat.getSessions(_this2.chatId, _this2.groupId, _this2.showAll, {
        cmId: _this2.cmId
      });
      // Fetch user profiles.
      const promises = [];
      const formattedSessions = sessions.map(session => {
        session.duration = session.sessionend - session.sessionstart;
        session.sessionusers.forEach(sessionUser => {
          // The WS does not return the user name, fetch user profile.
          promises.push(_this2.loadUserFullname(sessionUser));
        });
        // If session has more than 4 users we display a "Show more" link.
        session.allsessionusers = session.sessionusers;
        if (session.sessionusers.length > 4) {
          session.sessionusers = session.allsessionusers.slice(0, 3);
        }
        return session;
      });
      yield Promise.all(promises);
      return {
        items: formattedSessions
      };
    })();
  }
  /**
   * @inheritdoc
   */
  getItemPath(session) {
    return `${session.sessionstart}/${session.sessionend}`;
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams() {
    return {
      chatId: this.chatId,
      groupId: this.groupId
    };
  }
  /**
   * Load the fullname of a user.
   *
   * @param sessionUser User object.
   * @returns Promise resolved when done.
   */
  loadUserFullname(sessionUser) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (sessionUser.userfullname) {
        return;
      }
      try {
        const user = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_2__.CoreUser.getProfile(sessionUser.userid, _this3.courseId, true);
        sessionUser.userfullname = user.fullname;
      } catch {
        // Error getting profile, most probably the user is deleted.
        sessionUser.userfullname = `${_singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.deleteduser')} ${sessionUser.userid}`;
      }
    })();
  }
}

/***/ },

/***/ 69830
/*!********************************************************!*\
  !*** ./src/addons/mod/chat/pages/sessions/sessions.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModChatSessionsPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../core/components/split-view/split-view */ 29492);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _classes_chat_sessions_source__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../classes/chat-sessions-source */ 69375);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _addons_mod_chat_services_chat__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @addons/mod/chat/services/chat */ 35853);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_duration__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/pipes/duration */ 49780);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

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



























function AddonModChatSessionsPage_ion_card_20_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "coreDuration");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const session_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, session_r2.duration));
  }
}
function AddonModChatSessionsPage_ion_card_20_ion_item_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const user_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"]("( ", user_r4.messagecount, " )");
  }
}
function AddonModChatSessionsPage_ion_card_20_ion_item_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-item")(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](3, AddonModChatSessionsPage_ion_card_20_ion_item_8_Conditional_3_Template, 2, 1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const user_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", user_r4.userfullname, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](user_r4.messagecount ? 3 : -1);
  }
}
function AddonModChatSessionsPage_ion_card_20_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function AddonModChatSessionsPage_ion_card_20_Conditional_9_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r5);
      const session_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵresetView"](ctx_r2.showMoreUsers(session_r2, $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, "core.showmore"), " ");
  }
}
function AddonModChatSessionsPage_ion_card_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-card", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function AddonModChatSessionsPage_ion_card_20_Template_ion_card_click_0_listener() {
      const session_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵresetView"](ctx_r2.sessions.select(session_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "ion-item", 6)(2, "ion-label")(3, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](5, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](6, AddonModChatSessionsPage_ion_card_20_Conditional_6_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](7, "ion-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](8, AddonModChatSessionsPage_ion_card_20_ion_item_8_Template, 4, 2, "ion-item", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](9, AddonModChatSessionsPage_ion_card_20_Conditional_9_Template, 3, 3, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const session_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵclassProp"]("addon-mod-chat-session-show-more", session_r2.sessionusers.length < session_r2.allsessionusers.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵattribute"]("aria-current", ctx_r2.sessions.getItemAriaCurrent(session_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](5, 7, session_r2.sessionstart * 1000));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](session_r2.duration ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngForOf", session_r2.sessionusers);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](session_r2.sessionusers.length < session_r2.allsessionusers.length ? 9 : -1);
  }
}
function AddonModChatSessionsPage_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](0, "core-empty-box", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 1, "addon.mod_chat.nosessionsfound"));
  }
}
/**
 * Page that displays list of chat sessions.
 */
class AddonModChatSessionsPage {
  constructor() {
    var _this = this;
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent);
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const source = _this.sessions.getSource();
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_11__.CorePromiseUtils.ignoreErrors(_addons_mod_chat_services_chat__WEBPACK_IMPORTED_MODULE_10__.AddonModChat.logViewSessions(_this.sessions.getSource().cmId));
      _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'mod_chat_view_sessions',
        name: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.mod_chat.chatreport'),
        data: {
          chatid: source.chatId,
          category: 'chat'
        },
        url: `/mod/chat/report.php?id=${source.cmId}`
      });
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    try {
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      const chatId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRequiredRouteNumberParam('chatId');
      const cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRequiredRouteNumberParam('cmId');
      const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_classes_chat_sessions_source__WEBPACK_IMPORTED_MODULE_6__.AddonModChatSessionsSource, [this.courseId, chatId, cmId]);
      this.sessions = new _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_2__.CoreListItemsManager(source, AddonModChatSessionsPage);
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.back();
      return;
    }
  }
  get groupId() {
    return this.sessions.getSource().groupId;
  }
  set groupId(value) {
    this.sessions.getSource().groupId = value;
  }
  get showAll() {
    return this.sessions.getSource().showAll;
  }
  set showAll(value) {
    this.sessions.getSource().showAll = value;
  }
  get groupInfo() {
    return this.sessions.getSource().groupInfo;
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.fetchSessions();
      _this2.sessions.start(_this2.splitView());
    })();
  }
  /**
   * Fetch chat sessions.
   */
  fetchSessions() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this3.sessions.load();
        _this3.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.errorloadingcontent')
        });
      }
    })();
  }
  /**
   * Reload chat sessions.
   */
  reloadSessions() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_12__.CoreLoadings.show();
      try {
        yield _this4.sessions.reload();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.errorloadingcontent')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Refresh chat sessions.
   *
   * @param refresher Refresher.
   */
  refreshSessions(refresher) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this5.sessions.getSource().setDirty(true);
        yield _this5.sessions.getSource().invalidateCache();
        yield _this5.fetchSessions();
      } finally {
        refresher.complete();
      }
    })();
  }
  /**
   * Show more session users.
   *
   * @param session Chat session.
   * @param event The event.
   */
  showMoreUsers(session, event) {
    if (session.allsessionusers) {
      session.sessionusers = session.allsessionusers;
    }
    event.stopPropagation();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.sessions.destroy();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModChatSessionsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModChatSessionsPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineComponent"]({
    type: AddonModChatSessionsPage,
    selectors: [["page-addon-mod-chat-sessions"]],
    viewQuery: function AddonModChatSessionsPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵqueryAdvance"]();
      }
    },
    decls: 22,
    vars: 21,
    consts: [["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [3, "selectedChange", "groupInfo", "selected", "courseId"], [1, "ion-text-wrap"], [3, "ngModelChange", "ionChange", "ngModel"], ["button", "", 3, "addon-mod-chat-session-show-more", "click", 4, "ngFor", "ngForOf"], ["icon", "far-comments", 3, "message"], ["button", "", 3, "click"], [1, "item-heading"], [4, "ngFor", "ngForOf"], ["fill", "clear", "expand", "block"], ["fill", "clear", "expand", "block", 3, "click"]],
    template: function AddonModChatSessionsPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](9, "ion-content")(10, "core-split-view")(11, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("ionRefresh", function AddonModChatSessionsPage_Template_ion_refresher_ionRefresh_11_listener($event) {
          return ctx.refreshSessions($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](12, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](14, "core-loading", 4)(15, "core-group-selector", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayListener"]("selectedChange", function AddonModChatSessionsPage_Template_core_group_selector_selectedChange_15_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayBindingSet"](ctx.groupId, $event) || (ctx.groupId = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("selectedChange", function AddonModChatSessionsPage_Template_core_group_selector_selectedChange_15_listener() {
          return ctx.reloadSessions();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](16, "ion-item", 6)(17, "ion-toggle", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayListener"]("ngModelChange", function AddonModChatSessionsPage_Template_ion_toggle_ngModelChange_17_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayBindingSet"](ctx.showAll, $event) || (ctx.showAll = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("ionChange", function AddonModChatSessionsPage_Template_ion_toggle_ionChange_17_listener() {
          return ctx.reloadSessions();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](18);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](19, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](20, AddonModChatSessionsPage_ion_card_20_Template, 10, 9, "ion-card", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](21, AddonModChatSessionsPage_Conditional_21_Template, 2, 3, "core-empty-box", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](4, 13, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](8, 15, "addon.mod_chat.chatreport"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", !ctx.sessions.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](13, 17, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("hideUntil", ctx.sessions.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("groupInfo", ctx.groupInfo);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayProperty"]("selected", ctx.groupId);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayProperty"]("ngModel", ctx.showAll);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](19, 19, "addon.mod_chat.showincompletesessions"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngForOf", ctx.sessions.items);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx.sessions.empty ? 21 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_14__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_17__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_18__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_18__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonCardContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonBackButton, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_20__.CoreEmptyBoxComponent, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_21__.CoreGroupSelectorComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_22__.CoreLoadingComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent, _core_directives_content__WEBPACK_IMPORTED_MODULE_23__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_24__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__.TranslatePipe, _core_pipes_duration__WEBPACK_IMPORTED_MODULE_26__.CoreDurationPipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_27__.CoreFormatDatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_chat_pages_sessions_sessions_ts.js.map