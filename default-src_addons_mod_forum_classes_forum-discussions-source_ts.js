"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_forum_classes_forum-discussions-source_ts"],{

/***/ 28750
/*!******************************************************************!*\
  !*** ./src/addons/mod/forum/classes/forum-discussions-source.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModForumDiscussionsSource: () => (/* binding */ AddonModForumDiscussionsSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _services_forum__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/forum */ 16179);
/* harmony import */ var _services_forum_offline__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../services/forum-offline */ 11945);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../constants */ 2216);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/promise-utils */ 82530);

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









class AddonModForumDiscussionsSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  constructor(courseId, cmId, discussionsPathPrefix) {
    super();
    this.trackPosts = false;
    this.usesGroups = false;
    this.supportsChangeGroup = false;
    this.selectedSortOrder = null;
    this.groupId = 0;
    this.canAddDiscussionToGroup = true;
    this.errorLoadingDiscussions = false;
    this.discussionsPathPrefix = discussionsPathPrefix;
    this.courseId = courseId;
    this.cmId = cmId;
  }
  /**
   * Type guard to infer NewDiscussionForm objects.
   *
   * @param discussion Item to check.
   * @returns Whether the item is a new discussion form.
   */
  isNewDiscussionForm(discussion) {
    return 'newDiscussion' in discussion;
  }
  /**
   * Type guard to infer AddonModForumDiscussion objects.
   *
   * @param discussion Item to check.
   * @returns Whether the item is an online discussion.
   */
  isOfflineDiscussion(discussion) {
    return !this.isNewDiscussionForm(discussion) && !this.isOnlineDiscussion(discussion);
  }
  /**
   * Type guard to infer AddonModForumDiscussion objects.
   *
   * @param discussion Item to check.
   * @returns Whether the item is an online discussion.
   */
  isOnlineDiscussion(discussion) {
    return 'id' in discussion;
  }
  /**
   * @inheritdoc
   */
  getItemPath(discussion) {
    if (this.isOnlineDiscussion(discussion)) {
      return this.discussionsPathPrefix + discussion.discussion;
    }
    if (this.isOfflineDiscussion(discussion)) {
      return `${this.discussionsPathPrefix}new/${discussion.timecreated}`;
    }
    return `${this.discussionsPathPrefix}new/0`;
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams(discussion) {
    const params = {
      courseId: this.courseId,
      cmId: this.cmId,
      forumId: this.forum?.id
    };
    if (this.isOnlineDiscussion(discussion)) {
      params.discussion = discussion;
      params.trackPosts = this.trackPosts;
    } else if (this.isNewDiscussionForm(discussion)) {
      params.groupId = this.usesGroups ? this.groupId : undefined;
    }
    return params;
  }
  /**
   * @inheritdoc
   */
  getPagesLoaded() {
    if (this.items === null) {
      return 0;
    }
    const onlineEntries = this.items.filter(item => this.isOnlineDiscussion(item));
    return Math.ceil(onlineEntries.length / this.getPageLength());
  }
  /**
   * @inheritdoc
   */
  getPageLength() {
    return _constants__WEBPACK_IMPORTED_MODULE_7__.ADDON_MOD_FORUM_DISCUSSIONS_PER_PAGE;
  }
  /**
   * Load forum.
   */
  loadForum() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.forum = yield _services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.getForum(_this.courseId, _this.cmId);
      if (_this.forum.istracked !== undefined) {
        _this.trackPosts = _this.forum.istracked;
      }
    })();
  }
  /**
   * Load group info.
   *
   * @param forumId Forum ID.
   */
  loadGroupInfo(forumId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      [_this2.groupInfo, _this2.allPartsPermissions] = yield Promise.all([_services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.getActivityGroupInfo(_this2.cmId, false), _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__.CorePromiseUtils.ignoreErrors(_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.canAddDiscussionToAll(forumId, {
        cmId: _this2.cmId
      }))]);
      _this2.supportsChangeGroup = _services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.isGetDiscussionPostsAvailable();
      _this2.usesGroups = !!(_this2.groupInfo.separateGroups || _this2.groupInfo.visibleGroups);
      _this2.groupId = _services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.validateGroupId(_this2.groupId, _this2.groupInfo);
      yield _this2.loadSelectedGroupData();
    })();
  }
  /**
   * Load some specific data for current group.
   */
  loadSelectedGroupData() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.usesGroups) {
        _this3.canAddDiscussionToGroup = true;
      } else if (_this3.groupId === 0) {
        _this3.canAddDiscussionToGroup = !_this3.allPartsPermissions || _this3.allPartsPermissions.status;
      } else if (_this3.forum) {
        const addDiscussionData = yield _services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.canAddDiscussion(_this3.forum.id, _this3.groupId, {
          cmId: _this3.cmId
        });
        _this3.canAddDiscussionToGroup = addDiscussionData.status;
      } else {
        // Shouldn't happen, assume the user can.
        _this3.canAddDiscussionToGroup = true;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  loadPageItems(page) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const discussions = [];
      if (page === 0) {
        const offlineDiscussions = yield _this4.loadOfflineDiscussions();
        discussions.push(AddonModForumDiscussionsSource.NEW_DISCUSSION);
        discussions.push(...offlineDiscussions);
      }
      const {
        discussions: onlineDiscussions,
        canLoadMore
      } = yield _this4.loadOnlineDiscussions(page);
      discussions.push(...onlineDiscussions);
      // If the user has already posted in a Each user posts a single discussion forum, don't allow to post again.
      // This check is only needed in offline mode.
      if (_this4.canAddDiscussionToGroup && _this4.forum?.type === "eachuser" /* AddonModForumType.EACHUSER */) {
        const userId = _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteUserId();
        _this4.canAddDiscussionToGroup = !discussions.some(discussion => _this4.isOfflineDiscussion(discussion) || !_this4.isNewDiscussionForm(discussion) && discussion.userid === userId);
      }
      return {
        items: discussions,
        hasMoreItems: canLoadMore
      };
    })();
  }
  /**
   * Load online discussions for the given page.
   *
   * @param page Page.
   * @returns Online discussions info.
   */
  loadOnlineDiscussions(page) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.forum || !_this5.selectedSortOrder) {
        throw new Error('Can\'t load discussions without a forum or selected sort order');
      }
      let discussions = [];
      let canLoadMore = false;
      try {
        const response = yield _services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.getDiscussions(_this5.forum.id, {
          cmId: _this5.forum.cmid,
          sortOrder: _this5.selectedSortOrder.value,
          page,
          groupId: _this5.groupId
        });
        discussions = response.discussions;
        canLoadMore = response.canLoadMore;
        _this5.errorLoadingDiscussions = false;
      } catch (error) {
        if (page > 0 || _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_4__.CoreWSError.isWebServiceError(error)) {
          throw error;
        }
        // Error loading first discussions, use an empty list.
        _this5.errorLoadingDiscussions = true;
      }
      if (_this5.usesGroups) {
        discussions = yield _services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.formatDiscussionsGroups(_this5.forum.cmid, discussions);
      }
      // Hide author for first post and type single.
      if (_this5.forum.type === "single" /* AddonModForumType.SINGLE */) {
        for (const discussion of discussions) {
          if (discussion.userfullname && discussion.parent === 0) {
            discussion.userfullname = false;
            break;
          }
        }
      }
      // If any discussion has unread posts, the whole forum is being tracked.
      if (_this5.forum.istracked === undefined && !_this5.trackPosts) {
        for (const discussion of discussions) {
          if (discussion.numunread > 0) {
            _this5.trackPosts = true;
            break;
          }
        }
      }
      return {
        discussions,
        canLoadMore
      };
    })();
  }
  /**
   * Load offline discussions.
   *
   * @returns Offline discussions.
   */
  loadOfflineDiscussions() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.forum) {
        throw new Error('Can\'t load discussions without a forum');
      }
      const forum = _this6.forum;
      let offlineDiscussions = yield _services_forum_offline__WEBPACK_IMPORTED_MODULE_6__.AddonModForumOffline.getNewDiscussions(forum.id);
      if (offlineDiscussions.length === 0) {
        return [];
      }
      if (_this6.usesGroups) {
        offlineDiscussions = yield _services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.formatDiscussionsGroups(forum.cmid, offlineDiscussions);
      }
      // Fill user data for Offline discussions (should be already cached).
      const promises = offlineDiscussions.map(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (offlineDiscussion) {
          const discussion = offlineDiscussion;
          if (discussion.parent === 0 || forum.type === "single" /* AddonModForumType.SINGLE */) {
            // Do not show author for first post and type single.
            return;
          }
          try {
            const user = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_2__.CoreUser.getProfile(discussion.userid, _this6.courseId, true);
            discussion.userfullname = user.fullname;
            discussion.userpictureurl = user.profileimageurl;
          } catch {
            // Ignore errors.
          }
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
      yield Promise.all(promises);
      // Sort discussion by time (newer first).
      offlineDiscussions.sort((a, b) => b.timecreated - a.timecreated);
      return offlineDiscussions;
    })();
  }
  /**
   * Invalidate cache data.
   */
  invalidateCache() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.invalidateForumData(_this7.courseId));
      if (_this7.forum) {
        promises.push(_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.invalidateDiscussionsList(_this7.forum.id));
        promises.push(_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.invalidateCanAddDiscussion(_this7.forum.id));
        promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.invalidateActivityGroupInfo(_this7.forum.cmid));
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * Invalidate list cache data.
   */
  invalidateList() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this8.forum) {
        yield _services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.invalidateDiscussionsList(_this8.forum.id);
      }
    })();
  }
  static #_ = (() => _staticBlock = () => this.NEW_DISCUSSION = {
    newDiscussion: true
  })();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_forum_classes_forum-discussions-source_ts.js.map