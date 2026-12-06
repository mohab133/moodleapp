"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_chat_pages_session-messages_session-messages_ts"],{

/***/ 15698
/*!************************************************************************!*\
  !*** ./src/addons/mod/chat/pages/session-messages/session-messages.ts ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModChatSessionMessagesPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_chat__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/chat */ 35853);
/* harmony import */ var _services_chat_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/chat-helper */ 50638);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_message_message__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/components/message/message */ 28042);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

var _staticBlock;





















const _c0 = a0 => ({
  $a: a0
});
function AddonModChatSessionMessagesPage_ng_container_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const message_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](2, 1, message_r1.timestamp * 1000, "strftimedayshort"), " ");
  }
}
function AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-badge", 10)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](2, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const message_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](4, 2, message_r1.timestamp * 1000, "strftimetime"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](5, 5, "addon.mod_chat.messageenter", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](8, _c0, message_r1.userfullname)), " ");
  }
}
function AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-badge", 11)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](2, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const message_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](4, 2, message_r1.timestamp * 1000, "strftimetime"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](5, 5, "addon.mod_chat.messageexit", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](8, _c0, message_r1.userfullname)), " ");
  }
}
function AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-badge", 12)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](2, "ion-icon", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const message_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](4, 2, message_r1.timestamp * 1000, "strftimetime"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](5, 5, "addon.mod_chat.messagebeepseveryone", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](8, _c0, message_r1.userfullname)), " ");
  }
}
function AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-badge", 12)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](2, "ion-icon", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const message_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](4, 2, message_r1.timestamp * 1000, "strftimetime"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](5, 5, "addon.mod_chat.messagebeepsyou", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](8, _c0, message_r1.userfullname)), " ");
  }
}
function AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-badge", 13)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](2, "ion-icon", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const message_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](4, 2, message_r1.timestamp * 1000, "strftimetime"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](5, 5, "addon.mod_chat.messageyoubeep", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](8, _c0, message_r1.beepWho)), " ");
  }
}
function AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-badge", 14)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](2, "ion-icon", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](7, "core-format-text", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const message_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](4, 5, message_r1.timestamp * 1000, "strftimetime"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", message_r1.userfullname, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("text", message_r1.message)("contextInstanceId", ctx_r1.cmId)("courseId", ctx_r1.courseId);
  }
}
function AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](1, AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_1_Template, 6, 10, "ion-badge", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](2, AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_2_Template, 6, 10, "ion-badge", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](3, AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_3_Template, 6, 10, "ion-badge", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](4, AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_4_Template, 6, 10, "ion-badge", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](5, AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_5_Template, 6, 10, "ion-badge", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](6, AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Conditional_6_Template, 8, 8, "ion-badge", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const message_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](message_r1.issystem && message_r1.message === "enter" ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](message_r1.issystem && message_r1.message === "exit" ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](message_r1.beep === "all" ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](message_r1.userid !== ctx_r1.currentUserId && message_r1.beep === ctx_r1.currentUserId ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](message_r1.userid === ctx_r1.currentUserId && message_r1.beep && message_r1.beep !== "all" ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](!message_r1.issystem && !message_r1.beep ? 6 : -1);
  }
}
function AddonModChatSessionMessagesPage_ng_container_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](0, "core-message", 9);
  }
  if (rf & 2) {
    const message_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("message", message_r1)("user", message_r1)("text", message_r1.message)("time", message_r1.timestamp * 1000)("instanceId", ctx_r1.cmId)("courseId", ctx_r1.courseId);
  }
}
function AddonModChatSessionMessagesPage_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](1, AddonModChatSessionMessagesPage_ng_container_15_Conditional_1_Template, 3, 4, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](2, AddonModChatSessionMessagesPage_ng_container_15_Conditional_2_Template, 7, 6, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](3, AddonModChatSessionMessagesPage_ng_container_15_Conditional_3_Template, 1, 6, "core-message", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const message_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](message_r1.showDate ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](message_r1.special ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](!message_r1.special ? 3 : -1);
  }
}
/**
 * Page that displays list of chat session messages.
 */
