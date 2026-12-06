"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_chat_services_handlers_prefetch-lazy_ts"],{

/***/ 30833
/*!****************************************************************!*\
  !*** ./src/addons/mod/chat/services/handlers/prefetch-lazy.ts ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModChatPrefetchHandler: () => (/* binding */ AddonModChatPrefetchHandler),
/* harmony export */   AddonModChatPrefetchHandlerLazyService: () => (/* binding */ AddonModChatPrefetchHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _prefetch__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./prefetch */ 80234);
/* harmony import */ var _chat__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../chat */ 35853);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;








/**
 * Handler to prefetch workshops.
 */
class AddonModChatPrefetchHandlerLazyService extends _prefetch__WEBPACK_IMPORTED_MODULE_1__.AddonModChatPrefetchHandlerService {
  /**
   * @inheritdoc
   */
  invalidateContent(moduleId, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const chat = yield _chat__WEBPACK_IMPORTED_MODULE_2__.AddonModChat.getChat(courseId, moduleId);
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_3__.CorePromiseUtils.allPromises([_chat__WEBPACK_IMPORTED_MODULE_2__.AddonModChat.invalidateAllSessions(chat.id), _chat__WEBPACK_IMPORTED_MODULE_2__.AddonModChat.invalidateAllSessionMessages(chat.id)]);
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateModule(module, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_3__.CorePromiseUtils.allPromises([_chat__WEBPACK_IMPORTED_MODULE_2__.AddonModChat.invalidateChats(courseId), _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__.CoreCourse.invalidateModule(module.id)]);
    })();
  }
  /**
   * @inheritdoc
   */
  prefetch(module, courseId) {
    return this.prefetchPackage(module, courseId, siteId => this.prefetchChat(module, courseId, siteId));
  }
  /**
   * Prefetch a chat.
   *
   * @param module The module object returned by WS.
   * @param courseId Course ID the module belongs to.
   * @param siteId Site ID.
   * @returns Promise resolved when done.
   */
  prefetchChat(module, courseId, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const options = {
        readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
        siteId
      };
      const modOptions = {
        ...options,
        cmId: module.id
      };
      // Prefetch chat and group info.
      const [chat, groupInfo] = yield Promise.all([_chat__WEBPACK_IMPORTED_MODULE_2__.AddonModChat.getChat(courseId, module.id, options), _services_groups__WEBPACK_IMPORTED_MODULE_5__.CoreGroups.getActivityGroupInfo(module.id, false, undefined, siteId)]);
      const promises = [];
      let groupIds = [0];
      if (groupInfo.groups && groupInfo.groups.length > 0) {
        groupIds = groupInfo.groups.map(group => group.id);
      }
      groupIds.forEach(groupId => {
        // Prefetch complete sessions.
        promises.push(_this.prefetchSessions(chat.id, groupId, courseId, false, modOptions));
        // Prefetch all sessions.
        promises.push(_this.prefetchSessions(chat.id, groupId, courseId, true, modOptions));
      });
      yield Promise.all(promises);
    })();
  }
  /**
   * Prefetch chat sessions.
   *
   * @param chatId Chat ID.
   * @param groupId Group ID, 0 means that the function will determine the user group.
   * @param courseId Course ID.
   * @param showAll Whether to include incomplete sessions or not.
   * @param modOptions Other options.
   * @returns Promise resolved with the list of sessions.
   */
  prefetchSessions(chatId, groupId, courseId, showAll, modOptions) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const sessions = yield _chat__WEBPACK_IMPORTED_MODULE_2__.AddonModChat.getSessions(chatId, groupId, showAll, modOptions);
        if (showAll) {
          // Prefetch each session data too.
          yield Promise.all(sessions.map(session => _this2.prefetchSession(chatId, session, groupId, courseId, modOptions)));
        }
      } catch (error) {
        // Ignore group error.
        if (error && error.errorcode === 'notingroup') {
          return;
        }
        throw error;
      }
    })();
  }
  /**
   * Prefetch chat session messages and user profiles.
   *
   * @param chatId Chat ID.
   * @param session Session object.
   * @param groupId Group ID.
   * @param courseId Course ID the module belongs to.
   * @param modOptions Other options.
   * @returns Promise resolved when done.
   */
  prefetchSession(chatId, session, groupId, courseId, modOptions) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const messages = yield _chat__WEBPACK_IMPORTED_MODULE_2__.AddonModChat.getSessionMessages(chatId, session.sessionstart, session.sessionend, groupId, modOptions);
      const users = {};
      session.sessionusers.forEach(user => {
        users[user.userid] = user.userid;
      });
      messages.forEach(message => {
        users[message.userid] = message.userid;
      });
      const userIds = Object.values(users);
      yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_6__.CoreUser.prefetchProfiles(userIds, courseId, modOptions.siteId);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModChatPrefetchHandlerLazyService_BaseFactory;
    return function AddonModChatPrefetchHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModChatPrefetchHandlerLazyService_BaseFactory || (ɵAddonModChatPrefetchHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetInheritedFactory"](AddonModChatPrefetchHandlerLazyService)))(__ngFactoryType__ || AddonModChatPrefetchHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineInjectable"]({
    token: AddonModChatPrefetchHandlerLazyService,
    factory: AddonModChatPrefetchHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModChatPrefetchHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_7__.makeSingleton)(AddonModChatPrefetchHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_chat_services_handlers_prefetch-lazy_ts.js.map