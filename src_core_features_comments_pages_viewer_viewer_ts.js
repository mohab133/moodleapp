"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_comments_pages_viewer_viewer_ts"],{

/***/ 68379
/*!***********************************************************!*\
  !*** ./src/core/features/comments/pages/viewer/viewer.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreCommentsViewerPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/comments/services/comments */ 54638);
/* harmony import */ var _features_comments_services_comments_sync__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/comments/services/comments-sync */ 63540);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_comments_services_comments_offline__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @features/comments/services/comments-offline */ 62152);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _core_utils_dayjs__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @/core/utils/dayjs */ 94339);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _features_comments_constants__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @features/comments/constants */ 3716);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _addons_mod_assign_submission_comments_constants__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @addons/mod/assign/submission/comments/constants */ 67636);
/* harmony import */ var _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @features/courses/services/courses */ 66110);
/* harmony import */ var _static_keyboard__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @static/keyboard */ 8426);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../components/context-menu/context-menu */ 94822);
/* harmony import */ var _components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_message_message__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../components/message/message */ 28042);
/* harmony import */ var _components_send_message_form_send_message_form__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../components/send-message-form/send-message-form */ 85122);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _pipes_format_date__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ../../../../pipes/format-date */ 59528);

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
function CoreCommentsViewerPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](1, "core-format-text", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("text", ctx_r0.title)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.instanceId)("courseId", ctx_r0.courseId);
  }
}
function CoreCommentsViewerPage_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "ion-icon", 16);
  }
}
function CoreCommentsViewerPage_Conditional_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "ion-icon", 17);
  }
}
function CoreCommentsViewerPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("click", function CoreCommentsViewerPage_Conditional_11_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.toggleDelete());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](2, CoreCommentsViewerPage_Conditional_11_Conditional_2_Template, 1, 0, "ion-icon", 16)(3, CoreCommentsViewerPage_Conditional_11_Conditional_3_Template, 1, 0, "ion-icon", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](1, 2, "core.toggledelete"));
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](!ctx_r0.showDelete ? 2 : 3);
  }
}
function CoreCommentsViewerPage_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "core-empty-box", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](1, 1, "core.comments.nocomments"));
  }
}
function CoreCommentsViewerPage_ng_container_25_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const comment_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind2"](2, 1, comment_r4.timecreated * 1000, "strftimedayshort"), " ");
  }
}
function CoreCommentsViewerPage_ng_container_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](1, CoreCommentsViewerPage_ng_container_25_Conditional_1_Template, 3, 4, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](2, "core-message", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("onDeleteMessage", function CoreCommentsViewerPage_ng_container_25_Template_core_message_onDeleteMessage_2_listener() {
      const comment_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.deleteComment(comment_r4));
    })("onUndoDeleteMessage", function CoreCommentsViewerPage_ng_container_25_Template_core_message_onUndoDeleteMessage_2_listener() {
      const comment_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.undoDeleteComment(comment_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const comment_r4 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](comment_r4.showDate ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("message", comment_r4)("text", comment_r4.content)("time", comment_r4.timecreated * 1000)("user", comment_r4)("showDelete", ctx_r0.showDelete)("contextLevel", ctx_r0.contextLevel)("instanceId", ctx_r0.instanceId)("courseId", ctx_r0.courseId);
  }
}
function CoreCommentsViewerPage_Conditional_26_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "div")(1, "core-message", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("onDeleteMessage", function CoreCommentsViewerPage_Conditional_26_Conditional_6_Template_core_message_onDeleteMessage_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.deleteComment(ctx_r0.offlineComment));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("message", ctx_r0.offlineComment)("text", ctx_r0.offlineComment.content)("user", ctx_r0.offlineComment)("showDelete", ctx_r0.showDelete)("contextLevel", ctx_r0.contextLevel)("instanceId", ctx_r0.instanceId)("courseId", ctx_r0.courseId);
  }
}
function CoreCommentsViewerPage_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-badge", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](1, "ion-icon", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](4, "lowercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](6, CoreCommentsViewerPage_Conditional_26_Conditional_6_Template, 2, 7, "div");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind2"](5, 6, "core.thereisdatatosync", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpureFunction1"](9, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](4, 4, _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](3, 2, "core.comments.comments")))), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.offlineComment ? 6 : -1);
  }
}
function CoreCommentsViewerPage_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-footer", 13)(1, "ion-toolbar")(2, "core-send-message-form", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("onSubmit", function CoreCommentsViewerPage_Conditional_27_Template_core_send_message_form_onSubmit_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.addComment($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("sendDisabled", ctx_r0.sending)("message", ctx_r0.newComment)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](3, 3, "core.comments.addcomment"));
  }
}
/**
 * Page that displays comments.
 */