class AddonModChatSessionMessagesPage {
  constructor() {
    var _this = this;
    this.messages = [];
    this.loaded = false;
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_9__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__.CorePromiseUtils.ignoreErrors(_services_chat__WEBPACK_IMPORTED_MODULE_5__.AddonModChat.logViewSessions(_this.cmId, {
        start: _this.sessionStart,
        end: _this.sessionEnd
      }));
      _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'mod_chat_view_sessions',
        name: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_chat.messages'),
        data: {
          chatid: _this.chatId,
          category: 'chat',
          start: _this.sessionStart,
          end: _this.sessionEnd
        },
        url: `/mod/chat/report.php?id=${_this.cmId}&start=${_this.sessionStart}&end=${_this.sessionEnd}`
      });
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    try {
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRequiredRouteNumberParam('cmId');
      this.sessionStart = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRequiredRouteNumberParam('sessionStart');
      this.sessionEnd = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRequiredRouteNumberParam('sessionEnd');
      this.chatId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRequiredRouteNumberParam('chatId');
      this.groupId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteNumberParam('groupId') || 0;
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.back();
      return;
    }
    this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteUserId();
    this.fetchMessages();
  }
  /**
   * Fetch session messages.
   *
   * @returns Promise resolved when done.
   */
  fetchMessages() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const messages = yield _services_chat__WEBPACK_IMPORTED_MODULE_5__.AddonModChat.getSessionMessages(_this2.chatId, _this2.sessionStart, _this2.sessionEnd, _this2.groupId, {
          cmId: _this2.cmId
        });
        _this2.messages = yield _services_chat__WEBPACK_IMPORTED_MODULE_5__.AddonModChat.getMessagesUserData(messages, _this2.courseId);
        // Calculate which messages need to display the date or user data.
        for (let index = 0; index < _this2.messages.length; index++) {
          const prevMessage = index > 0 ? _this2.messages[index - 1] : undefined;
          _this2.messages[index] = _services_chat_helper__WEBPACK_IMPORTED_MODULE_6__.AddonModChatHelper.formatMessage(_this2.currentUserId, _this2.messages[index], prevMessage);
          const message = _this2.messages[index];
          if (message.beep && message.beep !== _this2.currentUserId) {
            _this2.loadMessageBeepWho(message);
          }
        }
        _this2.messages[_this2.messages.length - 1].showTail = true;
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.errorloadingcontent')
        });
      } finally {
        _this2.loaded = true;
      }
    })();
  }
  loadMessageBeepWho(message) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      message.beepWho = yield _this3.getUserFullname(message.beep);
    })();
  }
  /**
   * Get the user fullname for a beep.
   *
   * @param id User Id before parsing.
   * @returns User fullname.
   */
  getUserFullname(id) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const idNumber = Number(id);
      if (isNaN(idNumber)) {
        return String(id);
      }
      try {
        const user = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_1__.CoreUser.getProfile(idNumber, _this4.courseId, true);
        return user.fullname;
      } catch {
        // Error getting profile.
        return String(id);
      }
    })();
  }
  /**
   * Refresh session messages.
   *
   * @param refresher Refresher.
   */
  refreshMessages(refresher) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__.CorePromiseUtils.ignoreErrors(_services_chat__WEBPACK_IMPORTED_MODULE_5__.AddonModChat.invalidateSessionMessages(_this5.chatId, _this5.sessionStart, _this5.groupId));
        yield _this5.fetchMessages();
      } finally {
        refresher.complete();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModChatSessionMessagesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModChatSessionMessagesPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineComponent"]({
    type: AddonModChatSessionMessagesPage,
    selectors: [["page-addon-mod-chat-session-messages"]],
    decls: 16,
    vars: 13,
    consts: [["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [1, "addon-messages-discussion-container"], [4, "ngFor", "ngForOf"], [1, "ion-text-center", "addon-messages-date"], [1, "ion-text-center", "addon-mod_chat-notice"], ["contextLevel", "module", 3, "message", "user", "text", "time", "instanceId", "courseId"], ["color", "success", 1, "ion-text-wrap"], ["color", "danger", 1, "ion-text-wrap"], ["color", "primary", 1, "ion-text-wrap"], ["color", "light", 1, "ion-text-wrap"], ["color", "info", 1, "ion-text-wrap"], ["name", "fas-right-to-bracket", "aria-hidden", "true"], ["name", "fas-right-from-bracket", "aria-hidden", "true"], ["name", "fas-bell", "aria-hidden", "true"], ["name", "fas-asterisk", "aria-hidden", "true"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"]],
    template: function AddonModChatSessionMessagesPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "ion-content")(10, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("ionRefresh", function AddonModChatSessionMessagesPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          return ctx.refreshMessages($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](11, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](13, "core-loading", 4)(14, "ion-list", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](15, AddonModChatSessionMessagesPage_ng_container_15_Template, 4, 3, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 7, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](8, 9, "addon.mod_chat.messages"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](12, 11, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx.messages);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_11__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonBackButton, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_15__.CoreLoadingComponent, _core_components_message_message__WEBPACK_IMPORTED_MODULE_16__.CoreMessageComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_17__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_18__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_19__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_21__.CoreFormatDatePipe],
    styles: [".ios[_nghost-%COMP%]   ion-footer[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]:last-child, .ios   [_nghost-%COMP%]   ion-footer[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]:last-child {\n  padding-bottom: 4px;\n  min-height: 0px;\n}\n\nion-content[_ngcontent-%COMP%] {\n  --content-background: var(--background-alternative);\n  --background: var(--content-background);\n}\nion-content[_ngcontent-%COMP%]::part(scroll) {\n  padding-bottom: 0px !important;\n}\nion-content[_ngcontent-%COMP%]   core-empty-box[_ngcontent-%COMP%] {\n  --core-empty-box-icon-color: var(--dark);\n}\n\n.addon-messages-discussion-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding-bottom: 16px !important;\n  background: var(--content-background);\n}\n\n.addon-messages-date[_ngcontent-%COMP%] {\n  font-weight: normal;\n  font-size: 0.9rem;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9jb21wb25lbnRzL2Rpc2N1c3Npb24uc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUNJLG1CQUFBO0VBQ0EsZUFBQTtBQUFSOztBQUlBO0VBQ0ksbURBQUE7RUFDQSx1Q0FBQTtBQURKO0FBR0k7RUFDSSw4QkFBQTtBQURSO0FBSUk7RUFDSSx3Q0FBQTtBQUZSOztBQU1BO0VBQ0ksYUFBQTtFQUNBLHNCQUFBO0VBQ0EsK0JBQUE7RUFDQSxxQ0FBQTtBQUhKOztBQU1BO0VBQ0ksbUJBQUE7RUFDQSxpQkFBQTtBQUhKIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3QtY29udGV4dCguaW9zKSB7XG4gICAgaW9uLWZvb3RlciAudG9vbGJhcjpsYXN0LWNoaWxkIHtcbiAgICAgICAgcGFkZGluZy1ib3R0b206IDRweDtcbiAgICAgICAgbWluLWhlaWdodDogMHB4O1xuICAgIH1cbn1cblxuaW9uLWNvbnRlbnQge1xuICAgIC0tY29udGVudC1iYWNrZ3JvdW5kOiB2YXIoLS1iYWNrZ3JvdW5kLWFsdGVybmF0aXZlKTtcbiAgICAtLWJhY2tncm91bmQ6IHZhcigtLWNvbnRlbnQtYmFja2dyb3VuZCk7XG5cbiAgICAmOjpwYXJ0KHNjcm9sbCkge1xuICAgICAgICBwYWRkaW5nLWJvdHRvbTogMHB4ICFpbXBvcnRhbnQ7XG4gICAgfVxuXG4gICAgY29yZS1lbXB0eS1ib3gge1xuICAgICAgICAtLWNvcmUtZW1wdHktYm94LWljb24tY29sb3I6IHZhcigtLWRhcmspO1xuICAgIH1cbn1cblxuLmFkZG9uLW1lc3NhZ2VzLWRpc2N1c3Npb24tY29udGFpbmVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgcGFkZGluZy1ib3R0b206IDE2cHggIWltcG9ydGFudDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jb250ZW50LWJhY2tncm91bmQpO1xufVxuXG4uYWRkb24tbWVzc2FnZXMtZGF0ZSB7XG4gICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgICBmb250LXNpemU6IDAuOXJlbTtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */", "[_nghost-%COMP%]   .addon-mod_chat-notice[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  margin-bottom: 8px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2NoYXQvcGFnZXMvc2Vzc2lvbi1tZXNzYWdlcy9zZXNzaW9uLW1lc3NhZ2VzLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0k7RUFDSSxlQUFBO0VBQ0Esa0JBQUE7QUFBUiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICAuYWRkb24tbW9kX2NoYXQtbm90aWNlIHtcbiAgICAgICAgbWFyZ2luLXRvcDogOHB4O1xuICAgICAgICBtYXJnaW4tYm90dG9tOiA4cHg7XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_chat_pages_session-messages_session-messages_ts.js.map