class CoreCommentsViewerPage {
  constructor() {
    this.content = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonContent);
    this.comments = [];
    this.commentsLoaded = false;
    this.itemId = 0;
    this.area = '';
    this.page = 0;
    this.canLoadMore = false;
    this.loadMoreError = false;
    this.canAddComments = false;
    this.canDeleteComments = false;
    this.showDelete = false;
    this.hasOffline = false;
    this.refreshIcon = "spinner" /* CoreRefreshIcon.LOADING */;
    this.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
    this.sending = false;
    this.newComment = '';
    this.isOnline = _services_network__WEBPACK_IMPORTED_MODULE_18__.CoreNetwork.onlineSignal;
    this.addDeleteCommentsAvailable = false;
    this.viewDestroyed = false;
    this.scrollBottom = true;
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute);
    this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteUserId();
    // Refresh data if comments are synchronized automatically.
    this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_features_comments_constants__WEBPACK_IMPORTED_MODULE_22__.CORE_COMMENTS_AUTO_SYNCED, data => {
      if (data.contextLevel === this.contextLevel && data.instanceId === this.instanceId && data.componentName === this.componentName && data.itemId === this.itemId && data.area === this.area) {
        // Show the sync warnings.
        this.showSyncWarnings(data.warnings);
        // Refresh the data.
        this.commentsLoaded = false;
        this.refreshIcon = "spinner" /* CoreRefreshIcon.LOADING */;
        this.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
        this.page = 0;
        this.comments = [];
        this.fetchComments(false);
      }
    }, _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId());
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.effect)(() => {
      const shown = _static_keyboard__WEBPACK_IMPORTED_MODULE_29__.CoreKeyboard.keyboardShownSignal();
      /// Force when opening.
      this.scrollToBottom(shown);
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.contextLevel = _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.getRequiredRouteParam('contextLevel');
        _this.instanceId = _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.getRequiredRouteNumberParam('instanceId');
        _this.componentName = _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.getRequiredRouteParam('componentName');
        _this.itemId = _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.getRequiredRouteNumberParam('itemId');
        _this.area = _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.getRouteParam('area') || '';
        _this.title = _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.getRouteParam('title');
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.getRouteNumberParam('courseId');
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.back();
        return;
      }
      // Is implicit the user can delete if he can add.
      _this.addDeleteCommentsAvailable = yield _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_7__.CoreComments.isAddCommentsAvailable();
      _this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteUserId();
      _this.commentsLoaded = false;
      yield _this.fetchComments(true);
    })();
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.scrollElement = yield _this2.content().getScrollElement();
    })();
  }
  /**
   * Fetches the comments.
   *
   * @param sync When to resync comments.
   * @param showErrors When to display errors or not.
   */
  fetchComments(_x) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync, showErrors = false) {
      _this3.loadMoreError = false;
      if (sync) {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__.CorePromiseUtils.ignoreErrors(_this3.syncComments(showErrors));
      }
      if (!_this3.title) {
        try {
          if (_this3.contextLevel === "system" /* ContextLevel.SYSTEM */) {
            _this3.title = yield _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getRequiredCurrentSite().getSiteName();
          } else if (_this3.contextLevel === "course" /* ContextLevel.COURSE */) {
            const course = yield _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_28__.CoreCourses.getCourseByField('id', _this3.instanceId);
            _this3.title = course.fullname;
          }
        } catch {
          // Ignore errors.
        }
      }
      _this3.scrollBottom = _static_dom__WEBPACK_IMPORTED_MODULE_25__.CoreDom.scrollIsBottom(_this3.scrollElement, 5);
      try {
        // Get comments data.
        const commentsResponse = yield _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_7__.CoreComments.getComments(_this3.contextLevel, _this3.instanceId, _this3.componentName, _this3.itemId, _this3.area, _this3.page);
        _this3.canAddComments = _this3.addDeleteCommentsAvailable && !!commentsResponse.canpost;
        let comments = commentsResponse.comments.sort((a, b) => a.timecreated - b.timecreated);
        if (commentsResponse.count !== undefined) {
          _this3.canLoadMore = _this3.comments.length + comments.length < commentsResponse.count;
        } else {
          // Old style.
          _this3.canLoadMore = commentsResponse.comments.length > 0 && commentsResponse.comments.length >= _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_7__.CoreCommentsProvider.pageSize;
        }
        comments = yield Promise.all(comments.map(comment => _this3.loadCommentProfile(comment)));
        _this3.comments = comments.concat(_this3.comments);
        _this3.comments.forEach((comment, index) => _this3.calculateCommentData(comment, _this3.comments[index - 1]));
        yield _this3.loadOfflineData();
        _this3.calculateCanDelete();
      } catch (error) {
        _this3.loadMoreError = true; // Set to prevent infinite calls with infinite-loading.
        if (error && _this3.componentName === _addons_mod_assign_submission_comments_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_ASSIGN_COMMENTS_COMPONENT_NAME) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.show({
            header: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.notice'),
            message: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.comments.commentsnotworking')
          });
        } else {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error, {
            default: `${_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.error')}: get_comments`
          });
        }
      } finally {
        _this3.commentsLoaded = true;
        _this3.refreshIcon = "fas-rotate-right" /* CoreRefreshIcon.REFRESH */;
        _this3.syncIcon = "fas-rotate" /* CoreSyncIcon.SYNC */;
        _this3.scrollToBottom(_this3.page === 0);
      }
    }).apply(this, arguments);
  }
  /**
   * Calculate some comment data.
   *
   * @param comment Comment.
   * @param prevComment Previous comment.
   */
  calculateCommentData(comment, prevComment) {
    comment.showDate = this.showDate(comment, prevComment);
    comment.showUserData = this.showUserData(comment, prevComment);
    comment.showTail = this.showTail(comment, prevComment);
    comment.delete = comment.delete ?? false; // If this property is undefined, core-message assumes comment can be deleted.
  }
  /**
   * Function to load more commemts.
   *
   * @param infiniteComplete Infinite scroll complete function. Only used from core-infinite-loading.
   * @returns Resolved when done.
   */
  loadPrevious(infiniteComplete) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this4.page++;
      _this4.canLoadMore = false;
      try {
        yield _this4.fetchComments(true);
      } finally {
        infiniteComplete && infiniteComplete();
      }
    })();
  }
  /**
   * Refresh the comments.
   *
   * @param showErrors Whether to display errors or not.
   * @param refresher Refresher.
   * @returns Resolved when done.
   */
  refreshComments(showErrors, refresher) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this5.commentsLoaded = false;
      _this5.refreshIcon = "spinner" /* CoreRefreshIcon.LOADING */;
      _this5.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__.CorePromiseUtils.ignoreErrors(_this5.invalidateComments());
      _this5.page = 0;
      _this5.comments = [];
      try {
        yield _this5.fetchComments(true, showErrors);
      } finally {
        refresher?.complete();
      }
    })();
  }
  /**
   * Show sync warnings if any.
   *
   * @param warnings the warnings
   */
  showSyncWarnings(warnings) {
    const message = _static_text__WEBPACK_IMPORTED_MODULE_14__.CoreText.buildMessage(warnings);
    if (message) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.show({
        message
      });
    }
  }
  /**
   * Tries to synchronize comments.
   *
   * @param showErrors Whether to display errors or not.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  syncComments(showErrors) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const result = yield _features_comments_services_comments_sync__WEBPACK_IMPORTED_MODULE_8__.CoreCommentsSync.syncComments(_this6.contextLevel, _this6.instanceId, _this6.componentName, _this6.itemId, _this6.area);
        _this6.showSyncWarnings(result?.warnings || []);
      } catch (error) {
        if (showErrors) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.errorsync')
          });
        }
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_15__.CoreError(error);
      }
    })();
  }
  /**
   * Send the comment or store it offline.
   *
   * @param text Comment text to add.
   */
  addComment(text) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const loadingModal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_21__.CoreLoadings.show('core.sending', true);
      // Freeze the add comment button.
      _this7.sending = true;
      try {
        const commentsResponse = yield _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_7__.CoreComments.addComment(text, _this7.contextLevel, _this7.instanceId, _this7.componentName, _this7.itemId, _this7.area);
        if (commentsResponse) {
          _this7.invalidateComments();
          const addedComment = yield _this7.loadCommentProfile(commentsResponse);
          _this7.calculateCommentData(addedComment, _this7.comments[_this7.comments.length - 1]);
          // Add the comment to the top.
          _this7.comments = _this7.comments.concat([addedComment]);
          _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.trigger(_features_comments_constants__WEBPACK_IMPORTED_MODULE_22__.CORE_COMMENTS_COUNT_CHANGED_EVENT, {
            contextLevel: _this7.contextLevel,
            instanceId: _this7.instanceId,
            component: _this7.componentName,
            itemId: _this7.itemId,
            area: _this7.area,
            countChange: 1
          }, _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId());
          _this7.refreshInBackground();
        } else if (commentsResponse === false) {
          // Comments added in offline mode.
          // Store the text in newComment to avoid text input being empty after modifying an existing offline comment.
          _this7.newComment = text;
          yield _this7.loadOfflineData();
        }
        _this7.calculateCanDelete();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error);
      } finally {
        _this7.sending = false;
        yield loadingModal.dismiss();
        // New comments.
        _this7.scrollToBottom(true);
      }
    })();
  }
  /**
   * Delete a comment.
   *
   * @param comment Comment to delete.
   */
  deleteComment(comment) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modified = 'lastmodified' in comment ? comment.lastmodified : comment.timecreated;
      const time = _static_time__WEBPACK_IMPORTED_MODULE_17__.CoreTime.userDate(modified * 1000, 'core.strftimerecentfull');
      const deleteComment = {
        contextlevel: _this8.contextLevel,
        instanceid: _this8.instanceId,
        component: _this8.componentName,
        itemid: _this8.itemId,
        area: _this8.area,
        content: comment.content,
        id: 'id' in comment ? comment.id : undefined
      };
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.comments.deletecommentbyon', {
          $a: {
            user: comment.fullname || '',
            time: time
          }
        }));
      } catch {
        // User cancelled, nothing to do.
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_21__.CoreLoadings.show('core.sending', true);
      try {
        const deletedOnline = yield _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_7__.CoreComments.deleteComment(deleteComment);
        _this8.showDelete = false;
        if (deletedOnline && 'id' in comment) {
          const index = _this8.comments.findIndex(commentinList => commentinList.id === comment.id);
          if (index >= 0) {
            _this8.comments.splice(index, 1);
            _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.trigger(_features_comments_constants__WEBPACK_IMPORTED_MODULE_22__.CORE_COMMENTS_COUNT_CHANGED_EVENT, {
              contextLevel: _this8.contextLevel,
              instanceId: _this8.instanceId,
              component: _this8.componentName,
              itemId: _this8.itemId,
              area: _this8.area,
              countChange: -1
            }, _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId());
            _this8.refreshInBackground();
          }
        } else {
          yield _this8.loadOfflineData();
        }
        _this8.invalidateComments();
        _this8.calculateCanDelete();
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_20__.CoreToasts.show({
          message: 'core.comments.eventcommentdeleted',
          translateMessage: true,
          duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_20__.ToastDuration.LONG
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error, {
          default: 'Delete comment failed.'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Calculate whether user can delete comments.
   */
  calculateCanDelete() {
    this.canDeleteComments = this.addDeleteCommentsAvailable && (this.hasOffline || this.comments.some(comment => !!comment.delete));
  }
  /**
   * Invalidate comments.
   *
   * @returns Resolved when done.
   */
  invalidateComments() {
    return _features_comments_services_comments__WEBPACK_IMPORTED_MODULE_7__.CoreComments.invalidateCommentsData(this.contextLevel, this.instanceId, this.componentName, this.itemId, this.area);
  }
  /**
   * Loads the profile info onto the comment object.
   *
   * @param comment Comment object.
   * @returns Promise resolved with modified comment when done.
   */
  loadCommentProfile(comment) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!comment.userid) {
        return comment;
      }
      try {
        // Get the user profile image.
        const user = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_13__.CoreUser.getProfile(comment.userid, undefined, true);
        comment.profileimageurl = user.profileimageurl;
        comment.fullname = user.fullname;
      } catch {
        // Ignore errors.
      }
      return comment;
    })();
  }
  /**
   * Check if the user info should be displayed for the current message.
   * User data is only displayed if the previous message was from another user.
   *
   * @param comment Comment object.
   * @param prevComment Previous comment object.
   * @returns Whether user data should be shown.
   */
  showUserData(comment, prevComment) {
    return comment.userid !== this.currentUserId && (!prevComment || prevComment.userid !== comment.userid || !!comment.showDate);
  }
  /**
   * Check if a css tail should be shown.
   *
   * @param comment Comment object.
   * @param nextComment Previous comment object.
   * @returns Whether user data should be shown.
   */
  showTail(comment, nextComment) {
    return !nextComment || nextComment.userid !== comment.userid || !!nextComment.showDate;
  }
  /**
   * Check if the date should be displayed between messages (when the day changes at midnight for example).
   *
   * @param comment Comment object.
   * @param prevComment Previous comment object.
   * @returns True if messages are from diferent days, false othetwise.
   */
  showDate(comment, prevComment) {
    if (!prevComment) {
      return true;
    }
    // Check if day has changed.
    return !(0,_core_utils_dayjs__WEBPACK_IMPORTED_MODULE_19__.dayjs)(comment.timecreated * 1000).isSame(prevComment.timecreated * 1000, 'day');
  }
  /**
   * Load offline comments.
   *
   * @returns Promise resolved when done.
   */
  loadOfflineData() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      let hasDeletedComments = false;
      // Load the only offline comment allowed if any.
      promises.push(_features_comments_services_comments_offline__WEBPACK_IMPORTED_MODULE_16__.CoreCommentsOffline.getComment(_this9.contextLevel, _this9.instanceId, _this9.componentName, _this9.itemId, _this9.area).then(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (offlineComment) {
          _this9.offlineComment = offlineComment;
          if (!_this9.offlineComment) {
            return;
          }
          if (_this9.newComment === '') {
            _this9.newComment = _this9.offlineComment.content;
          }
          _this9.offlineComment.userid = _this9.currentUserId;
          _this9.offlineComment.pending = true;
          return;
        });
        return function (_x2) {
          return _ref.apply(this, arguments);
        };
      }()));
      // Load deleted comments offline.
      promises.push(_features_comments_services_comments_offline__WEBPACK_IMPORTED_MODULE_16__.CoreCommentsOffline.getDeletedComments(_this9.contextLevel, _this9.instanceId, _this9.componentName, _this9.itemId, _this9.area).then(deletedComments => {
        hasDeletedComments = deletedComments && deletedComments.length > 0;
        if (hasDeletedComments) {
          deletedComments.forEach(deletedComment => {
            const comment = _this9.comments.find(comment => comment.id === deletedComment.commentid);
            if (comment) {
              comment.deleted = !!deletedComment.deleted;
            }
          });
        }
        return;
      }));
      yield Promise.all(promises);
      _this9.hasOffline = !!_this9.offlineComment || hasDeletedComments;
    })();
  }
  /**
   * Restore a comment.
   *
   * @param comment Comment to delete.
   */
  undoDeleteComment(comment) {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _features_comments_services_comments_offline__WEBPACK_IMPORTED_MODULE_16__.CoreCommentsOffline.undoDeleteComment(comment.id);
      comment.deleted = false;
      _this0.showDelete = false;
    })();
  }
  /**
   * Scroll bottom when render has finished.
   *
   * @param force Whether to force scroll to bottom.
   */
  scrollToBottom() {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (force = false) {
      if (_this1.viewDestroyed) {
        return;
      }
      // Check if scroll is at bottom. If so, scroll bottom after rendering since there might be something new.
      if (!_this1.scrollBottom && !force) {
        return;
      }
      // Leave time for the view to be rendered.
      yield _static_wait__WEBPACK_IMPORTED_MODULE_24__.CoreWait.nextTicks(5);
      const content = _this1.content();
      if (!_this1.viewDestroyed && content) {
        content.scrollToBottom(0);
      }
    }).apply(this, arguments);
  }
  /**
   * Toggle delete.
   */
  toggleDelete() {
    this.showDelete = !this.showDelete;
  }
  /**
   * Refresh cached data in background.
   */
  refreshInBackground() {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__.CorePromiseUtils.ignoreErrors(_this10.invalidateComments());
      const promises = [];
      for (let i = 0; i <= _this10.page; i++) {
        promises.push(_features_comments_services_comments__WEBPACK_IMPORTED_MODULE_7__.CoreComments.getComments(_this10.contextLevel, _this10.instanceId, _this10.componentName, _this10.itemId, _this10.area, i));
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.syncObserver?.off();
    this.viewDestroyed = true;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCommentsViewerPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCommentsViewerPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵdefineComponent"]({
    type: CoreCommentsViewerPage,
    selectors: [["page-core-comments-viewer"]],
    viewQuery: function CoreCommentsViewerPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵviewQuerySignal"](ctx.content, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonContent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵqueryAdvance"]();
      }
    },
    decls: 28,
    vars: 34,
    consts: [["slot", "start"], [3, "text"], [1, "subheading"], ["slot", "end"], ["slot", "end", "fill", "clear", 3, "ariaLabel"], [3, "action", "hidden", "priority", "content", "iconAction", "closeOnClick"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], ["icon", "fas-comments", 3, "message"], ["position", "top", 3, "action", "enabled", "error"], [1, "addon-messages-discussion-container"], [4, "ngFor", "ngForOf"], ["id", "viewer-footer", 1, "footer-adjustable"], [3, "text", "contextLevel", "contextInstanceId", "courseId"], ["slot", "end", "fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-pen", "slot", "icon-only", "aria-hidden", "true"], ["name", "fas-check", "slot", "icon-only", "aria-hidden", "true"], [1, "ion-text-center", "addon-messages-date"], [3, "onDeleteMessage", "onUndoDeleteMessage", "message", "text", "time", "user", "showDelete", "contextLevel", "instanceId", "courseId"], ["color", "info", 1, "ion-text-wrap"], ["name", "fas-triangle-exclamation", "aria-hidden", "true"], [3, "onDeleteMessage", "message", "text", "user", "showDelete", "contextLevel", "instanceId", "courseId"], [3, "onSubmit", "sendDisabled", "message", "placeholder"]],
    template: function CoreCommentsViewerPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](9, CoreCommentsViewerPage_Conditional_9_Template, 2, 4, "p", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](10, "ion-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](11, CoreCommentsViewerPage_Conditional_11_Template, 4, 4, "ion-button", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](12, "core-context-menu")(13, "core-context-menu-item", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("action", function CoreCommentsViewerPage_Template_core_context_menu_item_action_13_listener() {
          return ctx.refreshComments(false);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](15, "core-context-menu-item", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("action", function CoreCommentsViewerPage_Template_core_context_menu_item_action_15_listener() {
          return ctx.refreshComments(true);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](17, "ion-content")(18, "ion-refresher", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("ionRefresh", function CoreCommentsViewerPage_Template_ion_refresher_ionRefresh_18_listener($event) {
          return ctx.refreshComments(false, $event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](19, "ion-refresher-content", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](20, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](21, "core-loading", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](22, CoreCommentsViewerPage_Conditional_22_Template, 2, 3, "core-empty-box", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](23, "core-infinite-loading", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("action", function CoreCommentsViewerPage_Template_core_infinite_loading_action_23_listener($event) {
          return ctx.loadPrevious($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](24, "ion-list", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtemplate"](25, CoreCommentsViewerPage_ng_container_25_Template, 3, 9, "ng-container", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](26, CoreCommentsViewerPage_Conditional_26_Template, 7, 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](27, CoreCommentsViewerPage_Conditional_27_Template, 4, 5, "ion-footer", 13);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](4, 24, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](8, 26, "core.comments.comments"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.title ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.canDeleteComments ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("hidden", !(ctx.commentsLoaded && !ctx.hasOffline))("priority", 100)("content", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](14, 28, "core.refresh"))("iconAction", ctx.refreshIcon)("closeOnClick", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("hidden", !(ctx.commentsLoaded && ctx.hasOffline && ctx.isOnline()))("priority", 100)("content", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](16, 30, "core.settings.synchronizenow"))("iconAction", ctx.syncIcon)("closeOnClick", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("disabled", !ctx.commentsLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](20, 32, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("hideUntil", ctx.commentsLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](!(ctx.comments == null ? null : ctx.comments.length) && !ctx.offlineComment ? 22 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("enabled", ctx.canLoadMore)("error", ctx.loadMoreError);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ngForOf", ctx.comments);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.hasOffline ? 26 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.commentsLoaded && ctx.canAddComments ? 27 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_26__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_31__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonFooter, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonBackButton, _components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_32__.CoreContextMenuComponent, _components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_33__.CoreContextMenuItemComponent, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_34__.CoreEmptyBoxComponent, _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_35__.CoreInfiniteLoadingComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_36__.CoreLoadingComponent, _components_message_message__WEBPACK_IMPORTED_MODULE_37__.CoreMessageComponent, _components_send_message_form_send_message_form__WEBPACK_IMPORTED_MODULE_38__.CoreSendMessageFormComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_39__.CoreFaIconDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_40__.CoreFormatTextDirective, _directives_content__WEBPACK_IMPORTED_MODULE_41__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_42__.CoreUpdateNonReactiveAttributesDirective, _angular_common__WEBPACK_IMPORTED_MODULE_31__.LowerCasePipe, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_43__.TranslatePipe, _pipes_format_date__WEBPACK_IMPORTED_MODULE_44__.CoreFormatDatePipe],
    styles: [".ios[_nghost-%COMP%]   ion-footer[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]:last-child, .ios   [_nghost-%COMP%]   ion-footer[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]:last-child {\n  padding-bottom: 4px;\n  min-height: 0px;\n}\n\nion-content[_ngcontent-%COMP%] {\n  --content-background: var(--background-alternative);\n  --background: var(--content-background);\n}\nion-content[_ngcontent-%COMP%]::part(scroll) {\n  padding-bottom: 0px !important;\n}\nion-content[_ngcontent-%COMP%]   core-empty-box[_ngcontent-%COMP%] {\n  --core-empty-box-icon-color: var(--dark);\n}\n\n.addon-messages-discussion-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding-bottom: 16px !important;\n  background: var(--content-background);\n}\n\n.addon-messages-date[_ngcontent-%COMP%] {\n  font-weight: normal;\n  font-size: 0.9rem;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9jb21wb25lbnRzL2Rpc2N1c3Npb24uc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUNJLG1CQUFBO0VBQ0EsZUFBQTtBQUFSOztBQUlBO0VBQ0ksbURBQUE7RUFDQSx1Q0FBQTtBQURKO0FBR0k7RUFDSSw4QkFBQTtBQURSO0FBSUk7RUFDSSx3Q0FBQTtBQUZSOztBQU1BO0VBQ0ksYUFBQTtFQUNBLHNCQUFBO0VBQ0EsK0JBQUE7RUFDQSxxQ0FBQTtBQUhKOztBQU1BO0VBQ0ksbUJBQUE7RUFDQSxpQkFBQTtBQUhKIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3QtY29udGV4dCguaW9zKSB7XG4gICAgaW9uLWZvb3RlciAudG9vbGJhcjpsYXN0LWNoaWxkIHtcbiAgICAgICAgcGFkZGluZy1ib3R0b206IDRweDtcbiAgICAgICAgbWluLWhlaWdodDogMHB4O1xuICAgIH1cbn1cblxuaW9uLWNvbnRlbnQge1xuICAgIC0tY29udGVudC1iYWNrZ3JvdW5kOiB2YXIoLS1iYWNrZ3JvdW5kLWFsdGVybmF0aXZlKTtcbiAgICAtLWJhY2tncm91bmQ6IHZhcigtLWNvbnRlbnQtYmFja2dyb3VuZCk7XG5cbiAgICAmOjpwYXJ0KHNjcm9sbCkge1xuICAgICAgICBwYWRkaW5nLWJvdHRvbTogMHB4ICFpbXBvcnRhbnQ7XG4gICAgfVxuXG4gICAgY29yZS1lbXB0eS1ib3gge1xuICAgICAgICAtLWNvcmUtZW1wdHktYm94LWljb24tY29sb3I6IHZhcigtLWRhcmspO1xuICAgIH1cbn1cblxuLmFkZG9uLW1lc3NhZ2VzLWRpc2N1c3Npb24tY29udGFpbmVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgcGFkZGluZy1ib3R0b206IDE2cHggIWltcG9ydGFudDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jb250ZW50LWJhY2tncm91bmQpO1xufVxuXG4uYWRkb24tbWVzc2FnZXMtZGF0ZSB7XG4gICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgICBmb250LXNpemU6IDAuOXJlbTtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */", "ion-badge[_ngcontent-%COMP%] {\n  margin: 8px auto;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2NvbW1lbnRzL3BhZ2VzL3ZpZXdlci92aWV3ZXIuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGdCQUFBO0FBQ0oiLCJzb3VyY2VzQ29udGVudCI6WyJpb24tYmFkZ2Uge1xuICAgIG1hcmdpbjogOHB4IGF1dG87XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_comments_pages_viewer_viewer_ts.js.map