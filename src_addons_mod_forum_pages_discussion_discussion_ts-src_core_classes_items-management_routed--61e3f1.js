"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_forum_pages_discussion_discussion_ts-src_core_classes_items-management_routed--61e3f1"],{

/***/ 80697
/*!********************************************************************************!*\
  !*** ./src/addons/mod/forum/components/post-options-menu/post-options-menu.ts ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModForumPostOptionsMenuAction: () => (/* binding */ AddonModForumPostOptionsMenuAction),
/* harmony export */   AddonModForumPostOptionsMenuComponent: () => (/* binding */ AddonModForumPostOptionsMenuComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @addons/mod/forum/services/forum */ 16179);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _services_forum_helper__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../services/forum-helper */ 93956);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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













function AddonModForumPostOptionsMenuComponent_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.markread"), " ");
  }
}
function AddonModForumPostOptionsMenuComponent_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.markunread"), " ");
  }
}
function AddonModForumPostOptionsMenuComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function AddonModForumPostOptionsMenuComponent_Conditional_3_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.toggleReadState());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "ion-icon", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "ion-label")(3, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](4, AddonModForumPostOptionsMenuComponent_Conditional_3_Conditional_4_Template, 2, 3)(5, AddonModForumPostOptionsMenuComponent_Conditional_3_Conditional_5_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("detail", false)("disabled", ctx_r1.markAsReadDisabled());
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("name", ctx_r1.postCalculated().unread ? "fas-envelope-open" : "fas-envelope");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.postCalculated().unread ? 4 : 5);
  }
}
function AddonModForumPostOptionsMenuComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function AddonModForumPostOptionsMenuComponent_Conditional_4_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.editPost());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "ion-icon", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "ion-label")(3, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("detail", false)("disabled", ctx_r1.editDeleteDisabled());
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](5, 3, "addon.mod_forum.edit"));
  }
}
function AddonModForumPostOptionsMenuComponent_Conditional_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.delete"), " ");
  }
}
function AddonModForumPostOptionsMenuComponent_Conditional_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "core.discard"), " ");
  }
}
function AddonModForumPostOptionsMenuComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function AddonModForumPostOptionsMenuComponent_Conditional_5_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.deletePost());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "ion-icon", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "ion-label")(3, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](4, AddonModForumPostOptionsMenuComponent_Conditional_5_Conditional_4_Template, 2, 3)(5, AddonModForumPostOptionsMenuComponent_Conditional_5_Conditional_5_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("detail", false)("disabled", ctx_r1.editDeleteDisabled());
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](!ctx_r1.isOfflinePost() ? 4 : 5);
  }
}
function AddonModForumPostOptionsMenuComponent_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "ion-icon", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "ion-label")(3, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](5, 2, "core.youreoffline"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](8, 4, "addon.mod_forum.reconnecttomanage"));
  }
}
function AddonModForumPostOptionsMenuComponent_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 1, "addon.mod_forum.offlinereconnectactions"));
  }
}
function AddonModForumPostOptionsMenuComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, AddonModForumPostOptionsMenuComponent_Conditional_6_Conditional_0_Template, 9, 6, "ion-item", 2)(1, AddonModForumPostOptionsMenuComponent_Conditional_6_Conditional_1_Template, 5, 3, "ion-item", 8);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.unknownCapabilities() ? 0 : !ctx_r1.isOfflinePost() ? 1 : -1);
  }
}
function AddonModForumPostOptionsMenuComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "ion-icon", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "ion-label")(3, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](5, 2, "addon.mod_forum.noactionsavailable"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](8, 4, "addon.mod_forum.nopermissiontoact"));
  }
}
/**
 * This component is meant to display a popover with the post options.
 */
class AddonModForumPostOptionsMenuComponent {
  /**
   * @inheritdoc
   */
  constructor() {
    var _this = this;
    this.post = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "post"
    }] : [])); // The post.
    this.cmId = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "cmId"
    }] : []));
    this.forumId = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "forumId"
    }] : [])); // The forum Id.
    this.postCalculated = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.linkedSignal)(() => this.post(), ...(ngDevMode ? [{
      debugName: "postCalculated"
    }] : []));
    this.canEdit = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => this.isOfflinePost() || _services_forum_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModForumHelper.canUpdatePost(this.postCalculated()), ...(ngDevMode ? [{
      debugName: "canEdit"
    }] : []));
    this.canDelete = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => this.isOfflinePost() || _services_forum_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModForumHelper.canDeletePost(this.postCalculated()), ...(ngDevMode ? [{
      debugName: "canDelete"
    }] : []));
    this.editDeleteDisabled = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => this.unknownCapabilities() || !this.isOfflinePost() && !this.isOnline(), ...(ngDevMode ? [{
      debugName: "editDeleteDisabled"
    }] : []));
    this.canMarkAsRead = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => !this.isOfflinePost() && _services_forum_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModForumHelper.canSetReadState(this.postCalculated()), ...(ngDevMode ? [{
      debugName: "canMarkAsRead"
    }] : []));
    this.markAsReadDisabled = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => this.unknownCapabilities() || !this.isOnline(), ...(ngDevMode ? [{
      debugName: "markAsReadDisabled"
    }] : []));
    this.loaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "loaded"
    }] : []));
    this.isOfflinePost = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => this.postCalculated().id < 0, ...(ngDevMode ? [{
      debugName: "isOfflinePost"
    }] : []));
    this.isOnline = _services_network__WEBPACK_IMPORTED_MODULE_4__.CoreNetwork.onlineSignal;
    this.unknownCapabilities = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => {
      if (this.isOfflinePost()) {
        return false;
      }
      const post = this.postCalculated();
      return post.capabilities.delete === undefined;
    }, ...(ngDevMode ? [{
      debugName: "unknownCapabilities"
    }] : []));
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.effect)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const unknownCapabilities = _this.unknownCapabilities();
      const isOnline = _this.isOnline();
      if (!unknownCapabilities) {
        _this.loaded.set(true);
        return;
      }
      // Only check this one because the others are always available if this one is.
      const wsAvailable = _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.isDeletePostAvailable();
      if (!wsAvailable) {
        // If the WS is not available, we cannot do anything.
        _this.loaded.set(true);
        return;
      }
      const forumId = _this.forumId();
      if (forumId && isOnline) {
        _this.loaded.set(false);
        yield (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.untracked)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
          let post = _this.postCalculated();
          try {
            post = yield _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.getDiscussionPost(forumId, post.discussionid, post.id, {
              cmId: _this.cmId(),
              readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
            });
            _this.postCalculated.set(post);
          } catch (error) {
            _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
              default: 'Error getting discussion post.'
            });
          }
        }));
      }
      _this.loaded.set(true);
    }));
  }
  /**
   * Close the popover.
   */
  dismiss() {
    _singletons__WEBPACK_IMPORTED_MODULE_6__.PopoverController.dismiss();
  }
  /**
   * Delete a post.
   */
  deletePost() {
    if (!this.isOfflinePost()) {
      _singletons__WEBPACK_IMPORTED_MODULE_6__.PopoverController.dismiss({
        action: AddonModForumPostOptionsMenuAction.DELETE
      });
    } else {
      _singletons__WEBPACK_IMPORTED_MODULE_6__.PopoverController.dismiss({
        action: AddonModForumPostOptionsMenuAction.DELETE_OFFLINE
      });
    }
  }
  /**
   * Edit a post.
   */
  editPost() {
    _singletons__WEBPACK_IMPORTED_MODULE_6__.PopoverController.dismiss({
      action: AddonModForumPostOptionsMenuAction.EDIT
    });
  }
  /**
   * Toggle the read state of a post.
   */
  toggleReadState() {
    _singletons__WEBPACK_IMPORTED_MODULE_6__.PopoverController.dismiss({
      action: this.postCalculated().unread ? AddonModForumPostOptionsMenuAction.MARKREAD : AddonModForumPostOptionsMenuAction.MARKUNREAD
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModForumPostOptionsMenuComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModForumPostOptionsMenuComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: AddonModForumPostOptionsMenuComponent,
    selectors: [["addon-forum-post-options-menu"]],
    inputs: {
      post: [1, "post"],
      cmId: [1, "cmId"],
      forumId: [1, "forumId"]
    },
    decls: 8,
    vars: 6,
    consts: [[3, "hideUntil", "fullscreen"], ["button", "", 1, "ion-text-wrap", 3, "detail", "disabled"], ["lines", "none", 1, "ion-text-wrap"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail", "disabled"], ["slot", "start", "aria-hidden", "true", 3, "name"], [1, "item-heading"], ["name", "fas-pen", "slot", "start", "aria-hidden", "true"], ["name", "fas-trash", "slot", "start", "aria-hidden", "true"], ["lines", "none", 1, "ion-text-wrap", "item-lines-top"], ["name", "fas-lock", "slot", "start", "aria-hidden", "true"]],
    template: function AddonModForumPostOptionsMenuComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-content")(1, "core-loading", 0)(2, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](3, AddonModForumPostOptionsMenuComponent_Conditional_3_Template, 6, 4, "ion-item", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](4, AddonModForumPostOptionsMenuComponent_Conditional_4_Template, 6, 5, "ion-item", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](5, AddonModForumPostOptionsMenuComponent_Conditional_5_Template, 6, 3, "ion-item", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](6, AddonModForumPostOptionsMenuComponent_Conditional_6_Template, 2, 1)(7, AddonModForumPostOptionsMenuComponent_Conditional_7_Template, 9, 6, "ion-item", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("hideUntil", ctx.loaded())("fullscreen", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.canMarkAsRead() ? 3 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.canEdit() ? 4 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.canDelete() ? 5 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](!ctx.isOnline() ? 6 : !ctx.canMarkAsRead() && !ctx.canEdit() && !ctx.canDelete() ? 7 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_7__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonList, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__.CoreLoadingComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_13__.CoreFaIconDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_14__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__.TranslatePipe],
    styles: ["core-loading[_ngcontent-%COMP%] {\n  --loading-inline-min-height: 48px;\n  --loading-display-message: none;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2ZvcnVtL2NvbXBvbmVudHMvcG9zdC1vcHRpb25zLW1lbnUvcG9zdC1vcHRpb25zLW1lbnUuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGlDQUFBO0VBQ0EsK0JBQUE7QUFDSiIsInNvdXJjZXNDb250ZW50IjpbImNvcmUtbG9hZGluZyB7XG4gICAgLS1sb2FkaW5nLWlubGluZS1taW4taGVpZ2h0OiA0OHB4O1xuICAgIC0tbG9hZGluZy1kaXNwbGF5LW1lc3NhZ2U6IG5vbmU7XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();
var AddonModForumPostOptionsMenuAction;
(function (AddonModForumPostOptionsMenuAction) {
  AddonModForumPostOptionsMenuAction["DELETE"] = "delete";
  AddonModForumPostOptionsMenuAction["DELETE_OFFLINE"] = "deleteoffline";
  AddonModForumPostOptionsMenuAction["EDIT"] = "edit";
  AddonModForumPostOptionsMenuAction["MARKREAD"] = "markread";
  AddonModForumPostOptionsMenuAction["MARKUNREAD"] = "markunread";
})(AddonModForumPostOptionsMenuAction || (AddonModForumPostOptionsMenuAction = {}));
;

/***/ },

/***/ 88603
/*!******************************************************!*\
  !*** ./src/addons/mod/forum/components/post/post.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModForumPostComponent: () => (/* binding */ AddonModForumPostComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_forum__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../services/forum */ 16179);
/* harmony import */ var _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/tag/services/tag */ 41094);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader */ 16082);
/* harmony import */ var _services_forum_sync__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/forum-sync */ 86275);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _services_forum_helper__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/forum-helper */ 93956);
/* harmony import */ var _services_forum_offline__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../services/forum-offline */ 11945);
/* harmony import */ var _static_file_utils__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @static/file-utils */ 31169);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../constants */ 2216);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @services/overlays/popovers */ 24813);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _features_tag_components_list_list__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @features/tag/components/list/list */ 25367);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_rating_components_aggregate_aggregate__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @features/rating/components/aggregate/aggregate */ 55608);
/* harmony import */ var _features_rating_components_rate_rate__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @features/rating/components/rate/rate */ 76990);
/* harmony import */ var _post_options_menu_post_options_menu__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../post-options-menu/post-options-menu */ 80697);
/* harmony import */ var _services_forum_ws__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../services/forum-ws */ 17974);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../../core/components/attachments/attachments */ 95638);
/* harmony import */ var _core_components_files_files__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../../core/components/files/files */ 31498);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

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














































const _c0 = ["replyFormEl"];
const _c1 = a0 => ({
  "$a": a0
});
const _c2 = a0 => ({
  reply: a0
});
function AddonModForumPostComponent_Conditional_1_Conditional_3_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.discussionpinned"));
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_3_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "ion-icon", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.favourites"));
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](0, AddonModForumPostComponent_Conditional_1_Conditional_3_Conditional_2_Conditional_0_Template, 2, 3, "ion-icon", 16)(1, AddonModForumPostComponent_Conditional_1_Conditional_3_Conditional_2_Conditional_1_Template, 2, 3, "ion-icon", 17);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.discussion.pinned ? 0 : ctx_r0.discussion.starred ? 1 : -1);
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 5)(1, "h2", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](2, AddonModForumPostComponent_Conditional_1_Conditional_3_Conditional_2_Template, 2, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.discussion && !ctx_r0.post.parentid ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r0.post.subject)("contextInstanceId", ctx_r0.forum && ctx_r0.forum.cmid)("courseId", ctx_r0.courseId)("sanitize", !ctx_r0.post.id || ctx_r0.post.id < 0);
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-user-avatar", 7);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("user", ctx_r0.post.author)("courseId", ctx_r0.courseId);
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r0.post.author.fullname, " ");
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_8_p_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "ion-icon", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "core-format-text", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const group_r2 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 4, "addon.mod_forum.group"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", group_r2.name)("contextInstanceId", ctx_r0.courseId)("wsNotFiltered", true);
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, AddonModForumPostComponent_Conditional_1_Conditional_8_p_1_Template, 4, 6, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r0.post.author.groups);
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](2, 1, ctx_r0.post.timecreated * 1000, "strftimerecentfull"));
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "ion-icon", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 1, "core.notsent"), " ");
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "ion-icon", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.unread"));
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-button", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddonModForumPostComponent_Conditional_1_Conditional_11_Conditional_2_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.showOptionsMenu($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "ion-icon", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 1, "core.displayoptions"));
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, AddonModForumPostComponent_Conditional_1_Conditional_11_Conditional_1_Template, 2, 3, "ion-icon", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](2, AddonModForumPostComponent_Conditional_1_Conditional_11_Conditional_2_Template, 3, 3, "ion-button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.trackPosts && ctx_r0.post.unread ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.optionsMenuEnabled ? 2 : -1);
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 11)(1, "ion-note", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 1, "addon.mod_forum.postisprivatereply"));
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p")(1, "em");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](3, 1, "core.numwords", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](4, _c1, ctx_r0.post.wordcount)));
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "core-files", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("files", ctx_r0.post.attachments)("component", ctx_r0.component)("componentId", ctx_r0.componentId)("showInline", true);
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 4)(1, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](5, "core-tag-list", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 2, "core.tag.tags"), ":");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("tags", ctx_r0.post.tags);
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "core-rating-rate", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onUpdate", function AddonModForumPostComponent_Conditional_1_Conditional_19_Template_core_rating_rate_onUpdate_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.ratingUpdated());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "core-rating-aggregate", 32);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ratingInfo", ctx_r0.ratingInfo)("instanceId", ctx_r0.componentId)("itemId", ctx_r0.post.id)("itemSetId", ctx_r0.discussionId)("courseId", ctx_r0.courseId)("aggregateMethod", ctx_r0.forum.assessed)("scaleId", ctx_r0.forum.scale)("userId", ctx_r0.post.author.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ratingInfo", ctx_r0.ratingInfo)("instanceId", ctx_r0.componentId)("itemId", ctx_r0.post.id)("courseId", ctx_r0.courseId)("aggregateMethod", ctx_r0.forum.assessed)("scaleId", ctx_r0.forum.scale);
  }
}
function AddonModForumPostComponent_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 14)(1, "ion-label")(2, "ion-button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddonModForumPostComponent_Conditional_1_Conditional_20_Template_ion_button_click_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.showReplyForm($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "ion-icon", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-controls", "addon-forum-reply-edit-form-" + ctx_r0.uniqueId)("aria-expanded", ctx_r0.formData.replyingTo === ctx_r0.post.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](5, 3, "addon.mod_forum.reply"), " ");
  }
}
function AddonModForumPostComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-card-header", 3)(1, "ion-item", 4)(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](3, AddonModForumPostComponent_Conditional_1_Conditional_3_Template, 4, 5, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](5, AddonModForumPostComponent_Conditional_1_Conditional_5_Template, 1, 2, "core-user-avatar", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](7, AddonModForumPostComponent_Conditional_1_Conditional_7_Template, 2, 1, "span", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](8, AddonModForumPostComponent_Conditional_1_Conditional_8_Template, 2, 1, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](9, AddonModForumPostComponent_Conditional_1_Conditional_9_Template, 3, 4, "p")(10, AddonModForumPostComponent_Conditional_1_Conditional_10_Template, 4, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](11, AddonModForumPostComponent_Conditional_1_Conditional_11_Template, 3, 2, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "ion-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](13, AddonModForumPostComponent_Conditional_1_Conditional_13_Template, 4, 3, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](14, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](15, AddonModForumPostComponent_Conditional_1_Conditional_15_Template, 4, 6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](16, AddonModForumPostComponent_Conditional_1_Conditional_16_Template, 2, 4, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](18, AddonModForumPostComponent_Conditional_1_Conditional_18_Template, 6, 4, "ion-item", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](19, AddonModForumPostComponent_Conditional_1_Conditional_19_Template, 2, 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](20, AddonModForumPostComponent_Conditional_1_Conditional_20_Template, 6, 5, "ion-item", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("id", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinterpolate1"]("addon-mod_forum-post-", ctx_r0.post.id));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("highlight", ctx_r0.highlight);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.displaySubject ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.post.author && ctx_r0.post.author.fullname ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.post.author && ctx_r0.post.author.fullname ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.post.author && ctx_r0.post.author.groups ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.post.timecreated ? 9 : 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.trackPosts && ctx_r0.post.unread || ctx_r0.optionsMenuEnabled ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("ion-padding-top", ctx_r0.post.parentid === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.post.isprivatereply ? 13 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.post.message)("contextInstanceId", ctx_r0.forum && ctx_r0.forum.cmid)("courseId", ctx_r0.courseId)("sanitize", !ctx_r0.post.id || ctx_r0.post.id < 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.post.haswordcount && ctx_r0.post.wordcount ? 15 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.post.attachments && ctx_r0.post.attachments.length > 0 ? 16 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.tagsEnabled && ctx_r0.post.tags && ctx_r0.post.tags.length > 0 ? 18 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.forum && ctx_r0.ratingInfo ? 19 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.post.id > 0 && ctx_r0.post.capabilities.reply && !ctx_r0.post.isprivatereply ? 20 : -1);
  }
}
function AddonModForumPostComponent_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-checkbox", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function AddonModForumPostComponent_Conditional_2_Conditional_12_Template_ion_checkbox_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r0.formData.isprivatereply, $event) || (ctx_r0.formData.isprivatereply = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.formData.isprivatereply);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r0.formData.isEditing);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 3, "addon.mod_forum.privatereply"), " ");
  }
}
function AddonModForumPostComponent_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-accordion-group", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ionChange", function AddonModForumPostComponent_Conditional_2_Conditional_13_Template_ion_accordion_group_ionChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.onAdvancedChanged($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "ion-accordion", 43)(2, "ion-item", 44)(3, "ion-label")(4, "h3", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](8, "core-attachments", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r0.advanced ? "advanced" : "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](6, 9, "addon.mod_forum.advanced"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("files", ctx_r0.formData.files)("maxSize", ctx_r0.forum.maxbytes)("maxSubmissions", ctx_r0.forum.maxattachments)("component", ctx_r0.component)("componentId", ctx_r0.forum.cmid)("allowOffline", true)("courseId", ctx_r0.courseId);
  }
}
function AddonModForumPostComponent_Conditional_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 1, "core.savechanges"));
  }
}
function AddonModForumPostComponent_Conditional_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 1, "addon.mod_forum.posttoforum"));
  }
}
function AddonModForumPostComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "form", 2, 0)(2, "ion-item", 4)(3, "ion-input", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function AddonModForumPostComponent_Conditional_2_Template_ion_input_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r0.formData.subject, $event) || (ctx_r0.formData.subject = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "ion-item")(7, "ion-label", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "core-rich-text-editor", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("contentChanged", function AddonModForumPostComponent_Conditional_2_Template_core_rich_text_editor_contentChanged_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.onMessageChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](12, AddonModForumPostComponent_Conditional_2_Conditional_12_Template, 4, 5, "ion-item", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](13, AddonModForumPostComponent_Conditional_2_Conditional_13_Template, 9, 11, "ion-accordion-group", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "ion-grid")(15, "ion-row")(16, "ion-col")(17, "ion-button", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddonModForumPostComponent_Conditional_2_Template_ion_button_click_17_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.cancel());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](19, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](20, "ion-col")(21, "ion-button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddonModForumPostComponent_Conditional_2_Template_ion_button_click_21_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.send());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](22, AddonModForumPostComponent_Conditional_2_Conditional_22_Template, 3, 3, "span")(23, AddonModForumPostComponent_Conditional_2_Conditional_23_Template, 3, 3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("id", "addon-forum-reply-edit-form-" + ctx_r0.uniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](4, 18, "addon.mod_forum.subject"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.formData.subject);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](5, 20, "addon.mod_forum.subject"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](9, 22, "addon.mod_forum.message"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("control", ctx_r0.messageControl)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](11, 24, "addon.mod_forum.replyplaceholder"))("name", "mod_forum_reply_" + ctx_r0.post.id)("component", ctx_r0.component)("componentId", ctx_r0.componentId)("autoSave", true)("contextInstanceId", ctx_r0.forum && ctx_r0.forum.cmid)("draftExtraParams", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](28, _c2, ctx_r0.post.id));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.accessInfo.canpostprivatereply && ctx_r0.post.parentid ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.forum.id && ctx_r0.forum.maxattachments > 0 ? 13 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](19, 26, "core.cancel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r0.formData.subject === "" || ctx_r0.formData.message === null);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.formData.isEditing ? 22 : 23);
  }
}
/**
 * Components that shows a discussion post, its attachments and the action buttons allowed (reply, etc.).
 */
class AddonModForumPostComponent {
  constructor() {
    this.trackPosts = false; // True if post is being tracked.
    this.leavingPage = false; // Whether the page that contains this post is being left.
    this.highlight = false;
    this.onPostChange = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter(); // Event emitted when a reply is posted or modified.
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('replyFormEl', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.isOnline = _services_network__WEBPACK_IMPORTED_MODULE_37__.CoreNetwork.onlineSignal;
    this.messageControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(null);
    this.advanced = false; // Display all form fields.
    this.displaySubject = true;
    this.optionsMenuEnabled = false;
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_3__.ElementRef).nativeElement;
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.effect)(() => {
      this.setOptionsMenuEnabled(this.isOnline());
    });
  }
  get showForm() {
    return this.post.id > 0 ? !this.formData.isEditing && this.formData.replyingTo === this.post.id || !!this.formData.isEditing && this.formData.id === this.post.id : !!this.formData.isEditing && this.formData.replyingTo === this.post.parentid;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.tagsEnabled = _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_9__.CoreTag.areTagsAvailableInSite();
    this.uniqueId = this.post.id > 0 ? `reply${this.post.id}` : `edit${this.post.parentid}`;
    // This re string is deprecated in Moodle from 5.0 (MDL-83230). This means we're not going to add this string anymore.
    // In the future we should not check "Re: " or it's translation is included in the subject.
    const reTranslated = _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_forum.re');
    this.displaySubject = !this.parentSubject || this.post.subject !== this.parentSubject && this.post.subject !== `Re: ${this.parentSubject}` && this.post.subject !== `${reTranslated} ${this.parentSubject}`;
    this.defaultReplySubject = this.post.subject;
    this.setOptionsMenuEnabled(this.isOnline());
  }
  /**
   * Sets the options menu enabled or disabled based on the post capabilities and online status.
   *
   * @param isOnline Whether the app is online. If not provided, it will be determined from the CoreNetwork service.
   */
  setOptionsMenuEnabled(isOnline) {
    if (this.post.id < 0) {
      // Offline post, always display the menu to allow discarding it.
      this.optionsMenuEnabled = true;
    } else if (this.post.capabilities.delete !== undefined) {
      // Capabilities are loaded, check if the user can edit/delete/setreadstate and is online.
      this.optionsMenuEnabled = _services_forum_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModForumHelper.canDeletePost(this.post) || _services_forum_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModForumHelper.canUpdatePost(this.post) || _services_forum_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModForumHelper.canSetReadState(this.post) && isOnline;
    } else {
      // Cannot know if the user can edit/delete/setreadstate or not, display the menu if the WebServices are available.
      this.optionsMenuEnabled = _services_forum__WEBPACK_IMPORTED_MODULE_8__.AddonModForum.isGetDiscussionPostAvailable() && isOnline && (_services_forum_ws__WEBPACK_IMPORTED_MODULE_36__.AddonModForumWS.isDeletePostAvailable() || _services_forum_ws__WEBPACK_IMPORTED_MODULE_36__.AddonModForumWS.isUpdatePostAvailable() || _services_forum__WEBPACK_IMPORTED_MODULE_8__.AddonModForum.isSetReadStateAvailable());
    }
  }
  /**
   * @inheritdoc
   */
  ngOnChanges(changes) {
    if (changes.leavingPage && this.leavingPage) {
      // Download all courses is enabled now, initialize it.
      _static_form__WEBPACK_IMPORTED_MODULE_18__.CoreForms.triggerFormCancelledEvent(this.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
    }
  }
  /**
   * Deletes an online post.
   */
  deletePost() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Log analytics even if the user cancels for consistency with LMS.
      _this.analyticsLogEvent('mod_forum_delete_post', `/mod/forum/post.php?delete=${_this.post.id}`);
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_forum.deletesure'));
        const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_26__.CoreLoadings.show('core.deleting', true);
        try {
          const response = yield _services_forum__WEBPACK_IMPORTED_MODULE_8__.AddonModForum.deletePost(_this.post.id);
          const data = {
            forumId: _this.forum.id,
            discussionId: _this.discussionId,
            cmId: _this.forum.cmid,
            deleted: response.status,
            post: _this.post
          };
          _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_FORUM_CHANGE_DISCUSSION_EVENT, data, _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
          _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_23__.CoreToasts.show({
            message: 'addon.mod_forum.deletedpost',
            translateMessage: true
          });
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.showError(error);
        } finally {
          modal.dismiss();
        }
      } catch {
        // Do nothing.
      }
    })();
  }
  /**
   * Set data to new/edit post, clearing temporary files and updating original data.
   *
   * @param replyingTo Id of post beeing replied.
   * @param isEditing True it's an offline reply beeing edited, false otherwise.
   * @param subject Subject of the reply.
   * @param message Message of the reply.
   * @param files Reply attachments.
   * @param isPrivate True if it's private reply.
   * @param postId The post ID if user is editing an online post.
   */
  setFormData(replyingTo, isEditing, subject, message, files, isPrivate, postId) {
    // Delete the local files from the tmp folder if any.
    _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_11__.CoreFileUploader.clearTmpFiles(this.formData.files);
    this.formData.replyingTo = replyingTo || 0;
    this.formData.isEditing = !!isEditing;
    this.formData.subject = subject || this.defaultReplySubject || '';
    this.formData.message = message || null;
    this.formData.files = (files ?? []).slice(); // Make a copy to avoid modifying the original array.
    this.formData.isprivatereply = !!isPrivate;
    this.formData.id = postId;
    // Update rich text editor.
    this.messageControl.setValue(this.formData.message);
    // Update original data.
    this.originalData.subject = this.formData.subject;
    this.originalData.message = this.formData.message;
    this.originalData.files = this.formData.files.slice();
    this.originalData.isprivatereply = this.formData.isprivatereply;
    // Show advanced fields if any of them has not the default value.
    this.advanced = this.formData.files.length > 0;
    if (!isEditing || !postId || postId <= 0) {
      this.preparePostData = undefined;
    }
  }
  /**
   * Show the post options menu.
   *
   * @param event Click Event.
   */
  showOptionsMenu(event) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModForumPostOptionsMenuComponent
      } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ../post-options-menu/post-options-menu */ 80697));
      const popoverData = yield _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_25__.CorePopovers.open({
        component: AddonModForumPostOptionsMenuComponent,
        componentProps: {
          post: _this2.post,
          forumId: _this2.forum.id,
          cmId: _this2.forum.cmid
        },
        event,
        waitForDismissCompleted: true
      });
      if (popoverData?.action) {
        switch (popoverData.action) {
          case _post_options_menu_post_options_menu__WEBPACK_IMPORTED_MODULE_35__.AddonModForumPostOptionsMenuAction.EDIT:
            _this2.editPost();
            break;
          case _post_options_menu_post_options_menu__WEBPACK_IMPORTED_MODULE_35__.AddonModForumPostOptionsMenuAction.DELETE:
            _this2.deletePost();
            break;
          case _post_options_menu_post_options_menu__WEBPACK_IMPORTED_MODULE_35__.AddonModForumPostOptionsMenuAction.DELETE_OFFLINE:
            _this2.discardOfflineReply();
            break;
          case _post_options_menu_post_options_menu__WEBPACK_IMPORTED_MODULE_35__.AddonModForumPostOptionsMenuAction.MARKREAD:
            _this2.setReadState(true);
            break;
          case _post_options_menu_post_options_menu__WEBPACK_IMPORTED_MODULE_35__.AddonModForumPostOptionsMenuAction.MARKUNREAD:
            _this2.setReadState(false);
            break;
        }
      }
    })();
  }
  /**
   * Set this post as being replied to.
   *
   * @param event Click event.
   */
  showReplyForm(event) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.preventDefault();
      event.stopPropagation();
      if (_this3.formData.isEditing) {
        // User is editing a post, data needs to be resetted. Ask confirm if there is unsaved data.
        try {
          yield _this3.confirmDiscard();
          _this3.setFormData(_this3.post.id);
          _this3.scrollToForm();
        } catch {
          // Cancelled.
        }
        return;
      }
      if (!_this3.formData.replyingTo) {
        // User isn't replying, it's a brand new reply. Initialize the data.
        _this3.setFormData(_this3.post.id);
      } else {
        // The post being replied has changed but the data will be kept.
        _this3.formData.replyingTo = _this3.post.id;
        if (_this3.formData.subject === _this3.originalData.subject) {
          // Update subject only if it hadn't been modified
          _this3.formData.subject = _this3.defaultReplySubject;
          _this3.originalData.subject = _this3.defaultReplySubject;
        }
        _this3.messageControl.setValue(_this3.formData.message);
      }
      _this3.scrollToForm();
      _this3.analyticsLogEvent('mod_forum_add_discussion_post', `/mod/forum/post.php?reply=${_this3.post.id}`);
    })();
  }
  /**
   * Set this post as being edited to.
   */
  editPost() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Ask confirm if there is unsaved data.
      try {
        yield _this4.confirmDiscard();
      } catch {
        // Cancelled.
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_26__.CoreLoadings.show();
      try {
        let message = _this4.post.message;
        if (_this4.post.id > 0) {
          // Call prepare post for edition to retrieve the message without any added content (like filters and plagiarism).
          _this4.preparePostData = yield _services_forum__WEBPACK_IMPORTED_MODULE_8__.AddonModForum.preparePostForEdition(_this4.post.id, 'post');
          const {
            text
          } = _services_file_helper__WEBPACK_IMPORTED_MODULE_19__.CoreFileHelper.replaceDraftfileUrls(_services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getRequiredCurrentSite().getURL(), _this4.preparePostData.messagetext, _this4.post.messageinlinefiles?.length ? _this4.post.messageinlinefiles : _this4.preparePostData.files ?? []);
          message = text;
        }
        _this4.formData.syncId = _services_forum_sync__WEBPACK_IMPORTED_MODULE_12__.AddonModForumSync.getDiscussionSyncId(_this4.discussionId);
        _services_sync__WEBPACK_IMPORTED_MODULE_13__.CoreSync.blockOperation(_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_FORUM_COMPONENT, _this4.formData.syncId);
        _this4.setFormData(_this4.post.parentid, true, _this4.post.subject, message, _this4.post.attachments, _this4.post.isprivatereply, _this4.post.id > 0 ? _this4.post.id : undefined);
        _this4.scrollToForm();
        _this4.analyticsLogEvent('mod_forum_update_discussion_post', `/mod/forum/post.php?edit=${_this4.post.id}`);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_forum.errorgetpost')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Message changed.
   *
   * @param text The new text.
   */
  onMessageChange(text) {
    this.formData.message = text ?? null;
  }
  /**
   * Reply to this post or edit post data.
   */
  send() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.formData.subject) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_forum.erroremptysubject'));
        return;
      }
      if (!_this5.formData.message) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_forum.erroremptymessage'));
        return;
      }
      let message = _this5.formData.message;
      const subject = _this5.formData.subject;
      const replyingTo = _this5.formData.replyingTo ?? 0;
      const files = _this5.formData.files || [];
      const isEditOnline = _this5.formData.id && _this5.formData.id > 0;
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_26__.CoreLoadings.show('core.sending', true);
      if (isEditOnline && _this5.preparePostData) {
        // Restore the draft file URLs, otherwise the treated URLs would be saved in the content, which can cause problems.
        message = _services_file_helper__WEBPACK_IMPORTED_MODULE_19__.CoreFileHelper.restoreDraftfileUrls(_services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getRequiredCurrentSite().getURL(), message, _this5.preparePostData.messagetext, _this5.post.messageinlinefiles?.length ? _this5.post.messageinlinefiles : _this5.preparePostData.files ?? []);
      }
      // Add some HTML to the message if needed.
      message = _static_text__WEBPACK_IMPORTED_MODULE_14__.CoreText.formatHtmlLines(message);
      try {
        let sent = false;
        if (_this5.formData.id && _this5.formData.id > 0) {
          const attachments = yield _this5.uploadAttachmentsForEditOnline(_this5.formData.id);
          sent = yield _services_forum__WEBPACK_IMPORTED_MODULE_8__.AddonModForum.updatePost(_this5.formData.id, subject, message, {
            attachmentsid: attachments,
            inlineattachmentsid: _this5.preparePostData?.draftitemid
          });
        } else {
          const {
            attachments,
            saveOffline
          } = yield _this5.uploadAttachmentsForReply(replyingTo);
          if (saveOffline) {
            // Save post in offline.
            yield _services_forum_offline__WEBPACK_IMPORTED_MODULE_16__.AddonModForumOffline.replyPost(replyingTo, _this5.discussionId, _this5.forum.id, _this5.forum.name, _this5.courseId, subject, message, {
              attachmentsid: attachments,
              private: !!_this5.formData.isprivatereply
            });
            // Set sent to false since it wasn't sent to server.
            sent = false;
          } else {
            // Try to send it to server.
            // Don't allow offline if there are attachments since they were uploaded fine.
            sent = yield _services_forum__WEBPACK_IMPORTED_MODULE_8__.AddonModForum.replyPost(replyingTo, _this5.discussionId, _this5.forum.id, _this5.forum.name, _this5.courseId, subject, message, {
              attachmentsid: attachments,
              private: !!_this5.formData.isprivatereply
            }, undefined, !files.length);
          }
        }
        if (sent && _this5.forum.id) {
          // Data sent to server, delete stored files (if any).
          _services_forum_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModForumHelper.deleteReplyStoredFiles(_this5.forum.id, replyingTo);
        }
        // Reset data.
        _this5.setFormData();
        _this5.onPostChange.emit();
        _static_form__WEBPACK_IMPORTED_MODULE_18__.CoreForms.triggerFormSubmittedEvent(_this5.formElement(), sent, _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
        _this5.unblockOperation();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant(isEditOnline ? 'addon.mod_forum.couldnotupdate' : 'addon.mod_forum.couldnotadd')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  setReadState(read) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const success = yield _services_forum__WEBPACK_IMPORTED_MODULE_8__.AddonModForum.setReadState(_this6.post.id, read);
      if (success) {
        // Invalidate the discussion posts to update the read state.
        _services_forum__WEBPACK_IMPORTED_MODULE_8__.AddonModForum.invalidateDiscussionPosts(_this6.discussionId, _this6.forum.id);
      }
      _this6.post.unread = !read;
    })();
  }
  /**
   * Upload attachments when editing an online post.
   *
   * @param postId Post ID being edited.
   * @returns Draft area id (if any attachment has changed).
   */
  uploadAttachmentsForEditOnline(postId) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const files = _this7.formData.files || [];
      const previousAttachments = _this7.post.attachments ?? [];
      if (!_features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_11__.CoreFileUploader.areFileListDifferent(files, previousAttachments)) {
        return;
      }
      // Use prepare post for edition to avoid re-uploading all files.
      let filesToKeep = files.filter(file => !_static_file_utils__WEBPACK_IMPORTED_MODULE_17__.CoreFileUtils.isFileEntry(file));
      let removedFiles;
      if (previousAttachments.length && !filesToKeep.length) {
        // Post had attachments but they were all removed. We cannot use the filesToKeep option because it doesn't allow
        // removing all files. In this case we'll just keep 1 file and remove it later.
        filesToKeep = [previousAttachments[0]];
        removedFiles = [{
          filename: previousAttachments[0].filename ?? '',
          filepath: previousAttachments[0].filepath ?? ''
        }];
      }
      const preparePostData = yield _services_forum__WEBPACK_IMPORTED_MODULE_8__.AddonModForum.preparePostForEdition(postId, 'attachment', {
        filesToKeep
      });
      if (removedFiles?.length) {
        yield _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_11__.CoreFileUploader.deleteDraftFiles(preparePostData.draftitemid, removedFiles);
      }
      yield _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_11__.CoreFileUploader.uploadFiles(preparePostData.draftitemid, files);
      return preparePostData.draftitemid;
    })();
  }
  /**
   * Upload attachments for a reply that isn't an online post being edited.
   *
   * @param replyingTo Replying to post ID.
   * @returns Draft area id (if any attachment was uploaded) and whether data should be saved offline.
   */
  uploadAttachmentsForReply(replyingTo) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const files = _this8.formData.files || [];
      if (!files.length) {
        return {
          attachments: undefined,
          saveOffline: false
        };
      }
      try {
        const attachments = yield _services_forum_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModForumHelper.uploadOrStoreReplyFiles(_this8.forum.id, replyingTo, files, false);
        return {
          attachments,
          saveOffline: false
        };
      } catch (error) {
        // Cannot upload them in online, save them in offline.
        if (!_this8.forum.id || _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_28__.CoreWSError.isWebServiceError(error)) {
          // Cannot store them in offline. Reject.
          throw error;
        }
        const attachments = yield _services_forum_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModForumHelper.uploadOrStoreReplyFiles(_this8.forum.id, replyingTo, files, true);
        return {
          attachments,
          saveOffline: true
        };
      }
    })();
  }
  /**
   * Cancel reply.
   */
  cancel() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this9.confirmDiscard();
        // Reset data.
        _this9.setFormData();
        _static_form__WEBPACK_IMPORTED_MODULE_18__.CoreForms.triggerFormCancelledEvent(_this9.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
        _this9.unblockOperation();
      } catch {
        // Cancelled.
      }
    })();
  }
  /**
   * Discard offline reply.
   */
  discardOfflineReply() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this0.post.parentid === undefined) {
        return;
      }
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('core.areyousure'));
        const promises = [];
        promises.push(_services_forum_offline__WEBPACK_IMPORTED_MODULE_16__.AddonModForumOffline.deleteReply(_this0.post.parentid));
        if (_this0.forum.id) {
          promises.push(_services_forum_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModForumHelper.deleteReplyStoredFiles(_this0.forum.id, _this0.post.parentid));
        }
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_27__.CorePromiseUtils.allPromisesIgnoringErrors(promises);
        // Reset data.
        _this0.setFormData();
        _this0.onPostChange.emit();
        _this0.unblockOperation();
      } catch {
        // Cancelled.
      }
    })();
  }
  /**
   * Function called when rating is updated online.
   */
  ratingUpdated() {
    _services_forum__WEBPACK_IMPORTED_MODULE_8__.AddonModForum.invalidateDiscussionPosts(this.discussionId, this.forum.id);
  }
  /**
   * Function called when advanced accordion is toggled.
   *
   * @param event Event.
   */
  onAdvancedChanged(event) {
    this.advanced = event.detail.value === 'advanced';
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.unblockOperation();
  }
  /**
   * Confirm discard changes if any.
   */
  confirmDiscard() {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_services_forum_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModForumHelper.hasPostDataChanged(_this1.formData, _this1.originalData)) {
        // Show confirmation if some data has been modified.
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.confirm(_singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('core.confirmloss'));
      }
      _this1.unblockOperation();
    })();
  }
  /**
   * Unblock operation if there's any blocked operation.
   */
  unblockOperation() {
    if (!this.formData.syncId) {
      return;
    }
    _services_sync__WEBPACK_IMPORTED_MODULE_13__.CoreSync.unblockOperation(_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_FORUM_COMPONENT, this.formData.syncId);
    delete this.formData.syncId;
  }
  /**
   * Scroll to reply/edit form.
   */
  scrollToForm() {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_dom__WEBPACK_IMPORTED_MODULE_20__.CoreDom.scrollToElement(_this10.element, `#addon-forum-reply-edit-form-${_this10.uniqueId}`);
    })();
  }
  /**
   * Log analytics event.
   *
   * @param wsName WS name.
   * @param url URL.
   */
  analyticsLogEvent(wsName, url) {
    if (this.post.id <= 0) {
      return;
    }
    _services_analytics__WEBPACK_IMPORTED_MODULE_21__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_21__.CoreAnalyticsEventType.VIEW_ITEM,
      ws: wsName,
      name: this.post.subject,
      data: {
        id: this.post.id,
        forumid: this.forum.id,
        category: 'forum'
      },
      url
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModForumPostComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModForumPostComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: AddonModForumPostComponent,
    selectors: [["addon-mod-forum-post"]],
    viewQuery: function AddonModForumPostComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      post: "post",
      courseId: "courseId",
      discussionId: "discussionId",
      discussion: "discussion",
      component: "component",
      componentId: "componentId",
      formData: "formData",
      originalData: "originalData",
      trackPosts: [2, "trackPosts", "trackPosts", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_24__.toBoolean],
      forum: "forum",
      accessInfo: "accessInfo",
      parentSubject: "parentSubject",
      ratingInfo: "ratingInfo",
      leavingPage: [2, "leavingPage", "leavingPage", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_24__.toBoolean],
      highlight: [2, "highlight", "highlight", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_24__.toBoolean]
    },
    outputs: {
      onPostChange: "onPostChange"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]],
    decls: 3,
    vars: 2,
    consts: [["replyFormEl", ""], [1, "addon-mod_forum-post"], [3, "id"], [1, "ion-text-wrap", "ion-no-padding", 3, "id"], [1, "ion-text-wrap"], [1, "addon-mod-forum-post-title"], [1, "addon-mod-forum-post-info"], ["slot", "start", 3, "user", "courseId"], [1, "addon-mod-forum-post-author"], [1, "core-discussionusername"], [1, "addon-mod-forum-post-title-options"], [1, "ion-padding-bottom"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId", "sanitize"], [1, "addon-mod-forum-post-more-info"], [1, "ion-no-padding", "ion-text-end", "addon-forum-reply-button"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId", "sanitize"], ["name", "fas-map-pin"], ["name", "fas-star", 1, "addon-forum-star"], ["class", "core-groupname", 4, "ngFor", "ngForOf"], [1, "core-groupname"], ["name", "fas-users"], ["contextLevel", "course", 3, "text", "contextInstanceId", "wsNotFiltered"], ["name", "fas-clock", "aria-hidden", "true"], ["name", "fas-circle", "color", "primary"], ["fill", "clear", 3, "ariaLabel"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "ellipsis-vertical", "slot", "icon-only", "aria-hidden", "true"], ["color", "danger"], [3, "files", "component", "componentId", "showInline"], ["slot", "start"], [3, "tags"], ["contextLevel", "module", 3, "onUpdate", "ratingInfo", "instanceId", "itemId", "itemSetId", "courseId", "aggregateMethod", "scaleId", "userId"], ["contextLevel", "module", 3, "ratingInfo", "instanceId", "itemId", "courseId", "aggregateMethod", "scaleId"], ["fill", "clear", "size", "small", 3, "click"], ["name", "fas-reply", "slot", "start", "aria-hidden", "true"], ["labelPlacement", "stacked", "type", "text", "name", "subject", 3, "ngModelChange", "placeholder", "ngModel", "label"], ["position", "stacked"], ["elementId", "message", "contextLevel", "module", 3, "contentChanged", "control", "placeholder", "name", "component", "componentId", "autoSave", "contextInstanceId", "draftExtraParams"], [3, "value"], ["expand", "block", "fill", "outline", 3, "click"], ["expand", "block", 3, "click", "disabled"], ["name", "isprivatereply", 3, "ngModelChange", "ngModel", "disabled"], [3, "ionChange", "value"], ["value", "advanced", "toggleIconSlot", "start"], ["slot", "header"], [1, "item-heading"], ["slot", "content"], [3, "files", "maxSize", "maxSubmissions", "component", "componentId", "allowOffline", "courseId"]],
    template: function AddonModForumPostComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, AddonModForumPostComponent_Conditional_1_Template, 21, 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](2, AddonModForumPostComponent_Conditional_2_Template, 24, 30, "form", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](!ctx.formData.isEditing || !ctx.showForm ? 1 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.showForm ? 2 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_32__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_38__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonAccordion, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonAccordionGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonCardContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonCardHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonCheckbox, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonGrid, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonNote, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_39__.TextValueAccessor, _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_40__.CoreAttachmentsComponent, _core_components_files_files__WEBPACK_IMPORTED_MODULE_41__.CoreFilesComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_42__.CoreUserAvatarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_43__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_44__.CoreFormatTextDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_45__.CoreUpdateNonReactiveAttributesDirective, _features_tag_components_list_list__WEBPACK_IMPORTED_MODULE_31__.CoreTagListComponent, _features_rating_components_rate_rate__WEBPACK_IMPORTED_MODULE_34__.CoreRatingRateComponent, _features_rating_components_aggregate_aggregate__WEBPACK_IMPORTED_MODULE_33__.CoreRatingAggregateComponent, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_30__.CoreEditorRichTextEditorComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_46__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_47__.CoreFormatDatePipe],
    styles: ["\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%] {\n  background-color: var(--ion-item-background);\n  border-bottom: var(--addon-forum-border-color, 1px) solid var(--addon-forum-border-color);\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   .addon-forum-star[_ngcontent-%COMP%] {\n  color: var(--core-star-color);\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   .core-groupname[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item.highlight[_ngcontent-%COMP%]::part(native) {\n  background-color: var(--addon-forum-highlight-color);\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  margin-top: 4px;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  margin-bottom: 8px;\n  font-weight: bold;\n  flex-grow: 1;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  margin-top: 0;\n  margin-bottom: 0;\n  margin-inline-start: 0;\n  margin-inline-end: 6px;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   core-user-avatar[_ngcontent-%COMP%] {\n  --core-avatar-size: var(--addon-forum-avatar-size);\n  margin-top: 0;\n  margin-bottom: 0;\n  margin-inline-start: 0;\n  margin-inline-end: 8px;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   .addon-mod-forum-post-title[_ngcontent-%COMP%], \n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   .addon-mod-forum-post-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   .addon-mod-forum-post-info[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  align-items: start;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   .addon-mod-forum-post-title[_ngcontent-%COMP%]    + .addon-mod-forum-post-info[_ngcontent-%COMP%] {\n  margin-top: 0px;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   .addon-mod-forum-post-info[_ngcontent-%COMP%]   .addon-mod-forum-post-author[_ngcontent-%COMP%] {\n  flex-grow: 1;\n  overflow: hidden;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   .addon-mod-forum-post-title-options[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-direction: row;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   .addon-mod-forum-post-title-options[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  margin: 0px;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding-top: 14px;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   .item-inner[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\n[_nghost-%COMP%]   .addon-mod_forum-post[_ngcontent-%COMP%]   .addon-mod-forum-post-more-info[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  font-size: 1rem;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuc3RyaW5nLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuY29sb3Iuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmZ1bmN0aW9ucy5mb250LnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5taXhpbnMuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmNvbXBvbmVudHMubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9jdXN0b20ubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvZ2xvYmFscy5jdXN0b20uc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnZhcmlhYmxlcy5zY3NzIiwid2VicGFjazovLy4vc3JjL2FkZG9ucy9tb2QvZm9ydW0vY29tcG9uZW50cy9wb3N0L3Bvc3Quc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTs7OztFQUFBO0FDSUE7Ozs7O0VBQUE7QUNEQTs7Ozs7RUFBQTtBQ0hBOzs7OztFQUFBO0FBWUE7Ozs7Ozs7RUFBQTtBQVlBOzs7Ozs7O0VBQUE7QUFlQTs7Ozs7OztFQUFBO0FBZUE7Ozs7Ozs7O0VBQUE7QUNsREE7Ozs7O0VBQUE7QUFPQTs7Ozs7Ozs7OztFQUFBO0FBaUJBOzs7Ozs7Ozs7O0VBQUE7QUMxQkE7Ozs7O0VBQUE7QUNHQTs7OztFQUFBO0FBdU5BOztFQUFBO0FDNU5BOzs7O0VBQUE7QUNBQTs7OztFQUFBO0FBa0VBOzs7O0VBQUE7QUNoRUE7RUFDSSw0Q0FBQTtFQUNBLHlGQUFBO0FBZ0hKO0FBOUdJO0VBQ0ksNkJBQUE7QUFnSFI7QUE3R0k7RUFDSSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxRQUFBO0FBK0dSO0FBMUdRO0VBQ0ksb0RBQUE7QUE0R1o7QUF6R1E7RUFDSSxlQUFBO0FBMkdaO0FBekdZO0VBQ0ksZUFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0FBMkdoQjtBQXpHZ0I7RUx3VWQsYUt2VWtDO0VMd1VsQyxnQkt4VTBDO0VMd1R4QyxzQkt4VDJDO0VMMFQzQyxzQksxVG1DO0FBZ0h2QztBQXpHUTtFQUNJLGtEQUFBO0VMK1RWLGFLN1QwQjtFTDhUMUIsZ0JLOVRrQztFTDhTaEMsc0JLOVNtQztFTGdUbkMsc0JLaFQyQjtBQStHL0I7QUE1R1E7O0VBRUksYUFBQTtFQUNBLG1CQUFBO0FBOEdaO0FBM0dRO0VBQ0ksZUFBQTtFQUNBLGtCQUFBO0FBNkdaO0FBMUdRO0VBQ0ksZUFBQTtBQTRHWjtBQXpHUTtFQUNJLFlBQUE7RUFDQSxnQkFBQTtBQTJHWjtBQXhHUTtFQUNJLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxtQkFBQTtBQTBHWjtBQXpHWTtFQUNJLFdBQUE7QUEyR2hCO0FBckdJO0VBQ0ksaUJBQUE7QUF1R1I7QUFwR0k7RUFDSSxnQkFBQTtBQXNHUjtBQW5HSTtFQUNJLGVBQUE7QUFxR1IiLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIEFwcCBHbG9iYWwgdmFyaWFibGVzIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIFBsYWNlIGhlcmUgdGhlIGRpZmZlcmVudCBmaWxlcyB5b3Ugc2hvdWxkIGltcG9ydCB0byB1c2UgZ2xvYmFsIHZhcmlhYmxlcy5cbiAqL1xuXG4kZm9udC1wYXRoOiBcIi4uL2Fzc2V0cy9mb250c1wiO1xuJGFzc2V0cy1wYXRoOiBcIi4uL2Fzc2V0c1wiO1xuXG5AaW1wb3J0IFwiLi9oZWxwZXJzL2hlbHBlcnNcIjtcbkBpbXBvcnQgXCIuL2dsb2JhbHMuY3VzdG9tXCI7XG5AaW1wb3J0IFwiLi9nbG9iYWxzLnZhcmlhYmxlc1wiO1xuIiwiQHVzZSBcInNhc3M6bGlzdFwiO1xuQHVzZSBcInNhc3M6c3RyaW5nXCI7XG5AdXNlIFwic2FzczptZXRhXCI7XG5cbi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgc3RyaW5nIGZ1bmN0aW9ucyBmb3IgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogRXh0cmFjdGVkIGZyb21cbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9pb25pYy10ZWFtL2lvbmljLWZyYW1ld29yay9ibG9iL21haW4vY29yZS9zcmMvdGhlbWVzL2lvbmljLmZ1bmN0aW9ucy5zdHJpbmcuc2Nzc1xuICovXG5cblxuLy8gU3RyaW5nIFV0aWxpdHkgRnVuY3Rpb25zXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4vLyBTdHJpbmcgUmVwbGFjZSBGdW5jdGlvblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQGZ1bmN0aW9uIHN0ci1yZXBsYWNlKCRzdHJpbmcsICRzZWFyY2gsICRyZXBsYWNlOiBcIlwiKSB7XG4gICRpbmRleDogc3RyaW5nLmluZGV4KCRzdHJpbmcsICRzZWFyY2gpO1xuXG4gIEBpZiAkaW5kZXgge1xuICAgIEByZXR1cm4gc3RyaW5nLnNsaWNlKCRzdHJpbmcsIDEsICRpbmRleCAtIDEpICsgJHJlcGxhY2UgKyBzdHItcmVwbGFjZShzdHJpbmcuc2xpY2UoJHN0cmluZywgJGluZGV4ICsgc3RyaW5nLmxlbmd0aCgkc2VhcmNoKSksICRzZWFyY2gsICRyZXBsYWNlKTtcbiAgfVxuXG4gIEByZXR1cm4gJHN0cmluZztcbn1cblxuLy8gU3RyaW5nIFNwbGl0IEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cbkBmdW5jdGlvbiBzdHItc3BsaXQoJHN0cmluZywgJHNlcGFyYXRvcikge1xuICAvLyBlbXB0eSBhcnJheS9saXN0XG4gICRzcGxpdC1hcnI6ICgpO1xuICAvLyBmaXJzdCBpbmRleCBvZiBzZXBhcmF0b3IgaW4gc3RyaW5nXG4gICRpbmRleDogc3RyaW5nLmluZGV4KCRzdHJpbmcsICRzZXBhcmF0b3IpO1xuICAvLyBsb29wIHRocm91Z2ggc3RyaW5nXG4gIEB3aGlsZSAkaW5kZXggIT0gbnVsbCB7XG4gICAgLy8gZ2V0IHRoZSBzdWJzdHJpbmcgZnJvbSB0aGUgZmlyc3QgY2hhcmFjdGVyIHRvIHRoZSBzZXBhcmF0b3JcbiAgICAkaXRlbTogc3RyaW5nLnNsaWNlKCRzdHJpbmcsIDEsICRpbmRleCAtIDEpO1xuICAgIC8vIHB1c2ggaXRlbSB0byBhcnJheVxuICAgICRzcGxpdC1hcnI6IGxpc3QuYXBwZW5kKCRzcGxpdC1hcnIsICRpdGVtKTtcbiAgICAvLyByZW1vdmUgaXRlbSBhbmQgc2VwYXJhdG9yIGZyb20gc3RyaW5nXG4gICAgJHN0cmluZzogc3RyaW5nLnNsaWNlKCRzdHJpbmcsICRpbmRleCArIDEpO1xuICAgIC8vIGZpbmQgbmV3IGluZGV4IG9mIHNlcGFyYXRvclxuICAgICRpbmRleDogc3RyaW5nLmluZGV4KCRzdHJpbmcsICRzZXBhcmF0b3IpO1xuICB9XG4gIC8vIGFkZCB0aGUgcmVtYWluaW5nIHN0cmluZyB0byBsaXN0ICh0aGUgbGFzdCBpdGVtKVxuICAkc3BsaXQtYXJyOiBsaXN0LmFwcGVuZCgkc3BsaXQtYXJyLCAkc3RyaW5nKTtcblxuICBAcmV0dXJuICRzcGxpdC1hcnI7XG59XG5cblxuLy8gU3RyaW5nIEV4dHJhY3QgRnVuY3Rpb25cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBmdW5jdGlvbiBzdHItZXh0cmFjdCgkc3RyaW5nLCAkc3RhcnQsICRlbmQpIHtcbiAgJHN0YXJ0LWluZGV4OiBzdHJpbmcuaW5kZXgoJHN0cmluZywgJHN0YXJ0KTtcblxuICBAaWYgJHN0YXJ0LWluZGV4IHtcbiAgICAkcG9zdDogc3RyaW5nLnNsaWNlKCRzdHJpbmcsICRzdGFydC1pbmRleCArIHN0cmluZy5sZW5ndGgoJHN0YXJ0KSk7XG4gICAgJGVuZC1pbmRleDogc3RyaW5nLmluZGV4KCRwb3N0LCAkZW5kKTtcblxuICAgIEBpZiAkZW5kLWluZGV4IHtcbiAgICAgIEByZXR1cm4gc3RyaW5nLnNsaWNlKCRwb3N0LCAxLCAkZW5kLWluZGV4IC0gMSk7XG4gICAgfVxuICB9XG5cbiAgQHJldHVybiBudWxsO1xufVxuXG5cbi8vIFN0cmluZyBDb250YWlucyBGdW5jdGlvblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQGZ1bmN0aW9uIHN0ci1jb250YWlucygkc3RyaW5nLCAkbmVlZGxlKSB7XG4gIEBpZiAobWV0YS50eXBlLW9mKCRzdHJpbmcpID09IHN0cmluZykge1xuICAgIEByZXR1cm4gc3RyaW5nLmluZGV4KCRzdHJpbmcsICRuZWVkbGUpICE9IG51bGw7XG4gIH1cblxuICBAcmV0dXJuIGZhbHNlO1xufVxuXG5cbi8vIFVSTCBFbmNvZGUgRnVuY3Rpb25cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBmdW5jdGlvbiB1cmwtZW5jb2RlKCR2YWwpIHtcbiAgJHNwYWNlczogc3RyLXJlcGxhY2UoJHZhbCwgXCIgXCIsIFwiJTIwXCIpO1xuICAkZW5jb2RlZDogc3RyLXJlcGxhY2UoJHNwYWNlcywgXCIjXCIsIFwiJTIzXCIpO1xuICBAcmV0dXJuICRlbmNvZGVkO1xufVxuXG5cbi8vIEFkZCBSb290IFNlbGVjdG9yXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuLy8gQWRkcyBhIHJvb3Qgc2VsZWN0b3IgdXNpbmcgaG9zdCBiYXNlZCBvbiB0aGUgc2VsZWN0b3IgcGFzc2VkXG4vLyAkcm9vdDogVGhlIHNlbGVjdG9yIHRoYXQgbmVlZHMgdG8gYmUgdXBkYXRlZCB0byBpbmNsdWRlIHRoZSAkYWRkSG9zdFNlbGVjdG9yLlxuLy8gLSBFeGFtcGxlOiBpb24tYnV0dG9uXG4vLyAkYWRkSG9zdFNlbGVjdG9yOiBUaGUgc2VsZWN0b3IgdGhhdCBpcyB1c2VkIHRvIGFkZCB0aGUgaG9zdCB0byB0aGUgJHJvb3Qgc2VsZWN0b3IuXG4vLyAtIEV4YW1wbGU6IFtkaXI9cnRsXVxuLy8gJHVzZUhvc3RDb250ZXh0OiBXaGV0aGVyIHRvIHVzZSBob3N0LWNvbnRleHQgb3Igbm90LiBEZWZhdWx0cyB0byB0cnVlLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuXG5AZnVuY3Rpb24gYWRkLXJvb3Qtc2VsZWN0b3IoJHJvb3QsICRhZGRIb3N0U2VsZWN0b3IsICR1c2VIb3N0Q29udGV4dDogdHJ1ZSkge1xuICAkc2VsZWN0b3JzOiBzdHItc3BsaXQoJHJvb3QsIFwiLFwiKTtcblxuICAkbGlzdDogKCk7XG5cbiAgQGVhY2ggJHNlbGVjdG9yIGluICRzZWxlY3RvcnMge1xuICAgIC8vIElmIHRoZSBzZWxlY3RvciBjb250YWlucyA6aG9zdCggaXQgbWVhbnMgaXQgaXMgdGFyZ2V0aW5nIGEgY2xhc3Mgb24gdGhlIGhvc3RcbiAgICAvLyBlbGVtZW50IHNvIHdlIG5lZWQgdG8gY2hhbmdlIGhvdyB3ZSB0YXJnZXQgaXQ6XG4gICAgLy8gRXhhbXBsZSB3aXRoIGB1c2VIb3N0Q29udGV4dD10cnVlYFxuICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3QoLmZpeGVkKVwiLCBcIltkaXI9cnRsXVwiKVxuICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSk6aG9zdCguZml4ZWQpXG4gICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKS5maXhlZFxuICAgIC8vIC0tLVxuICAgIC8vIEV4YW1wbGUgd2l0aCBgdXNlSG9zdENvbnRleHQ9ZmFsc2VgXG4gICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCI6aG9zdCguZml4ZWQpXCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgIC8vIC0tPiA6aG9zdCguZml4ZWQ6ZGlyKHJ0bCkpXG4gICAgQGlmIHN0ci1jb250YWlucygkc2VsZWN0b3IsIFwiOmhvc3QoXCIpIHtcbiAgICAgIEBpZiAkdXNlSG9zdENvbnRleHQge1xuICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0KC5maXhlZClcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAgICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKTpob3N0KC5maXhlZClcbiAgICAgICAgJHNoYWRvdy1lbGVtZW50OiBzdHItcmVwbGFjZSgkc2VsZWN0b3IsIFwiOmhvc3QoXCIsIFwiOmhvc3QtY29udGV4dCgjeyRhZGRIb3N0U2VsZWN0b3J9KTpob3N0KFwiKTtcbiAgICAgICAgJGxpc3Q6IGxpc3QuYXBwZW5kKCRsaXN0LCAkc2hhZG93LWVsZW1lbnQsIGNvbW1hKTtcbiAgICAgIH1cblxuICAgICAgJG5ldy1lbGVtZW50OiAoKTtcbiAgICAgICRlbGVtZW50czogc3RyLXNwbGl0KCRzZWxlY3RvciwgXCIgXCIpO1xuXG4gICAgICBAZWFjaCAkZWxlbWVudCBpbiAkZWxlbWVudHMge1xuICAgICAgICBAaWYgc3RyLWNvbnRhaW5zKCRlbGVtZW50LCBcIjpob3N0KFwiKSB7XG4gICAgICAgICAgJHNjb3BlZC1lbGVtZW50OiAkZWxlbWVudDtcblxuICAgICAgICAgIC8vIFJlcGxhY2UgdGhlIDpob3N0KCBhbmQgKSBzbyBhbGwgd2UgaGF2ZSBsZWZ0IGlzIHRoZSBjbGFzc1xuICAgICAgICAgIC8vIGluc2lkZSBvZiBpdDpcbiAgICAgICAgICAvLyA6aG9zdCguZml4ZWQpIC0+IC5maXhlZFxuICAgICAgICAgICRzY29wZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJHNjb3BlZC1lbGVtZW50LCBcIilcIiwgXCJcIik7XG4gICAgICAgICAgJHNjb3BlZC1lbGVtZW50OiBzdHItcmVwbGFjZSgkc2NvcGVkLWVsZW1lbnQsIFwiOmhvc3QoXCIsIFwiXCIpO1xuXG4gICAgICAgICAgLy8gQWRkIHRoZSBjbGFzcyBiYWNrIGluc2lkZSBvZiBob3N0IHdpdGggdGhlIGFkZEhvc3RTZWxlY3RvcjpcbiAgICAgICAgICBAaWYgJHVzZUhvc3RDb250ZXh0IHtcbiAgICAgICAgICAgIC8vIC5maXhlZCAtPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSkuZml4ZWRcbiAgICAgICAgICAgICRzY29wZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJHNjb3BlZC1lbGVtZW50LCAkc2NvcGVkLWVsZW1lbnQsIFwiOmhvc3QtY29udGV4dCgjeyRhZGRIb3N0U2VsZWN0b3J9KSN7JHNjb3BlZC1lbGVtZW50fVwiKTtcbiAgICAgICAgICB9IEBlbHNlIHtcbiAgICAgICAgICAgIC8vIC5maXhlZCAtPiA6aG9zdCguZml4ZWQ6ZGlyKHJ0bCkpXG4gICAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzY29wZWQtZWxlbWVudCwgJHNjb3BlZC1lbGVtZW50LCBcIjpob3N0KCN7JHNjb3BlZC1lbGVtZW50fSN7JGFkZEhvc3RTZWxlY3Rvcn0pXCIpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3QoLmZpeGVkKVwiLCBcIltkaXI9cnRsXVwiKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSkuZml4ZWRcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0KC5maXhlZClcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgICAgICAgLy8gLS0+IDpob3N0KC5maXhlZDpkaXIocnRsKSlcbiAgICAgICAgICAkbmV3LWVsZW1lbnQ6IGxpc3QuYXBwZW5kKCRuZXctZWxlbWVudCwgJHNjb3BlZC1lbGVtZW50LCBzcGFjZSk7XG4gICAgICAgIH0gQGVsc2Uge1xuICAgICAgICAgIC8vIEFkZCBiYWNrIGFueSBzZWxlY3RvcnMgdGhhdCBmb2xsb3dlZCB0aGUgaG9zdFxuICAgICAgICAgIC8vIGFmdGVyIHRyYW5zZm9ybWluZyB0aGUgZmlyc3Qgc2VsZWN0b3I6XG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdCguZml4ZWQpIDo6c2xvdHRlZChpb24taWNvbilcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pOmhvc3QoLmZpeGVkKSA6OnNsb3R0ZWQoaW9uLWljb24pXG4gICAgICAgICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKS5maXhlZCA6OnNsb3R0ZWQoaW9uLWljb24pXG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCI6aG9zdCguZml4ZWQpIDo6c2xvdHRlZChpb24taWNvbilcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgICAgICAgLy8gLS0+IDpob3N0KC5maXhlZDpkaXIocnRsKSkgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgICRuZXctZWxlbWVudDogbGlzdC5hcHBlbmQoJG5ldy1lbGVtZW50LCAkZWxlbWVudCwgc3BhY2UpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgJG5ldy1lbGVtZW50LCBjb21tYSk7XG4gICAgLy8gSWYgdGhlIHNlbGVjdG9yIGNvbnRhaW5zIDpob3N0IHdpdGhvdXQgYSBwYXJhbnRoZXNlc1xuICAgIC8vIGl0IG1lYW5zIGl0IGlzIHRhcmdldGluZyBqdXN0IHRoZSBob3N0XG4gICAgLy8gZWxlbWVudCBzbyB3ZSBjYW4gY2hhbmdlIGl0IHRvIGxvb2sgZm9yIGhvc3QtY29udGV4dFxuICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3RcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pXG4gICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCI6aG9zdFwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAvLyAtLT4gOmhvc3QoOmRpcihydGwpKVxuICAgIH0gQGVsc2UgaWYgc3RyLWNvbnRhaW5zKCRzZWxlY3RvciwgXCI6aG9zdFwiKSB7XG4gICAgICAkbmV3LWVsZW1lbnQ6ICgpO1xuICAgICAgJGVsZW1lbnRzOiBzdHItc3BsaXQoJHNlbGVjdG9yLCBcIiBcIik7XG5cbiAgICAgIEBlYWNoICRlbGVtZW50IGluICRlbGVtZW50cyB7XG4gICAgICAgIEBpZiBzdHItY29udGFpbnMoJGVsZW1lbnQsIFwiOmhvc3RcIikge1xuICAgICAgICAgICR1cGRhdGVkLWVsZW1lbnQ6ICcnO1xuXG4gICAgICAgICAgLy8gUmVwbGFjZSB0aGUgOmhvc3Qgd2l0aCB0aGUgYWRkSG9zdFNlbGVjdG9yOlxuICAgICAgICAgIEBpZiAkdXNlSG9zdENvbnRleHQge1xuICAgICAgICAgICAgLy8gOmhvc3QgLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pXG4gICAgICAgICAgICAkdXBkYXRlZC1lbGVtZW50OiBzdHItcmVwbGFjZSgkZWxlbWVudCwgXCI6aG9zdFwiLCBcIjpob3N0LWNvbnRleHQoI3skYWRkSG9zdFNlbGVjdG9yfSlcIik7XG4gICAgICAgICAgfSBAZWxzZSB7XG4gICAgICAgICAgICAvLyA6aG9zdCAtPiA6aG9zdCg6ZGlyKHJ0bCkpXG4gICAgICAgICAgICAkdXBkYXRlZC1lbGVtZW50OiBzdHItcmVwbGFjZSgkZWxlbWVudCwgXCI6aG9zdFwiLCBcIjpob3N0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pXCIpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIEFkZCB0aGUgZmluYWwgc2VsZWN0b3IgYWZ0ZXIgYWxsIHRyYW5zZm9ybWF0aW9uczpcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0XCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKVxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3RcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgICAgICAgLy8gLS0+IDpob3N0KDpkaXIocnRsKSlcbiAgICAgICAgICAkbmV3LWVsZW1lbnQ6IGxpc3QuYXBwZW5kKCRuZXctZWxlbWVudCwgJHVwZGF0ZWQtZWxlbWVudCwgc3BhY2UpO1xuICAgICAgICB9IEBlbHNlIHtcbiAgICAgICAgICAvLyBBZGQgYmFjayBhbnkgc2VsZWN0b3JzIHRoYXQgZm9sbG93ZWQgdGhlIGhvc3RcbiAgICAgICAgICAvLyBhZnRlciB0cmFuc2Zvcm1pbmcgdGhlIGZpcnN0IHNlbGVjdG9yOlxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3QgOjpzbG90dGVkKGlvbi1pY29uKVwiLCBcIltkaXI9cnRsXVwiKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSkgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3QgOjpzbG90dGVkKGlvbi1pY29uKVwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAgICAgICAvLyAtLT4gOmhvc3QoOmRpcihydGwpKSA6OnNsb3R0ZWQoaW9uLWljb24pXG4gICAgICAgICAgJG5ldy1lbGVtZW50OiBsaXN0LmFwcGVuZCgkbmV3LWVsZW1lbnQsICRlbGVtZW50LCBzcGFjZSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgJGxpc3Q6IGxpc3QuYXBwZW5kKCRsaXN0LCAkbmV3LWVsZW1lbnQsIGNvbW1hKTtcbiAgICAvLyBJZiB0aGUgc2VsZWN0b3IgZG9lcyBub3QgY29udGFpbiBob3N0IGF0IGFsbCBpdCBpcyBlaXRoZXIgYSBzaGFkb3dcbiAgICAvLyBvciBub3JtYWwgZWxlbWVudCBzbyBsaXN0LmFwcGVuZCBib3RoIHRoZSBhZGRIb3N0U2VsZWN0b3IgYW5kIGhvc3QtY29udGV4dFxuICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiaW9uLWNvbXBvbmVudFwiLCBcIltkaXI9cnRsXVwiKVxuICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSkgaW9uLWNvbXBvbmVudFxuICAgIC8vIC0tPiBbZGlyPXJ0bF0gaW9uLWNvbXBvbmVudFxuICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiaW9uLWNvbXBvbmVudFwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAvLyAtLT4gaW9uLWNvbXBvbmVudDpkaXIocnRsKVxuICAgIH0gQGVsc2Uge1xuICAgICAgQGlmICgkdXNlSG9zdENvbnRleHQpIHtcbiAgICAgICAgJGxpc3Q6IGxpc3QuYXBwZW5kKCRsaXN0LCBcIjpob3N0LWNvbnRleHQoI3skYWRkSG9zdFNlbGVjdG9yfSkgI3skc2VsZWN0b3J9XCIsIGNvbW1hKTtcbiAgICAgICAgJGxpc3Q6IGxpc3QuYXBwZW5kKCRsaXN0LCBcIiN7JGFkZEhvc3RTZWxlY3Rvcn0gI3skc2VsZWN0b3J9XCIsIGNvbW1hKTtcbiAgICAgIH0gQGVsc2Uge1xuICAgICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsIFwiI3skc2VsZWN0b3J9I3skYWRkSG9zdFNlbGVjdG9yfVwiLCBjb21tYSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgQHJldHVybiAkbGlzdDtcbn1cbiIsIkB1c2UgXCJzYXNzOmNvbG9yXCI7XG5AdXNlIFwic2FzczptYXBcIjtcblxuLyoqXG4gKiBJbXBvcnRlZCBpb25pYyBjb2xvciBmdW5jdGlvbnMgZm9yIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEV4dHJhY3RlZCBmcm9tXG4gKiBodHRwczovL2dpdGh1Yi5jb20vaW9uaWMtdGVhbS9pb25pYy1mcmFtZXdvcmsvYmxvYi9tYWluL2NvcmUvc3JjL3RoZW1lcy9pb25pYy5mdW5jdGlvbnMuY29sb3Iuc2Nzc1xuICovXG5cbi8vIEdldHMgdGhlIGFjdGl2ZSBjb2xvcidzIGNzcyB2YXJpYWJsZSBmcm9tIGEgdmFyaWF0aW9uLiBBbHBoYSBpcyBvcHRpb25hbC5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4vLyBFeGFtcGxlIHVzYWdlOlxuLy8gY3VycmVudC1jb2xvcihiYXNlKSA9PiB2YXIoLS1pb24tY29sb3ItYmFzZSlcbi8vIGN1cnJlbnQtY29sb3IoY29udHJhc3QsIDAuMSkgPT4gcmdiYSh2YXIoLS1pb24tY29sb3ItY29udHJhc3QtcmdiKSwgMC4xKVxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBjdXJyZW50LWNvbG9yKCR2YXJpYXRpb24sICRhbHBoYTogbnVsbCkge1xuICBAaWYgJGFscGhhID09IG51bGwge1xuICAgIEByZXR1cm4gdmFyKC0taW9uLWNvbG9yLSN7JHZhcmlhdGlvbn0pO1xuICB9IEBlbHNlIHtcbiAgICBAcmV0dXJuIHJnYmEodmFyKC0taW9uLWNvbG9yLSN7JHZhcmlhdGlvbn0tcmdiKSwgI3skYWxwaGF9KTtcbiAgfVxufVxuXG4vLyBHZXRzIHRoZSBzcGVjaWZpYyBjb2xvcidzIGNzcyB2YXJpYWJsZSBmcm9tIHRoZSBuYW1lIGFuZCB2YXJpYXRpb24uIEFscGhhL3JnYiBhcmUgb3B0aW9uYWwuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuLy8gRXhhbXBsZSB1c2FnZTpcbi8vIGlvbi1jb2xvcihwcmltYXJ5LCBiYXNlKSA9PiB2YXIoLS1pb24tY29sb3ItcHJpbWFyeSwgIzM4ODBmZilcbi8vIGlvbi1jb2xvcihzZWNvbmRhcnksIGNvbnRyYXN0KSA9PiB2YXIoLS1pb24tY29sb3Itc2Vjb25kYXJ5LWNvbnRyYXN0KVxuLy8gaW9uLWNvbG9yKHByaW1hcnksIGJhc2UsIDAuNSkgPT4gcmdiYSh2YXIoLS1pb24tY29sb3ItcHJpbWFyeS1yZ2IsIDU2LCAxMjgsIDI1NSksIDAuNSlcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gaW9uLWNvbG9yKCRuYW1lLCAkdmFyaWF0aW9uLCAkYWxwaGE6IG51bGwsICRyZ2I6IG51bGwpIHtcbiAgJHZhbHVlczogbWFwLmdldCgkY29sb3JzLCAkbmFtZSk7XG4gICR2YWx1ZTogbWFwLmdldCgkdmFsdWVzLCAkdmFyaWF0aW9uKTtcbiAgJHZhcmlhYmxlOiAtLWlvbi1jb2xvci0jeyRuYW1lfS0jeyR2YXJpYXRpb259O1xuXG4gIEBpZiAoJHZhcmlhdGlvbiA9PSBiYXNlKSB7XG4gICAgJHZhcmlhYmxlOiAtLWlvbi1jb2xvci0jeyRuYW1lfTtcbiAgfVxuXG4gIEBpZiAoJGFscGhhKSB7XG4gICAgJHZhbHVlOiBjb2xvci10by1yZ2ItbGlzdCgkdmFsdWUpO1xuICAgIEByZXR1cm4gcmdiYSh2YXIoI3skdmFyaWFibGV9LXJnYiwgJHZhbHVlKSwgJGFscGhhKTtcbiAgfVxuICBAaWYgKCRyZ2IpIHtcbiAgICAkdmFsdWU6IGNvbG9yLXRvLXJnYi1saXN0KCR2YWx1ZSk7XG4gICAgJHZhcmlhYmxlOiAjeyR2YXJpYWJsZX0tcmdiO1xuICB9XG5cbiAgQHJldHVybiB2YXIoI3skdmFyaWFibGV9LCAkdmFsdWUpO1xufVxuXG4vLyBNaXhlcyBhIGNvbG9yIHdpdGggYmxhY2sgdG8gY3JlYXRlIGl0cyBzaGFkZS5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gZ2V0LWNvbG9yLXNoYWRlKCRjb2xvcikge1xuICBAcmV0dXJuIGNvbG9yLm1peCgjMDAwLCAkY29sb3IsIDEyJSk7XG59XG5cbi8vIE1peGVzIGEgY29sb3Igd2l0aCB3aGl0ZSB0byBjcmVhdGUgaXRzIHRpbnQuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGdldC1jb2xvci10aW50KCRjb2xvcikge1xuICBAcmV0dXJuIGNvbG9yLm1peCgjZmZmLCAkY29sb3IsIDEwJSk7XG59XG5cbi8vIENvbnZlcnRzIGEgY29sb3IgdG8gYSBjb21tYSBzZXBhcmF0ZWQgcmdiLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBjb2xvci10by1yZ2ItbGlzdCgkY29sb3IpIHtcbiAgJHI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcInJlZFwiKTtcbiAgJGc6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImdyZWVuXCIpO1xuICAkYjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiYmx1ZVwiKTtcbiAgQHJldHVybiAjeyRyfSwjeyRnfSwjeyRifTtcbn1cbiIsIi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgY29sb3IgZnVuY3Rpb25zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy90aGVtZXMvaW9uaWMuZnVuY3Rpb25zLmZvbnQuc2Nzc1xuICovXG5cbkB1c2UgXCJzYXNzOm1hdGhcIjtcblxuJGJhc2VsaW5lU2l6ZTogMTZweCAhZGVmYXVsdDtcbiRiYXNlbGluZVVuaXQ6IDFyZW0gIWRlZmF1bHQ7XG5cbi8qKlxuICogQ29udmVydCBhIGZvbnQgc2l6ZSB0byBhIGR5bmFtaWMgZm9udCBzaXplLlxuICogRm9udHMgdGhhdCBwYXJ0aWNpcGF0ZSBpbiBEeW5hbWljIFR5cGUgc2hvdWxkIHVzZVxuICogZHluYW1pYyBmb250IHNpemVzLlxuICogQHBhcmFtIHNpemUgLSBUaGUgaW5pdGlhbCBmb250IHNpemUgaW5jbHVkaW5nIHRoZSB1bml0IChpLmUuIHB4IG9yIHB0KVxuICogQHBhcmFtIHVuaXQgKG9wdGlvbmFsKSAtIFRoZSB1bml0IHRvIGNvbnZlcnQgdG8uIFVzZSB0aGlzIGlmIHlvdSB3YW50IHRvXG4gKiBjb252ZXJ0IHRvIGEgdW5pdCBvdGhlciB0aGFuICRiYXNlbGluZVVuaXQuXG4gKi9cbkBmdW5jdGlvbiBkeW5hbWljLWZvbnQoJHNpemUsICR1bml0OiAkYmFzZWxpbmVVbml0KSB7XG4gIEByZXR1cm4gKG1hdGguZGl2KCRzaXplLCAkYmFzZWxpbmVTaXplKSkgKiAkdW5pdDtcbn1cblxuLyoqXG4gKiBDb252ZXJ0IGEgZm9udCBzaXplIHRvIGEgZHluYW1pYyBmb250IHNpemUgYnV0IGltcG9zZVxuICogYSBtYXhpbXVtIGZvbnQgc2l6ZS5cbiAqIEBwYXJhbSBzaXplIC0gVGhlIGluaXRpYWwgZm9udCBzaXplIGluY2x1ZGluZyB0aGUgdW5pdCAoaS5lLiBweCBvciBwdClcbiAqIEBwYXJhbSBtYXhTY2FsZSAtIFRoZSBtYXhpbXVtIHNjYWxlIG9mIHRoZSBmb250IChpLmUuIDIuNSBmb3IgYSBtYXhpbXVtIDI1MCUgc2NhbGUpLlxuICogQHBhcmFtIHVuaXQgKG9wdGlvbmFsKSAtIFRoZSB1bml0IHRvIGNvbnZlcnQgdGhlIGluaXRpYWwgZm9udCBzaXplIHRvLiBVc2UgdGhpcyBpZiB5b3Ugd2FudCB0b1xuICogY29udmVydCB0byBhIHVuaXQgb3RoZXIgdGhhbiAkYmFzZWxpbmVVbml0LlxuICovXG5AZnVuY3Rpb24gZHluYW1pYy1mb250LW1heCgkc2l6ZSwgJG1heFNjYWxlLCAkdW5pdDogJGJhc2VsaW5lVW5pdCkge1xuICAkYmFzZVNjYWxlOiBkeW5hbWljLWZvbnQoJHNpemUsICR1bml0KTtcbiAgJG1heFNjYWxlOiAkc2l6ZSAqICRtYXhTY2FsZTtcblxuICBAcmV0dXJuIG1pbigkYmFzZVNjYWxlLCAkbWF4U2NhbGUpO1xufVxuXG4vKipcbiAqIENvbnZlcnQgYSBmb250IHNpemUgdG8gYSBkeW5hbWljIGZvbnQgc2l6ZSBidXQgaW1wb3NlXG4gKiBhIG1pbmltdW0gZm9udCBzaXplLlxuICogQHBhcmFtIHNpemUgLSBUaGUgaW5pdGlhbCBmb250IHNpemUgaW5jbHVkaW5nIHRoZSB1bml0IChpLmUuIHB4IG9yIHB0KVxuICogQHBhcmFtIG1pblNjYWxlIC0gVGhlIG1pbmltdW0gc2NhbGUgb2YgdGhlIGZvbnQgKGkuZS4gMC44IGZvciBhIG1pbmltdW0gODAlIHNjYWxlKS5cbiAqIEBwYXJhbSB1bml0IChvcHRpb25hbCkgLSBUaGUgdW5pdCB0byBjb252ZXJ0IHRoZSBpbml0aWFsIGZvbnQgc2l6ZSB0by4gVXNlIHRoaXMgaWYgeW91IHdhbnQgdG9cbiAqIGNvbnZlcnQgdG8gYSB1bml0IG90aGVyIHRoYW4gJGJhc2VsaW5lVW5pdC5cbiAqL1xuQGZ1bmN0aW9uIGR5bmFtaWMtZm9udC1taW4oJG1pblNjYWxlLCAkc2l6ZSwgJHVuaXQ6ICRiYXNlbGluZVVuaXQpIHtcbiAgJGJhc2VTY2FsZTogZHluYW1pYy1mb250KCRzaXplLCAkdW5pdCk7XG4gICRtaW5TY2FsZTogJHNpemUgKiAkbWluU2NhbGU7XG5cbiAgQHJldHVybiBtYXgoJG1pblNjYWxlLCAkYmFzZVNjYWxlKTtcbn1cblxuLyoqXG4gKiBDb252ZXJ0IGEgZm9udCBzaXplIHRvIGEgZHluYW1pYyBmb250IHNpemUgYnV0IGltcG9zZVxuICogbWF4aW11bSBhbmQgbWluaW11bSBmb250IHNpemVzLlxuICogQHBhcmFtIHNpemUgLSBUaGUgaW5pdGlhbCBmb250IHNpemUgaW5jbHVkaW5nIHRoZSB1bml0IChpLmUuIHB4IG9yIHB0KVxuICogQHBhcmFtIG1pblNjYWxlIC0gVGhlIG1pbmltdW0gc2NhbGUgb2YgdGhlIGZvbnQgKGkuZS4gMC44IGZvciBhIG1pbmltdW0gODAlIHNjYWxlKS5cbiAqIEBwYXJhbSBtYXhTY2FsZSAtIFRoZSBtYXhpbXVtIHNjYWxlIG9mIHRoZSBmb250IChpLmUuIDIuNSBmb3IgYSBtYXhpbXVtIDI1MCUgc2NhbGUpLlxuICogQHBhcmFtIHVuaXQgKG9wdGlvbmFsKSAtIFRoZSB1bml0IHRvIGNvbnZlcnQgdGhlIGluaXRpYWwgZm9udCBzaXplIHRvLiBVc2UgdGhpcyBpZiB5b3Ugd2FudCB0b1xuICogY29udmVydCB0byBhIHVuaXQgb3RoZXIgdGhhbiAkYmFzZWxpbmVVbml0LlxuICovXG5AZnVuY3Rpb24gZHluYW1pYy1mb250LWNsYW1wKCRtaW5TY2FsZSwgJGJhc2VTaXplLCAkbWF4U2NhbGUsICR1bml0OiAkYmFzZWxpbmVVbml0KSB7XG4gICRiYXNlU2NhbGU6IGR5bmFtaWMtZm9udCgkYmFzZVNpemUsICR1bml0KTtcbiAgJG1heFNjYWxlOiAkYmFzZVNpemUgKiAkbWF4U2NhbGU7XG4gICRtaW5TY2FsZTogJGJhc2VTaXplICogJG1pblNjYWxlO1xuXG4gIEByZXR1cm4gY2xhbXAoJG1pblNjYWxlLCAkYmFzZVNjYWxlLCAkbWF4U2NhbGUpO1xufVxuIiwiQHVzZSBcInNhc3M6bGlzdFwiO1xuQHVzZSBcInNhc3M6bWFwXCI7XG5AdXNlIFwic2FzczpzdHJpbmdcIjtcblxuLyoqXG4gKiBJbXBvcnRlZCBpb25pYyBtaXhpbnMgZm9yIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEV4dHJhY3RlZCBmcm9tXG4gKiBodHRwczovL2dpdGh1Yi5jb20vaW9uaWMtdGVhbS9pb25pYy1mcmFtZXdvcmsvYmxvYi9tYWluL2NvcmUvc3JjL3RoZW1lcy9pb25pYy5taXhpbnMuc2Nzc1xuICovXG5cbi8qKlxuICogQSBoZXVyaXN0aWMgdGhhdCBhcHBsaWVzIENTUyB0byB0YWJsZXRcbiAqIHZpZXdwb3J0cy5cbiAqXG4gKiBVc2FnZTpcbiAqIEBpbmNsdWRlIHRhYmxldC12aWV3cG9ydCgpIHtcbiAqICAgOmhvc3Qge1xuICogICAgIGJhY2tncm91bmQtY29sb3I6IGdyZWVuO1xuICogICB9XG4gKiB9XG4gKi9cbiBAbWl4aW4gdGFibGV0LXZpZXdwb3J0KCkge1xuICBAbWVkaWEgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjhweCkge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbi8qKlxuICogQSBoZXVyaXN0aWMgdGhhdCBhcHBsaWVzIENTUyB0byBtb2JpbGVcbiAqIHZpZXdwb3J0cyAoaS5lLiBwaG9uZXMsIG5vdCB0YWJsZXRzKS5cbiAqXG4gKiBVc2FnZTpcbiAqIEBpbmNsdWRlIG1vYmlsZS12aWV3cG9ydCgpIHtcbiAqICAgOmhvc3Qge1xuICogICAgIGJhY2tncm91bmQtY29sb3I6IGJsdWU7XG4gKiAgIH1cbiAqIH1cbiAqL1xuQG1peGluIG1vYmlsZS12aWV3cG9ydCgpIHtcbiAgQG1lZGlhIHNjcmVlbiBhbmQgKG1heC13aWR0aDogNzY3cHgpIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG5AbWl4aW4gaW5wdXQtY292ZXIoKSB7XG4gIEBpbmNsdWRlIHBvc2l0aW9uKDAsIG51bGwsIG51bGwsIDApO1xuICBAaW5jbHVkZSBtYXJnaW4oMCk7XG5cbiAgcG9zaXRpb246IGFic29sdXRlO1xuXG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG5cbiAgYm9yZGVyOiAwO1xuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuXG4gIGFwcGVhcmFuY2U6IG5vbmU7XG4gIG91dGxpbmU6IG5vbmU7XG5cbiAgJjo6LW1vei1mb2N1cy1pbm5lciB7XG4gICAgYm9yZGVyOiAwO1xuICB9XG59XG5cbkBtaXhpbiB2aXN1YWxseS1oaWRkZW4oKSB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcblxuICB0b3A6IDA7XG4gIGxlZnQ6IDA7XG4gIHJpZ2h0OiAwO1xuICBib3R0b206IDA7XG5cbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcblxuICBtYXJnaW46IDA7XG4gIHBhZGRpbmc6IDA7XG5cbiAgYm9yZGVyOiAwO1xuICBvdXRsaW5lOiAwO1xuICBjbGlwOiByZWN0KDAgMCAwIDApO1xuXG4gIG9wYWNpdHk6IDA7XG4gIG92ZXJmbG93OiBoaWRkZW47XG5cbiAgLXdlYmtpdC1hcHBlYXJhbmNlOiBub25lO1xuICAtbW96LWFwcGVhcmFuY2U6IG5vbmU7XG59XG5cbkBtaXhpbiB0ZXh0LWluaGVyaXQoKSB7XG4gIGZvbnQtZmFtaWx5OiBpbmhlcml0O1xuICBmb250LXNpemU6IGluaGVyaXQ7XG4gIGZvbnQtc3R5bGU6IGluaGVyaXQ7XG4gIGZvbnQtd2VpZ2h0OiBpbmhlcml0O1xuICBsZXR0ZXItc3BhY2luZzogaW5oZXJpdDtcbiAgdGV4dC1kZWNvcmF0aW9uOiBpbmhlcml0O1xuICB0ZXh0LWluZGVudDogaW5oZXJpdDtcbiAgdGV4dC1vdmVyZmxvdzogaW5oZXJpdDtcbiAgdGV4dC10cmFuc2Zvcm06IGluaGVyaXQ7XG4gIHRleHQtYWxpZ246IGluaGVyaXQ7XG4gIHdoaXRlLXNwYWNlOiBpbmhlcml0O1xuICBjb2xvcjogaW5oZXJpdDtcbn1cblxuQG1peGluIGJ1dHRvbi1zdGF0ZSgpIHtcbiAgQGluY2x1ZGUgcG9zaXRpb24oMCwgMCwgMCwgMCk7XG5cbiAgcG9zaXRpb246IGFic29sdXRlO1xuXG4gIGNvbnRlbnQ6IFwiXCI7XG5cbiAgb3BhY2l0eTogMDtcbn1cblxuLy8gRm9udCBzbW9vdGhpbmdcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBtaXhpbiBmb250LXNtb290aGluZygpIHtcbiAgLW1vei1vc3gtZm9udC1zbW9vdGhpbmc6IGdyYXlzY2FsZTtcbiAgLXdlYmtpdC1mb250LXNtb290aGluZzogYW50aWFsaWFzZWQ7XG59XG5cbi8vIEdldCB0aGUga2V5IGZyb20gYSBtYXAgYmFzZWQgb24gdGhlIGluZGV4XG5AZnVuY3Rpb24gaW5kZXgtdG8ta2V5KCRtYXAsICRpbmRleCkge1xuICAka2V5czogbWFwLmtleXMoJG1hcCk7XG5cbiAgQHJldHVybiBsaXN0Lm50aCgka2V5cywgJGluZGV4KTtcbn1cblxuXG4vLyBCcmVha3BvaW50IE1peGluc1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbi8vIEJyZWFrcG9pbnQgdmlld3BvcnQgc2l6ZXMgYW5kIG1lZGlhIHF1ZXJpZXMuXG4vL1xuLy8gQnJlYWtwb2ludHMgYXJlIGRlZmluZWQgYXMgYSBtYXAgb2YgKG5hbWU6IG1pbmltdW0gd2lkdGgpLCBvcmRlciBmcm9tIHNtYWxsIHRvIGxhcmdlOlxuLy9cbi8vICAgICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweClcbi8vXG4vLyBUaGUgbWFwIGRlZmluZWQgaW4gdGhlIGAkc2NyZWVuLWJyZWFrcG9pbnRzYCBnbG9iYWwgdmFyaWFibGUgaXMgdXNlZCBhcyB0aGUgYCRicmVha3BvaW50c2AgYXJndW1lbnQgYnkgZGVmYXVsdC5cblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbi8vIE1pbmltdW0gYnJlYWtwb2ludCB3aWR0aC4gTnVsbCBmb3IgdGhlIHNtYWxsZXN0IChmaXJzdCkgYnJlYWtwb2ludC5cbi8vXG4vLyAgICA+PiBicmVha3BvaW50LW1pbihzbSwgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIDU3NnB4XG5AZnVuY3Rpb24gYnJlYWtwb2ludC1taW4oJG5hbWUsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cykge1xuICAkbWluOiBtYXAuZ2V0KCRicmVha3BvaW50cywgJG5hbWUpO1xuXG4gIEByZXR1cm4gaWYoJG5hbWUgIT0gaW5kZXgtdG8ta2V5KCRicmVha3BvaW50cywgMSksICRtaW4sIG51bGwpO1xufVxuXG4vLyBSZXR1cm5zIGEgYmxhbmsgc3RyaW5nIGlmIHNtYWxsZXN0IGJyZWFrcG9pbnQsIG90aGVyd2lzZSByZXR1cm5zIHRoZSBuYW1lIHdpdGggYSBkYXNoIGluZnJvbnQuXG4vLyBVc2VmdWwgZm9yIG1ha2luZyByZXNwb25zaXZlIHV0aWxpdGllcy5cbi8vXG4vLyAgICA+PiBicmVha3BvaW50LWluZml4KHhzLCAoeHM6IDAsIHNtOiA1NzZweCwgbWQ6IDc2OHB4LCBsZzogOTkycHgsIHhsOiAxMjAwcHgpKVxuLy8gICAgXCJcIiAgKFJldHVybnMgYSBibGFuayBzdHJpbmcpXG4vLyAgICA+PiBicmVha3BvaW50LWluZml4KHNtLCAoeHM6IDAsIHNtOiA1NzZweCwgbWQ6IDc2OHB4LCBsZzogOTkycHgsIHhsOiAxMjAwcHgpKVxuLy8gICAgXCItc21cIlxuQGZ1bmN0aW9uIGJyZWFrcG9pbnQtaW5maXgoJG5hbWUsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cykge1xuICBAcmV0dXJuIGlmKGJyZWFrcG9pbnQtbWluKCRuYW1lLCAkYnJlYWtwb2ludHMpID09IG51bGwsIFwiXCIsIFwiLSN7JG5hbWV9XCIpO1xufVxuXG4vLyBNZWRpYSBvZiBhdCBsZWFzdCB0aGUgbWluaW11bSBicmVha3BvaW50IHdpZHRoLiBObyBxdWVyeSBmb3IgdGhlIHNtYWxsZXN0IGJyZWFrcG9pbnQuXG4vLyBNYWtlcyB0aGUgQGNvbnRlbnQgYXBwbHkgdG8gdGhlIGdpdmVuIGJyZWFrcG9pbnQgYW5kIHdpZGVyLlxuQG1peGluIG1lZGlhLWJyZWFrcG9pbnQtdXAoJG5hbWUsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cykge1xuICAkbWluOiBicmVha3BvaW50LW1pbigkbmFtZSwgJGJyZWFrcG9pbnRzKTtcbiAgQGlmICRtaW4ge1xuICAgIEBtZWRpYSAobWluLXdpZHRoOiAkbWluKSB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbi8vIE5hbWUgb2YgdGhlIG5leHQgYnJlYWtwb2ludCwgb3IgbnVsbCBmb3IgdGhlIGxhc3QgYnJlYWtwb2ludC5cbi8vXG4vLyAgICA+PiBicmVha3BvaW50LW5leHQoc20pXG4vLyAgICBtZFxuLy8gICAgPj4gYnJlYWtwb2ludC1uZXh0KHNtLCAoeHM6IDAsIHNtOiA1NzZweCwgbWQ6IDc2OHB4LCBsZzogOTkycHgsIHhsOiAxMjAwcHgpKVxuLy8gICAgbWRcbi8vICAgID4+IGJyZWFrcG9pbnQtbmV4dChzbSwgJGJyZWFrcG9pbnQtbmFtZXM6ICh4cyBzbSBtZCBsZyB4bCkpXG4vLyAgICBtZFxuQGZ1bmN0aW9uIGJyZWFrcG9pbnQtbmV4dCgkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzLCAkYnJlYWtwb2ludC1uYW1lczogbWFwLmtleXMoJGJyZWFrcG9pbnRzKSkge1xuICAkbjogaW5kZXgoJGJyZWFrcG9pbnQtbmFtZXMsICRuYW1lKTtcbiAgQHJldHVybiBpZigkbiA8IGxpc3QubGVuZ3RoKCRicmVha3BvaW50LW5hbWVzKSwgbGlzdC5udGgoJGJyZWFrcG9pbnQtbmFtZXMsICRuICsgMSksIG51bGwpO1xufVxuXG4vLyBNYXhpbXVtIGJyZWFrcG9pbnQgd2lkdGguIE51bGwgZm9yIHRoZSBzbWFsbGVzdCAoZmlyc3QpIGJyZWFrcG9pbnQuXG4vLyBUaGUgbWF4aW11bSB2YWx1ZSBpcyByZWR1Y2VkIGJ5IDAuMDJweCB0byB3b3JrIGFyb3VuZCB0aGUgbGltaXRhdGlvbnMgb2Zcbi8vIGBtaW4tYCBhbmQgYG1heC1gIHByZWZpeGVzIGFuZCB2aWV3cG9ydHMgd2l0aCBmcmFjdGlvbmFsIHdpZHRocy5cbi8vXG4vLyBTZWUgaHR0cHM6Ly93d3cudzMub3JnL1RSL21lZGlhcXVlcmllcy00LyNtcS1taW4tbWF4XG4vLyBVc2VzIDAuMDJweCByYXRoZXIgdGhhbiAwLjAxcHggdG8gd29yayBhcm91bmQgYSBjdXJyZW50IHJvdW5kaW5nIGJ1ZyBpbiBTYWZhcmkuXHQvLyBVc2VzIDAuMDJweCByYXRoZXIgdGhhbiAwLjAxcHggdG8gd29yayBhcm91bmQgYSBjdXJyZW50IHJvdW5kaW5nIGJ1ZyBpbiBTYWZhcmkuXG4vLyBTZWUgaHR0cHM6Ly9idWdzLndlYmtpdC5vcmcvc2hvd19idWcuY2dpP2lkPTE3ODI2MVx0Ly8gU2VlIGh0dHBzOi8vYnVncy53ZWJraXQub3JnL3Nob3dfYnVnLmNnaT9pZD0xNzgyNjFcbi8vXG4vLyAgICA+PiBicmVha3BvaW50LW1heChtZCwgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIDc2Ny45OHB4XG5AZnVuY3Rpb24gYnJlYWtwb2ludC1tYXgoJG5hbWUsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cykge1xuICAkbWF4OiBtYXAuZ2V0KCRicmVha3BvaW50cywgJG5hbWUpO1xuICBAcmV0dXJuIGlmKCRtYXggYW5kICRtYXggPiAwLCAkbWF4IC0gLjAyLCBudWxsKTtcbn1cblxuLy8gTWVkaWEgb2YgYXQgbW9zdCB0aGUgbWF4aW11bSBicmVha3BvaW50IHdpZHRoLiBObyBxdWVyeSBmb3IgdGhlIGxhcmdlc3QgYnJlYWtwb2ludC5cbi8vIE1ha2VzIHRoZSBAY29udGVudCBhcHBseSB0byB0aGUgZ2l2ZW4gYnJlYWtwb2ludCBhbmQgbmFycm93ZXIuXG5AbWl4aW4gbWVkaWEtYnJlYWtwb2ludC1kb3duKCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgJG1heDogYnJlYWtwb2ludC1tYXgoJG5hbWUsICRicmVha3BvaW50cyk7XG4gIEBpZiAkbWF4IHtcbiAgICBAbWVkaWEgKG1heC13aWR0aDogJG1heCkge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG5cbi8vIFRleHQgRGlyZWN0aW9uIC0gbHRyIC8gcnRsXG4vL1xuLy8gQ1NTIGRlZmF1bHRzIHRvIHVzZSB0aGUgbHRyIGNzcywgYW5kIGFkZHMgW2Rpcj1ydGxdIHNlbGVjdG9yc1xuLy8gdG8gb3ZlcnJpZGUgbHRyIGRlZmF1bHRzLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AbWl4aW4gbXVsdGktZGlyKCkge1xuICBAY29udGVudDtcblxuICAvLyAkcm9vdDogI3smfTtcbiAgLy8gQGF0LXJvb3QgW2Rpcl0ge1xuICAvLyAgICN7JHJvb3R9IHtcbiAgLy8gICAgIEBjb250ZW50O1xuICAvLyAgIH1cbiAgLy8gfVxufVxuXG5AbWl4aW4gcnRsKCkge1xuICAkcm9vdDogI3smfTtcblxuICAkcm9vdFNwbGl0OiBzdHItc3BsaXQoJHJvb3QsIFwiLFwiKTtcbiAgJHNlbGVjdG9yczogI3thZGQtcm9vdC1zZWxlY3Rvcigkcm9vdCwgXCJbZGlyPXJ0bF1cIil9O1xuICAkc2VsZWN0b3JzU3BsaXQ6IHN0ci1zcGxpdCgkc2VsZWN0b3JzLCBcIixcIik7XG5cbiAgJGhvc3RDb250ZXh0U2VsZWN0b3JzOiAoKTtcbiAgJHJlc3RTZWxlY3RvcnM6ICgpO1xuICAkZGlyU2VsZWN0b3JzOiAoKTtcblxuICAvLyBTZWxlY3RvcnMgbXVzdCBiZSBzcGxpdCBpbnRvIGluZGl2aWR1YWwgc2VsZWN0b3JzIGluIGNhc2UgdGhlIGJyb3dzZXJcbiAgLy8gZG9lc24ndCBzdXBwb3J0IGEgc3BlY2lmaWMgc2VsZWN0b3IuXG4gIC8vIEZvciBleGFtcGxlLCBGaXJlZm94IGFuZCBTYWZhcmkgZG9lc24ndCBzdXBwb3J0IGA6aG9zdC1jb250ZXh0KClgLlxuICAvLyBJZiBhbiBpbnZhbGlkIHNlbGVjdG9yIGlzIHVzZWQsIHRoZW4gdGhlIGVudGlyZSBncm91cCBvZiBzZWxlY3RvcnNcbiAgLy8gd2lsbCBiZSBpZ25vcmVkLlxuICAvLyBAbGluayBodHRwczovL3d3dy53My5vcmcvVFIvc2VsZWN0b3JzLTMvI2dyb3VwaW5nXG4gIEBlYWNoICRzZWxlY3RvciBpbiAkc2VsZWN0b3JzU3BsaXQge1xuICAgIC8vIEdyb3VwIHRoZSBzZWxlY3RvcnMgYmFjayBpbnRvIGEgc2luZ2xlIHNlbGVjdG9yIHRvIG9wdGltaXplIHRoZSBvdXRwdXQuXG4gICAgQGlmIHN0cmluZy5pbmRleCgkc2VsZWN0b3IsIFwiOmhvc3QtY29udGV4dFwiKSB7XG4gICAgICAkaG9zdENvbnRleHRTZWxlY3RvcnM6IGxpc3QuYXBwZW5kKCRob3N0Q29udGV4dFNlbGVjdG9ycywgJHNlbGVjdG9yLCBjb21tYSk7XG4gICAgfSBAZWxzZSB7XG4gICAgICAvLyBHcm91cCB0aGUgc2VsZWN0b3JzIGJhY2sgaW50byBhIHNpbmdsZSBzZWxlY3RvciB0byBvcHRpbWl6ZSB0aGUgb3V0cHV0LlxuICAgICAgJHJlc3RTZWxlY3RvcnM6IGxpc3QuYXBwZW5kKCRyZXN0U2VsZWN0b3JzLCAkc2VsZWN0b3IsIGNvbW1hKTtcbiAgICB9XG4gIH1cblxuICAvLyBTdXBwb3J0ZWQgYnkgQ2hyb21lLlxuICBAaWYgbGlzdC5sZW5ndGgoJGhvc3RDb250ZXh0U2VsZWN0b3JzKSA+IDAge1xuICAgIEBhdC1yb290ICN7JGhvc3RDb250ZXh0U2VsZWN0b3JzfSB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH1cblxuICAvLyBTdXBwb3J0ZWQgYnkgYWxsIGJyb3dzZXJzLlxuICBAaWYgbGlzdC5sZW5ndGgoJHJlc3RTZWxlY3RvcnMpID4gMCB7XG4gICAgQGF0LXJvb3QgI3skcmVzdFNlbGVjdG9yc30ge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9XG5cbiAgLy8gSWYgYnJvd3NlciBjYW4gc3VwcG9ydCBgOmRpcigpYCwgdGhlbiBhZGQgdGhlIGA6ZGlyKClgIHNlbGVjdG9ycy5cbiAgQHN1cHBvcnRzIHNlbGVjdG9yKDpkaXIocnRsKSkge1xuICAgIC8vIEFkZGluZyA6ZGlyKCkgaW4gY2FzZSB0aGUgYnJvd3NlciBkb2Vzbid0IHN1cHBvcnQgYDpob3N0LWNvbnRleHQoKWAgYW5kIGRvZXMgc3VwcG9ydCBgOmRpcigpYC5cbiAgICAvLyBgOmhvc3QtY29udGV4dCgpYCBpcyBhZGRlZDpcbiAgICAvLyAtIHRocm91Z2ggdGhlIGBhZGQtcm9vdC1zZWxlY3RvcigpYCBmdW5jdGlvbi5cbiAgICAvLyAtIGZpcnN0IHNvIHRoYXQgaXQgdGFrZXMgcHJlY2VkZW5jZSBvdmVyIGA6ZGlyKClgLlxuICAgIC8vIEZvciBleGFtcGxlLFxuICAgIC8vIC0gRmlyZWZveCBkb2Vzbid0IHN1cHBvcnQgYDpob3N0LWNvbnRleHQoKWAsIGJ1dCBkb2VzIHN1cHBvcnQgYDpkaXIoKWAuXG4gICAgLy8gLSBTYWZhcmkgZG9lc24ndCBzdXBwb3J0IGA6aG9zdC1jb250ZXh0KClgLCBidXQgU2FmYXJpIDE2LjQrIHN1cHBvcnRzIGA6ZGlyKClgXG4gICAgLy8gQGxpbmsgaHR0cHM6Ly93ZWJraXQub3JnL2Jsb2cvMTM5NjYvd2Via2l0LWZlYXR1cmVzLWluLXNhZmFyaS0xNi00L1xuICAgIC8vIC0tIEhvd2V2ZXIsIHRoZXJlIGlzIGEgV2Via2l0IGJ1ZyBvbiB2MTYgdGhhdCBwcmV2ZW50cyBgOmRpcigpYCBmcm9tIHdvcmtpbmcgd2hlblxuICAgIC8vIC0tIHRoZSBhcHAgZGlyZWN0aW9uIGlzIGNoYW5nZWQgZHluYW1pY2FsbHkuIHYxNysgd29ya3MgZmluZS5cbiAgICAvLyAtLSBAbGluayBodHRwczovL2J1Z3Mud2Via2l0Lm9yZy9zaG93X2J1Zy5jZ2k/aWQ9MjU3MTMzXG5cbiAgICAvLyBTdXBwb3J0ZWQgYnkgRmlyZWZveC5cbiAgICBAYXQtcm9vdCAje2FkZC1yb290LXNlbGVjdG9yKCRyb290LCBcIjpkaXIocnRsKVwiLCBmYWxzZSl9IHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfVxufVxuXG5AbWl4aW4gbHRyKCkge1xuICBAY29udGVudDtcbn1cblxuXG4vLyBTVkcgQmFja2dyb3VuZCBJbWFnZSBNaXhpblxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdmdcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBzdmctYmFja2dyb3VuZC1pbWFnZSgkc3ZnLCAkZmxpcC1ydGw6IGZhbHNlKSB7XG4gICR1cmw6IHVybC1lbmNvZGUoJHN2Zyk7XG4gICR2aWV3Qm94OiBzdHItc3BsaXQoc3RyLWV4dHJhY3QoJHN2ZywgXCJ2aWV3Qm94PSdcIiwgXCInXCIpLCBcIiBcIik7XG5cbiAgQGlmICRmbGlwLXJ0bCAhPSB0cnVlIG9yICR2aWV3Qm94ID09IG51bGwge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIGJhY2tncm91bmQtaW1hZ2U6IHVybChcImRhdGE6aW1hZ2Uvc3ZnK3htbDtjaGFyc2V0PXV0Zi04LCN7JHVybH1cIik7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICAkdHJhbnNmb3JtOiBcInRyYW5zZm9ybT0ndHJhbnNsYXRlKCN7bGlzdC5udGgoJHZpZXdCb3gsIDMpfSwgMCkgc2NhbGUoLTEsIDEpJ1wiO1xuICAgICRmbGlwcGVkLXVybDogJHN2ZztcbiAgICAkZmxpcHBlZC11cmw6IHN0ci1yZXBsYWNlKCRmbGlwcGVkLXVybCwgXCI8cGF0aFwiLCBcIjxwYXRoICN7JHRyYW5zZm9ybX1cIik7XG4gICAgJGZsaXBwZWQtdXJsOiBzdHItcmVwbGFjZSgkZmxpcHBlZC11cmwsIFwiPGxpbmVcIiwgXCI8bGluZSAjeyR0cmFuc2Zvcm19XCIpO1xuICAgICRmbGlwcGVkLXVybDogc3RyLXJlcGxhY2UoJGZsaXBwZWQtdXJsLCBcIjxwb2x5Z29uXCIsIFwiPHBvbHlnb24gI3skdHJhbnNmb3JtfVwiKTtcbiAgICAkZmxpcHBlZC11cmw6IHVybC1lbmNvZGUoJGZsaXBwZWQtdXJsKTtcblxuICAgIEBpbmNsdWRlIGx0ciAoKSB7XG4gICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoXCJkYXRhOmltYWdlL3N2Zyt4bWw7Y2hhcnNldD11dGYtOCwjeyR1cmx9XCIpO1xuICAgIH1cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoXCJkYXRhOmltYWdlL3N2Zyt4bWw7Y2hhcnNldD11dGYtOCwjeyRmbGlwcGVkLXVybH1cIik7XG4gICAgfVxuICB9XG59XG5cbi8vIEFkZCBwcm9wZXJ0eSBob3Jpem9udGFsXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHByb3BlcnR5LWhvcml6b250YWwoJHByb3AsICRzdGFydCwgJGVuZDogJHN0YXJ0KSB7XG4gIEBpZiAkc3RhcnQgPT0gMCBhbmQgJGVuZCA9PSAwIHtcbiAgICAjeyRwcm9wfS1sZWZ0OiAkc3RhcnQ7XG4gICAgI3skcHJvcH0tcmlnaHQ6ICRlbmQ7XG5cbiAgfSBAZWxzZSB7XG4gICAgLXdlYmtpdC0jeyRwcm9wfS1zdGFydDogJHN0YXJ0O1xuICAgICN7JHByb3B9LWlubGluZS1zdGFydDogJHN0YXJ0O1xuICAgIC13ZWJraXQtI3skcHJvcH0tZW5kOiAkZW5kO1xuICAgICN7JHByb3B9LWlubGluZS1lbmQ6ICRlbmQ7XG4gIH1cbn1cblxuLy8gQWRkIHByb3BlcnR5IGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICRwcm9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyBAcGFyYW0ge2Jvb2xlYW59ICRjb250ZW50IGluY2x1ZGUgY29udGVudCBvciB1c2UgZGVmYXVsdFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHByb3BlcnR5KCRwcm9wLCAkdG9wLCAkZW5kOiAkdG9wLCAkYm90dG9tOiAkdG9wLCAkc3RhcnQ6ICRlbmQpIHtcbiAgI3skcHJvcH0tdG9wOiAkdG9wO1xuICAjeyRwcm9wfS1ib3R0b206ICRib3R0b207XG4gIEBpbmNsdWRlIHByb3BlcnR5LWhvcml6b250YWwoJHByb3AsICRzdGFydCwgJGVuZCk7XG59XG5cbi8vIEFkZCBwYWRkaW5nIGhvcml6b250YWxcbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gcGFkZGluZy1ob3Jpem9udGFsKCRzdGFydCwgJGVuZDogJHN0YXJ0KSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5LWhvcml6b250YWwocGFkZGluZywgJHN0YXJ0LCAkZW5kKTtcbn1cblxuLy8gQWRkIHBhZGRpbmcgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gcGFkZGluZygkdG9wLCAkZW5kOiAkdG9wLCAkYm90dG9tOiAkdG9wLCAkc3RhcnQ6ICRlbmQpIHtcbiAgQGluY2x1ZGUgcHJvcGVydHkocGFkZGluZywgJHRvcCwgJGVuZCwgJGJvdHRvbSwgJHN0YXJ0KTtcbn1cblxuLy8gQWRkIG1hcmdpbiBob3Jpem9udGFsXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIG1hcmdpbi1ob3Jpem9udGFsKCRzdGFydCwgJGVuZDogJHN0YXJ0KSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5LWhvcml6b250YWwobWFyZ2luLCAkc3RhcnQsICRlbmQpO1xufVxuXG4vLyBBZGQgbWFyZ2luIGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbVxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIG1hcmdpbigkdG9wLCAkZW5kOiAkdG9wLCAkYm90dG9tOiAkdG9wLCAkc3RhcnQ6ICRlbmQpIHtcbiAgQGluY2x1ZGUgcHJvcGVydHkobWFyZ2luLCAkdG9wLCAkZW5kLCAkYm90dG9tLCAkc3RhcnQpO1xufVxuXG4vLyBBZGQgcG9zaXRpb24gaG9yaXpvbnRhbFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydCAtIGFtb3VudCB0byBwb3NpdGlvbiBzdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmQgLSBhbW91bnQgdG8gbGVmdDogMDsgZW5kXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gcG9zaXRpb24taG9yaXpvbnRhbCgkc3RhcnQ6IG51bGwsICRlbmQ6IG51bGwpIHtcbiAgQGlmICRzdGFydCA9PSAkZW5kIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBsZWZ0OiAkc3RhcnQ7XG4gICAgICByaWdodDogJGVuZDtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBhdC1yb290IHtcbiAgICAgIEBzdXBwb3J0cyAoaW5zZXQtaW5saW5lLXN0YXJ0OiAwKSB7XG4gICAgICAgICYge1xuICAgICAgICAgIGluc2V0LWlubGluZS1zdGFydDogJHN0YXJ0O1xuICAgICAgICAgIGluc2V0LWlubGluZS1lbmQ6ICRlbmQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUT0RPIEZXLTM3NjZcbiAgICBAYXQtcm9vdCB7XG4gICAgICBAc3VwcG9ydHMgbm90IChpbnNldC1pbmxpbmUtc3RhcnQ6IDApIHtcbiAgICAgICAgJiB7XG4gICAgICAgICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgICAgICAgbGVmdDogJHN0YXJ0O1xuICAgICAgICAgICAgcmlnaHQ6ICRlbmQ7XG4gICAgICAgICAgfVxuICAgICAgICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgICAgICAgIGxlZnQ6IHVuc2V0O1xuICAgICAgICAgICAgcmlnaHQ6IHVuc2V0O1xuXG4gICAgICAgICAgICBsZWZ0OiAkZW5kO1xuICAgICAgICAgICAgcmlnaHQ6ICRzdGFydDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuLy8gQWRkIHBvc2l0aW9uIGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbVxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHBvc2l0aW9uKCR0b3A6IG51bGwsICRlbmQ6IG51bGwsICRib3R0b206IG51bGwsICRzdGFydDogbnVsbCkge1xuICB0b3A6ICR0b3A7XG4gIGJvdHRvbTogJGJvdHRvbTtcbiAgQGluY2x1ZGUgcG9zaXRpb24taG9yaXpvbnRhbCgkc3RhcnQsICRlbmQpO1xufVxuXG4vLyBBZGQgYm9yZGVyIGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbVxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIGJvcmRlcigkdG9wLCAkZW5kOiAkdG9wLCAkYm90dG9tOiAkdG9wLCAkc3RhcnQ6ICRlbmQpIHtcbiAgQGluY2x1ZGUgcHJvcGVydHkoYm9yZGVyLCAkdG9wLCAkZW5kLCAkYm90dG9tLCAkc3RhcnQpO1xufVxuXG4vLyBBZGQgYm9yZGVyIHJhZGl1cyBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wLXN0YXJ0XG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcC1lbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tLWVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b20tc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBib3JkZXItcmFkaXVzKCR0b3Atc3RhcnQsICR0b3AtZW5kOiAkdG9wLXN0YXJ0LCAkYm90dG9tLWVuZDogJHRvcC1zdGFydCwgJGJvdHRvbS1zdGFydDogJHRvcC1lbmQpIHtcbiAgQGlmICR0b3Atc3RhcnQgPT0gJHRvcC1lbmQgYW5kICR0b3Atc3RhcnQgPT0gJGJvdHRvbS1lbmQgYW5kICR0b3Atc3RhcnQgPT0gJGJvdHRvbS1zdGFydCB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgYm9yZGVyLXJhZGl1czogJHRvcC1zdGFydDtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIGJvcmRlci10b3AtbGVmdC1yYWRpdXM6ICR0b3Atc3RhcnQ7XG4gICAgICBib3JkZXItdG9wLXJpZ2h0LXJhZGl1czogJHRvcC1lbmQ7XG4gICAgICBib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czogJGJvdHRvbS1lbmQ7XG4gICAgICBib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOiAkYm90dG9tLXN0YXJ0O1xuICAgIH1cblxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGJvcmRlci10b3AtbGVmdC1yYWRpdXM6ICR0b3AtZW5kO1xuICAgICAgYm9yZGVyLXRvcC1yaWdodC1yYWRpdXM6ICR0b3Atc3RhcnQ7XG4gICAgICBib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czogJGJvdHRvbS1zdGFydDtcbiAgICAgIGJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXM6ICRib3R0b20tZW5kO1xuICAgIH1cbiAgfVxufVxuXG4vLyBBZGQgZGlyZWN0aW9uIGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICRkaXIgLSBEaXJlY3Rpb24gb24gTFRSXG5AbWl4aW4gZGlyZWN0aW9uKCRkaXIpIHtcbiAgJG90aGVyLWRpcjogbnVsbDtcblxuICBAaWYgJGRpciA9PSBsdHIge1xuICAgICRvdGhlci1kaXI6IHJ0bDtcbiAgfSBAZWxzZSB7XG4gICAgJG90aGVyLWRpcjogbHRyO1xuICB9XG5cbiAgQGluY2x1ZGUgbHRyKCkge1xuICAgIGRpcmVjdGlvbjogJGRpcjtcbiAgfVxuICBAaW5jbHVkZSBydGwoKSB7XG4gICAgZGlyZWN0aW9uOiAkb3RoZXItZGlyO1xuICB9XG59XG5cbi8vIEFkZCBmbG9hdCBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkc2lkZVxuLy8gQHBhcmFtIHtzdHJpbmd9ICRkZWNvcmF0b3IgLSAhaW1wb3J0YW50XG5AbWl4aW4gZmxvYXQoJHNpZGUsICRkZWNvcmF0b3I6IG51bGwpIHtcbiAgQGlmICRzaWRlID09IHN0YXJ0IHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICBmbG9hdDogbGVmdCAkZGVjb3JhdG9yO1xuICAgIH1cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICBmbG9hdDogcmlnaHQgJGRlY29yYXRvcjtcbiAgICB9XG4gIH0gQGVsc2UgaWYgJHNpZGUgPT0gZW5kIHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICBmbG9hdDogcmlnaHQgJGRlY29yYXRvcjtcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgZmxvYXQ6IGxlZnQgJGRlY29yYXRvcjtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIGZsb2F0OiAkc2lkZSAkZGVjb3JhdG9yO1xuICAgIH1cbiAgfVxufVxuXG5AbWl4aW4gYmFja2dyb3VuZC1wb3NpdGlvbigkaG9yaXpvbnRhbCwgJGhvcml6b250YWwtYW1vdW50OiBudWxsLCAkdmVydGljYWw6IG51bGwsICR2ZXJ0aWNhbC1hbW91bnQ6IG51bGwpIHtcbiAgQGlmICRob3Jpem9udGFsID09IHN0YXJ0IG9yICRob3Jpem9udGFsID09IGVuZCB7XG4gICAgJGhvcml6b250YWwtbHRyOiBudWxsO1xuICAgICRob3Jpem9udGFsLXJ0bDogbnVsbDtcbiAgICBAaWYgJGhvcml6b250YWwgPT0gc3RhcnQge1xuICAgICAgJGhvcml6b250YWwtbHRyOiBsZWZ0O1xuICAgICAgJGhvcml6b250YWwtcnRsOiByaWdodDtcbiAgICB9IEBlbHNlIHtcbiAgICAgICRob3Jpem9udGFsLWx0cjogcmlnaHQ7XG4gICAgICAkaG9yaXpvbnRhbC1ydGw6IGxlZnQ7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgYmFja2dyb3VuZC1wb3NpdGlvbjogJGhvcml6b250YWwtbHRyICRob3Jpem9udGFsLWFtb3VudCAkdmVydGljYWwgJHZlcnRpY2FsLWFtb3VudDtcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgYmFja2dyb3VuZC1wb3NpdGlvbjogJGhvcml6b250YWwtcnRsICRob3Jpem9udGFsLWFtb3VudCAkdmVydGljYWwgJHZlcnRpY2FsLWFtb3VudDtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIGJhY2tncm91bmQtcG9zaXRpb246ICRob3Jpem9udGFsICRob3Jpem9udGFsLWFtb3VudCAkdmVydGljYWwgJHZlcnRpY2FsLWFtb3VudDtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIHRyYW5zZm9ybS1vcmlnaW4oJHgtYXhpcywgJHktYXhpczogbnVsbCkge1xuICBAaWYgJHgtYXhpcyA9PSBzdGFydCB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogbGVmdCAkeS1heGlzO1xuICAgIH1cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiByaWdodCAkeS1heGlzO1xuICAgIH1cbiAgfSBAZWxzZSBpZiAkeC1heGlzID09IGVuZCB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogcmlnaHQgJHktYXhpcztcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogbGVmdCAkeS1heGlzO1xuICAgIH1cbiAgfSBAZWxzZSBpZiAkeC1heGlzID09IGxlZnQgb3IgJHgtYXhpcyA9PSByaWdodCB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogJHgtYXhpcyAkeS1heGlzO1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogJHgtYXhpcyAkeS1heGlzO1xuICAgIH1cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiBjYWxjKDEwMCUgLSAjeyR4LWF4aXN9KSAkeS1heGlzO1xuICAgIH1cbiAgfVxufVxuXG4vLyBBZGQgdHJhbnNmb3JtIGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICR0cmFuc2Zvcm1zIC0gY29tbWEgc2VwYXJhdGVkIGxpc3Qgb2YgdHJhbnNmb3Jtc1xuQG1peGluIHRyYW5zZm9ybSgkdHJhbnNmb3Jtcy4uLikge1xuICAkZXh0cmE6IG51bGw7XG5cbiAgJHg6IG51bGw7XG4gICRsdHItdHJhbnNsYXRlOiBudWxsO1xuICAkcnRsLXRyYW5zbGF0ZTogbnVsbDtcblxuICBAZWFjaCAkdHJhbnNmb3JtIGluICR0cmFuc2Zvcm1zIHtcbiAgICBAaWYgKHN0cmluZy5pbmRleCgkdHJhbnNmb3JtLCB0cmFuc2xhdGUzZCkpIHtcbiAgICAgICR0cmFuc2Zvcm06IHN0ci1yZXBsYWNlKCR0cmFuc2Zvcm0sICd0cmFuc2xhdGUzZCgnKTtcbiAgICAgICR0cmFuc2Zvcm06IHN0ci1yZXBsYWNlKCR0cmFuc2Zvcm0sICcpJyk7XG5cbiAgICAgICRjb29yZGluYXRlczogc3RyLXNwbGl0KCR0cmFuc2Zvcm0sICcsJyk7XG5cbiAgICAgICR4OiBsaXN0Lm50aCgkY29vcmRpbmF0ZXMsIDEpO1xuICAgICAgJHk6IGxpc3QubnRoKCRjb29yZGluYXRlcywgMik7XG4gICAgICAkejogbGlzdC5udGgoJGNvb3JkaW5hdGVzLCAzKTtcblxuICAgICAgJGx0ci10cmFuc2xhdGU6IHRyYW5zbGF0ZTNkKCR4LCAkeSwgJHopO1xuICAgICAgJHJ0bC10cmFuc2xhdGU6IHRyYW5zbGF0ZTNkKGNhbGMoLTEgKiAjeyR4fSksICR5LCAkeik7XG4gICAgfSBAZWxzZSB7XG4gICAgICBAaWYgJGV4dHJhID09IG51bGwge1xuICAgICAgICAkZXh0cmE6ICR0cmFuc2Zvcm07XG4gICAgICB9IEBlbHNlIHtcbiAgICAgICAgJGV4dHJhOiAkZXh0cmEgJHRyYW5zZm9ybTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBAaWYgJHggPT0gJzAnIG9yICR4ID09IG51bGwge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIHRyYW5zZm9ybTogJGx0ci10cmFuc2xhdGUgJGV4dHJhO1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgdHJhbnNmb3JtOiAkbHRyLXRyYW5zbGF0ZSAkZXh0cmE7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgdHJhbnNmb3JtOiAkcnRsLXRyYW5zbGF0ZSAkZXh0cmE7XG4gICAgfVxuICB9XG59XG4iLCJAdXNlIFwic2FzczptYXBcIjtcblxuLyoqXG4gKiBJbXBvcnRlZCBpb25pYyBtaXhpbnMgZm9yIFNDU1MgZnJvbSBkaWZmZXJlbnQgY29tcG9uZW50c1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogRXh0cmFjdGVkIGZyb21cbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9pb25pYy10ZWFtL2lvbmljLWZyYW1ld29yay9ibG9iL21haW4vY29yZS9zcmMvY29tcG9uZW50cy9ncmlkL2dyaWQubWl4aW5zLnNjc3NcbiAqL1xuXG4vLyBSZXNwb25zaXZlIE1peGluc1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuXG4vLyBDcmVhdGVzIGEgZml4ZWQgd2lkdGggZm9yIHRoZSBncmlkIGJhc2VkIG9uIHRoZSBzY3JlZW4gc2l6ZVxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBtaXhpbiBtYWtlLWdyaWQtd2lkdGhzKCR3aWR0aHM6ICRncmlkLXdpZHRocywgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gIEBlYWNoICRicmVha3BvaW50LCAkd2lkdGggaW4gJHdpZHRocyB7XG4gICAgQGluY2x1ZGUgbWVkaWEtYnJlYWtwb2ludC11cCgkYnJlYWtwb2ludCwgJGJyZWFrcG9pbnRzKSB7XG4gICAgICB3aWR0aDogJHdpZHRoO1xuICAgIH1cbiAgfVxuXG4gIG1heC13aWR0aDogMTAwJTtcbn1cblxuXG4vLyBBZGRzIHBhZGRpbmcgdG8gdGhlIGVsZW1lbnQgYmFzZWQgb24gYnJlYWtwb2ludHNcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AbWl4aW4gbWFrZS1icmVha3BvaW50LXBhZGRpbmcoJHBhZGRpbmdzKSB7XG4gIEBlYWNoICRicmVha3BvaW50IGluIG1hcC5rZXlzKCRwYWRkaW5ncykge1xuICAgIEBpbmNsdWRlIG1lZGlhLWJyZWFrcG9pbnQtdXAoJGJyZWFrcG9pbnQpIHtcbiAgICAgICRwYWRkaW5nOiBtYXAuZ2V0KCRwYWRkaW5ncywgJGJyZWFrcG9pbnQpO1xuXG4gICAgICBAaW5jbHVkZSBwYWRkaW5nKCRwYWRkaW5nKTtcbiAgICB9XG4gIH1cbn1cbiIsIkB1c2UgXCJzYXNzOm1hdGhcIjtcbkB1c2UgXCJzYXNzOmNvbG9yXCI7XG5AdXNlIFwic2FzczptYXBcIjtcbkB1c2UgXCJzYXNzOmxpc3RcIjtcblxuLyoqXG4gKiBBcHAgY3VzdG9tIG1peGlucyBmb3IgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogUGxhY2UgaGVyZSBvdXIgY3VzdG9tIG1peGlucy5cbiAqL1xuXG4vLyBNaXhlcyBhIGNvbG9yIHdpdGggYmxhY2sgdG8gY3JlYXRlIGl0cyBzaGFkZS5cbi8vIERlZmF1bHQgdG8gYm9vdHN0cmFwIGxldmVsIDYuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGdldC1jb2xvci1zaGFkZS1wZXJjZW50KCRjb2xvciwgJHBlcmNlbnQ6IDQ4JSkge1xuICAgIEByZXR1cm4gY29sb3IubWl4KCMwMDAsICRjb2xvciwgJHBlcmNlbnQpO1xufVxuXG4vLyBNaXhlcyBhIGNvbG9yIHdpdGggd2hpdGUgdG8gY3JlYXRlIGl0cyB0aW50LlxuLy8gRGVmYXVsdCB0byBib290c3RyYXAgbGV2ZWwgLTEwLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBnZXQtY29sb3ItdGludC1wZXJjZW50KCRjb2xvciwgJHBlcmNlbnQ6IDgwJSkge1xuICAgIEByZXR1cm4gY29sb3IubWl4KCNmZmYsICRjb2xvciwgJHBlcmNlbnQpO1xufVxuXG4vLyBJb25pYyBDb2xvcnNcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4vLyBHZW5lcmF0ZXMgdGhlIGNvbG9yIGNsYXNzZXMgYW5kIHZhcmlhYmxlcyBiYXNlZCBvbiB0aGVcbi8vIGNvbG9ycyBtYXBcblxuQG1peGluIGdlbmVyYXRlLWNvbG9yKCRjb2xvci1uYW1lLCAkY29sb3JzLCAkdGhlbWUpIHtcbiAgICAkY29sb3ItdGhlbWVzOiBtYXAuZ2V0KCRjb2xvcnMsICRjb2xvci1uYW1lKTtcbiAgICAkYmFzZTogbWFwLmdldCgkY29sb3ItdGhlbWVzLCAkdGhlbWUpO1xuXG4gICAgQGlmICR0aGVtZSA9PSAnZGFyaycge1xuICAgICAgICAkYmFzZTogY29sb3IubWl4KG1hcC5nZXQoJGNvbG9yLXRoZW1lcywgJ2xpZ2h0JyksIHdoaXRlLCA4MCUpICFkZWZhdWx0O1xuICAgIH1cblxuICAgIEBpbmNsdWRlIGdlbmVyYXRlLWNvbG9yLXZhcmlhbnRzKCRjb2xvci1uYW1lLCAkYmFzZSk7XG59XG5cbkBtaXhpbiBnZW5lcmF0ZS1jb2xvci12YXJpYW50cygkY29sb3ItbmFtZSwgJGJhc2UpIHtcbiAgICAkY29udHJhc3Q6IGdldF9jb250cmFzdF9jb2xvcigkYmFzZSk7XG4gICAgJHNoYWRlOiBnZXQtY29sb3Itc2hhZGUtcGVyY2VudCgkYmFzZSk7XG4gICAgJHRpbnQ6IGdldC1jb2xvci10aW50LXBlcmNlbnQoJGJhc2UpO1xuXG4gICAgLS0jeyRjb2xvci1uYW1lfTogI3skYmFzZX07XG4gICAgLS0jeyRjb2xvci1uYW1lfS1zaGFkZTogI3skc2hhZGV9O1xuICAgIC0tI3skY29sb3ItbmFtZX0tdGludDogI3skdGludH07XG4gICAgLS0jeyRjb2xvci1uYW1lfS1jb250cmFzdDogI3skY29udHJhc3R9O1xuXG4gICAgLy8gSW50ZXJuYWwgaW9uaWMgdXNlIG9ubHkuXG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX06IHZhcigtLSN7JGNvbG9yLW5hbWV9KTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1iYXNlOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0pO1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXJnYjogI3tjb2xvci10by1yZ2ItbGlzdCgkYmFzZSl9O1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWNvbnRyYXN0OiAjeyRjb250cmFzdH07XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tY29udHJhc3QtcmdiOiAje2NvbG9yLXRvLXJnYi1saXN0KCRjb250cmFzdCl9O1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXNoYWRlOiAjeyRzaGFkZX07XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tdGludDogI3skdGludH07XG5cbiAgICAuaW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9IHtcbiAgICAgICAgLS1pb24tY29sb3I6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfSk7XG4gICAgICAgIC0taW9uLWNvbG9yLWJhc2U6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1iYXNlKTtcbiAgICAgICAgLS1pb24tY29sb3ItcmdiOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tcmdiKTtcbiAgICAgICAgLS1pb24tY29sb3ItY29udHJhc3Q6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1jb250cmFzdCk7XG4gICAgICAgIC0taW9uLWNvbG9yLWNvbnRyYXN0LXJnYjogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWNvbnRyYXN0LXJnYik7XG4gICAgICAgIC0taW9uLWNvbG9yLXNoYWRlOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tc2hhZGUpO1xuICAgICAgICAtLWlvbi1jb2xvci10aW50OiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tdGludCk7XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1vdmVyKCkge1xuICAgICY6Zm9jdXMtdmlzaWJsZSB7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3Zlci1pbnRlcm5hbCgpO1xuICAgIH1cblxuICAgIEBzdXBwb3J0cyBub3Qgc2VsZWN0b3IoOmZvY3VzLXZpc2libGUpIHtcbiAgICAgICAgQGF0LXJvb3Q6Zm9jdXMge1xuICAgICAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1vdmVyLWludGVybmFsKCk7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLW91dGxpbmUoKSB7XG4gICAgJjpmb2N1cy12aXNpYmxlIHtcbiAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1vdXRsaW5lLWludGVybmFsKCk7XG4gICAgfVxuICAgIEBzdXBwb3J0cyBub3Qgc2VsZWN0b3IoOmZvY3VzLXZpc2libGUpIHtcbiAgICAgICAgQGF0LXJvb3Q6Zm9jdXMge1xuICAgICAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1vdXRsaW5lLWludGVybmFsKCk7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLWluc2V0LW91dGxpbmUoKSB7XG4gICAgJjpmb2N1cy12aXNpYmxlIHtcbiAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1pbnNldC1vdXRsaW5lLWludGVybmFsKCk7XG4gICAgfVxuICAgIEBzdXBwb3J0cyBub3Qgc2VsZWN0b3IoOmZvY3VzLXZpc2libGUpIHtcbiAgICAgICAgQGF0LXJvb3Q6Zm9jdXMge1xuICAgICAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1pbnNldC1vdXRsaW5lLWludGVybmFsKCk7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLWJhY2tncm91bmQoKSB7XG4gICAgJjpmb2N1cy12aXNpYmxlIHtcbiAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1iYWNrZ3JvdW5kLWludGVybmFsKCk7XG4gICAgfVxuICAgIEBzdXBwb3J0cyBub3Qgc2VsZWN0b3IoOmZvY3VzLXZpc2libGUpIHtcbiAgICAgICAgQGF0LXJvb3Q6Zm9jdXMge1xuICAgICAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1iYWNrZ3JvdW5kLWludGVybmFsKCk7XG4gICAgICAgIH1cbiAgICB9XG59XG5cblxuQG1peGluIGNvcmUtZm9jdXMtb3Zlci1pbnRlcm5hbCgpIHtcbiAgICBvdXRsaW5lOiBub25lO1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcblxuICAgICY6OmFmdGVyIHtcbiAgICAgICAgQGluY2x1ZGUgcG9zaXRpb24oMHB4LCAwcHgsIDBweCwgMHB4KTtcbiAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICBjb250ZW50OiBcIlwiO1xuICAgICAgICB6LWluZGV4OiAxO1xuICAgICAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgICAgICAgdXNlci1zZWxlY3Q6IG5vbmU7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtYmFja2dyb3VuZC1pbnRlcm5hbCgpO1xuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtb3V0bGluZS1pbnRlcm5hbCgpIHtcbiAgICBvdXRsaW5lOiB2YXIoLS1hMTF5LXNoYWRvdy1mb2N1cy1vdXRsaW5lKTtcbiAgICAvLyBVc2UgcHJpbWFyeSBmb3IgdGV4dCBpbnB1dCBjb250cm9scy5cbiAgICAmOmlzKFxuICAgICAgICBpbnB1dDpub3QoW3R5cGVdKSxcbiAgICAgICAgaW5wdXRbdHlwZV49ZGF0ZV0sXG4gICAgICAgIGlucHV0W3R5cGU9ZW1haWxdLFxuICAgICAgICBpbnB1dFt0eXBlPW1vbnRoXSxcbiAgICAgICAgaW5wdXRbdHlwZT1udW1iZXJdLFxuICAgICAgICBpbnB1dFt0eXBlPXBhc3N3b3JkXSxcbiAgICAgICAgaW5wdXRbdHlwZT1zZWFyY2hdLFxuICAgICAgICBpbnB1dFt0eXBlPXRlbF0sXG4gICAgICAgIGlucHV0W3R5cGU9dGV4dF0sXG4gICAgICAgIGlucHV0W3R5cGU9dGltZV0sXG4gICAgICAgIGlucHV0W3R5cGU9dXJsXSxcbiAgICAgICAgaW5wdXRbdHlwZT13ZWVrXVxuICAgICkge1xuICAgICAgICBvdXRsaW5lLWNvbG9yOiB2YXIoLS1wcmltYXJ5KTtcbiAgICB9XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLWluc2V0LW91dGxpbmUtaW50ZXJuYWwoKSB7XG4gICAgQGluY2x1ZGUgY29yZS1mb2N1cy1vdXRsaW5lLWludGVybmFsKCk7XG4gICAgb3V0bGluZS1vZmZzZXQ6IGNhbGModmFyKC0tYTExeS1zaGFkb3ctZm9jdXMtYm9yZGVyV2lkdGgpICogLTEpO1xufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1iYWNrZ3JvdW5kLWludGVybmFsKCkge1xuICAgIC0tYmFja2dyb3VuZC1mb2N1c2VkOiB2YXIoLS1iYWNrZ3JvdW5kLWZvY3VzZWQsIHZhcigtLWExMXktYmFja2dyb3VuZC1mb2N1cy1iYWNrZ3JvdW5kKSk7XG4gICAgLS1iYWNrZ3JvdW5kLWZvY3VzZWQtb3BhY2l0eTogdmFyKC0tYTExeS1iYWNrZ3JvdW5kLWZvY3VzLW9wYWNpdHkpO1xuICAgIC0tYmFja2dyb3VuZDogdmFyKC0tYTExeS1iYWNrZ3JvdW5kLWZvY3VzLWJhY2tncm91bmQtcmdiKTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1iYWNrZ3JvdW5kKTtcbiAgICBvdXRsaW5lOiBub25lO1xufVxuXG5AbWl4aW4gY29yZS10cmFuc2l0aW9uKCRwcm9wZXJ0aWVzOiBhbGwsICRkdXJhdGlvbjogNTAwbXMsICR0aW1pbmctZnVuY3Rpb246IGVhc2UtaW4tb3V0KSB7XG4gICAgJHRyYW5zaXRpb25zOiAoKTtcbiAgICBAZWFjaCAkcHJvcGVydHkgaW4gJHByb3BlcnRpZXMge1xuICAgICAgJHRyYW5zaXRpb25zOiBsaXN0LmFwcGVuZCgkdHJhbnNpdGlvbnMsICRwcm9wZXJ0eSAkZHVyYXRpb24gJHRpbWluZy1mdW5jdGlvbiwgY29tbWEpO1xuICAgIH1cblxuICAgIC13ZWJraXQtdHJhbnNpdGlvbjogJHRyYW5zaXRpb25zO1xuICAgIHRyYW5zaXRpb246ICR0cmFuc2l0aW9ucztcbn1cblxuQG1peGluIHNyLW9ubHkoKSB7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHdpZHRoOiAxcHg7XG4gICAgaGVpZ2h0OiAxcHg7XG4gICAgcGFkZGluZzogMDtcbiAgICBtYXJnaW46IC0xcHg7XG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICBjbGlwOiByZWN0KDAsIDAsIDAsIDApO1xuICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgYm9yZGVyOiAwO1xufVxuXG5AbWl4aW4gZWxsaXBzaXMoJGxpbmVzOiAxKSB7XG4gICAgQGlmICgkbGluZXMgPT0gMSkge1xuICAgICAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgICB9IEBlbHNlIHtcbiAgICAgICAgLy8gT25seSBzdXBwb3J0ZWQgb24gQW5kcm9pZCAxMjQrLCBpT3MgMTErLiBodHRwczovL2Nhbml1c2UuY29tL2Nzcy1saW5lLWNsYW1wXG4gICAgICAgIEBzdXBwb3J0cyAoLXdlYmtpdC1saW5lLWNsYW1wOiAyKSB7XG4gICAgICAgICAgICAtd2Via2l0LWxpbmUtY2xhbXA6ICRsaW5lcztcbiAgICAgICAgICAgIC13ZWJraXQtYm94LW9yaWVudDogdmVydGljYWw7XG4gICAgICAgICAgICBkaXNwbGF5OiAtd2Via2l0LWJveDtcbiAgICAgICAgICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgICAgICAgICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgICAgICAgICAgIHdoaXRlLXNwYWNlOiBub3JtYWw7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbkBtaXhpbiBwb2ludGVyLWV2ZW50cy1vbi1idXR0b25zKCkge1xuICAgIGEsXG4gICAgaW9uLWJ1dHRvbixcbiAgICBidXR0b24sXG4gICAgYXVkaW8sXG4gICAgdmlkZW8sXG4gICAgc2VsZWN0LFxuICAgIGlucHV0LFxuICAgIGlmcmFtZSxcbiAgICBbcm9sZT1cImJ1dHRvblwiXSB7XG4gICAgICAgIHBvaW50ZXItZXZlbnRzOiB2aXNpYmxlO1xuICAgIH1cbn1cblxuLyoqXG4gKiBTYW1lIGFzIGl0ZW0tcHVzaC1zdmctdXJsIGJ1dCBhZG1pdHMgZmxpcC1ydGxcbiAqL1xuQG1peGluIHB1c2gtYXJyb3ctY29sb3IoJGZpbGw6IDYyNjI2MiwgJGZsaXAtcnRsOiBmYWxzZSkge1xuICAgICRpdGVtLWRldGFpbC1wdXNoLXN2ZzogXCI8c3ZnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zycgdmlld0JveD0nMCAwIDEyIDIwJz48cGF0aCBkPSdNMiwyMGwtMi0ybDgtOEwwLDJsMi0ybDEwLDEwTDIsMjB6JyBmaWxsPScjeyRmaWxsfScvPjwvc3ZnPlwiO1xuXG4gICAgQGluY2x1ZGUgc3ZnLWJhY2tncm91bmQtaW1hZ2UoJGl0ZW0tZGV0YWlsLXB1c2gtc3ZnLCAkZmxpcC1ydGwpO1xufVxuXG5AbWl4aW4gYm9yZGVyLXN0YXJ0KCRweCwgJHR5cGU6IG51bGwsICRjb2xvcjogbnVsbCkge1xuICAgIEBpbmNsdWRlIHByb3BlcnR5LWhvcml6b250YWwoYm9yZGVyLCAkcHggJHR5cGUgJGNvbG9yLCBudWxsKTtcbn1cblxuQG1peGluIGJvcmRlci1lbmQoJHB4LCAkdHlwZTogbnVsbCwgJGNvbG9yOiBudWxsKSB7XG4gICAgQGluY2x1ZGUgcHJvcGVydHktaG9yaXpvbnRhbChib3JkZXIsIG51bGwsICRweCAkdHlwZSAkY29sb3IpO1xufVxuXG5AbWl4aW4gc2FmZS1hcmVhLXBhZGRpbmctc3RhcnQoKSB7XG4gICAgcGFkZGluZy1sZWZ0OiB2YXIoLS1pb24tc2FmZS1hcmVhLWxlZnQpO1xuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgICAgcGFkZGluZy1sZWZ0OiAwcHg7XG4gICAgICAgIHBhZGRpbmctcmlnaHQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtcmlnaHQpO1xuICAgIH1cbn1cblxuQG1peGluIHNhZmUtYXJlYS1wYWRkaW5nLWVuZCgpIHtcbiAgICBwYWRkaW5nLXJpZ2h0OiB2YXIoLS1pb24tc2FmZS1hcmVhLXJpZ2h0KTtcbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICAgIHBhZGRpbmctcmlnaHQ6IDBweDtcbiAgICAgICAgcGFkZGluZy1sZWZ0OiB2YXIoLS1pb24tc2FmZS1hcmVhLWxlZnQpO1xuICAgIH1cbn1cblxuQG1peGluIHNhZmUtYXJlYS1wYWRkaW5nLWhvcml6b250YWwoKSB7XG4gICAgcGFkZGluZy1sZWZ0OiB2YXIoLS1pb24tc2FmZS1hcmVhLWxlZnQpO1xuICAgIHBhZGRpbmctcmlnaHQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtcmlnaHQpO1xuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgICAgcGFkZGluZy1sZWZ0OiB2YXIoLS1pb24tc2FmZS1hcmVhLXJpZ2h0KTtcbiAgICAgICAgcGFkZGluZy1yaWdodDogdmFyKC0taW9uLXNhZmUtYXJlYS1sZWZ0KTtcbiAgICB9XG59XG5cbkBtaXhpbiBjb3JlLWhlYWRpbmdzKCkge1xuICAgIGgxIHtcbiAgICAgICAgZm9udDogdmFyKC0tbWRsLXR5cG9ncmFwaHktaGVhZGluZzEtZm9udCk7XG4gICAgfVxuICAgIGgyLCAuaXRlbS1oZWFkaW5nIHtcbiAgICAgICAgZm9udDogdmFyKC0tbWRsLXR5cG9ncmFwaHktaGVhZGluZzItZm9udCk7XG4gICAgfVxuICAgIGgzIHtcbiAgICAgICAgZm9udDogdmFyKC0tbWRsLXR5cG9ncmFwaHktaGVhZGluZzMtZm9udCk7XG4gICAgfVxuICAgIGg0IHtcbiAgICAgICAgZm9udDogdmFyKC0tbWRsLXR5cG9ncmFwaHktaGVhZGluZzQtZm9udCk7XG4gICAgfVxuICAgIGg1IHtcbiAgICAgICAgZm9udDogdmFyKC0tbWRsLXR5cG9ncmFwaHktaGVhZGluZzUtZm9udCk7XG4gICAgfVxuICAgIGg2IHtcbiAgICAgICAgZm9udDogdmFyKC0tbWRsLXR5cG9ncmFwaHktaGVhZGluZzYtZm9udCk7XG4gICAgfVxufVxuXG5AbWl4aW4gZGFya21vZGUoKSB7XG4gICAgQGF0LXJvb3QgOnJvb3QuZGFyayAmIHtcbiAgICAgICAgQGNvbnRlbnQ7XG4gICAgfVxufVxuXG5AbWl4aW4gaG9yaXpvbnRhbF9zY3JvbGxfaXRlbSgkd2lkdGgsICRtaW4td2lkdGgsICRtYXgtd2lkdGgpIHtcbiAgICBmbGV4OiAwIDAgJHdpZHRoO1xuICAgIG1pbi13aWR0aDogJG1pbi13aWR0aDtcbiAgICBtYXgtd2lkdGg6ICRtYXgtd2lkdGg7XG4gICAgYWxpZ24tc2VsZjogc3RyZXRjaDtcbiAgICBkaXNwbGF5OiBibG9jaztcblxuICAgIGlvbi1jYXJkIHtcbiAgICAgICAgLS12ZXJ0aWNhbC1zcGFjaW5nOiAxMHB4O1xuICAgICAgICAtLWhvcml6b250YWwtc3BhY2luZzogMTBweDtcblxuICAgICAgICB3aWR0aDogY2FsYygxMDAlIC0gdmFyKC0taG9yaXpvbnRhbC1zcGFjaW5nKSAtIHZhcigtLWhvcml6b250YWwtc3BhY2luZykpO1xuICAgICAgICBoZWlnaHQ6IGNhbGMoMTAwJSAtIHZhcigtLXZlcnRpY2FsLXNwYWNpbmcpIC0gdmFyKC0tdmVydGljYWwtc3BhY2luZykpO1xuICAgICAgICBtYXJnaW46IHZhcigtLXZlcnRpY2FsLXNwYWNpbmcpIHZhcigtLWhvcml6b250YWwtc3BhY2luZyk7XG5cbiAgICAgICAgQG1lZGlhIChtYXgtd2lkdGg6IDM2MHB4KSB7XG4gICAgICAgICAgICAtLWhvcml6b250YWwtc3BhY2luZzogNnB4O1xuICAgICAgICB9XG4gICAgfVxufVxuXG4vLyBDb2xvciBtaXhpbnMuXG5AZnVuY3Rpb24gZ2V0X2JyaWdodG5lc3MoJGNvbG9yKSB7XG4gICAgQHJldHVybiBtYXRoLmRpdihyZWQoJGNvbG9yKSArIGdyZWVuKCRjb2xvcikgKyBibHVlKCRjb2xvciksIDMpO1xufVxuXG4vLyBHZXQgdGhlIGJldHRlciBjb2xvciBjb250cmFzdCB1c2luZyBXQ0FHIGFsZ29yeXRobS5cbkBmdW5jdGlvbiBnZXRfY29udHJhc3RfY29sb3IoJGNvbG9yKSB7XG4gICAgJGx1bWlhbmNlOiBsdW1pbmFuY2UoJGNvbG9yKTtcblxuICAgIC8vIFdoaXRlIGx1bWlhbmNlIGlzIDEuXG4gICAgJHdoaXRlQ29udHJhc3Q6IG1hdGguZGl2KCRsdW1pYW5jZSArIDAuMDUsIDEgKyAwLjA1KTtcbiAgICAvLyBXaGl0ZSBsdW1pYW5jZSBpcyAwLlxuICAgICRibGFja0NvbnRyYXN0OiBtYXRoLmRpdigwLjA1LCAkbHVtaWFuY2UgKyAwLjA1KTtcblxuICAgIEByZXR1cm4gaWYoJHdoaXRlQ29udHJhc3QgPCAkYmxhY2tDb250cmFzdCwgd2hpdGUsIGJsYWNrKTtcbn1cblxuLy8gQ29sb3IgY29udHJhc3QgdXNpbmcgeWlxIGFwcm94aW1hdGlvbiB3aXRoIDE1MCB0aHJlc2hvbGQuXG5AZnVuY3Rpb24gZ2V0X2NvbnRyYXN0X2NvbG9yX3lpcSgkY29sb3IsICRkYXJrOiBibGFjaywgJGxpZ2h0OiB3aGl0ZSkge1xuICAgICRyOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJyZWRcIik7XG4gICAgJGc6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImdyZWVuXCIpO1xuICAgICRiOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJibHVlXCIpO1xuXG4gICAgJHlpcTogbWF0aC5kaXYoKCRyICogMjk5KSArICgkZyAqIDU4NykgKyAoJGIgKiAxMTQpLCAxMDAwKTtcblxuICAgIEByZXR1cm4gaWYoJHlpcSA+PSAxMjgsICRkYXJrLCAkbGlnaHQpO1xufVxuXG4vLyBXQ0FHIGNvbnRyYXN0IGFsZ29yaXRobVxuQGZ1bmN0aW9uIGNoZWNrLWNvbnRyYXN0KCRmb3JlZ3JvdW5kLCAkYmFja2dyb3VuZCkge1xuICAgICRmb3JlZ3JvdW5kTHVtaWFuY2U6IGx1bWluYW5jZSgkZm9yZWdyb3VuZCk7XG4gICAgJGJhY2tncm91bmRMdW1pbmFuY2U6IGx1bWluYW5jZSgkYmFja2dyb3VuZCk7XG5cbiAgICBAaWYgKCRiYWNrZ3JvdW5kTHVtaW5hbmNlIDwgJGZvcmVncm91bmRMdW1pYW5jZSkge1xuICAgICAgICBAcmV0dXJuIG1hdGguZGl2KCRiYWNrZ3JvdW5kTHVtaW5hbmNlICsgMC4wNSwgJGZvcmVncm91bmRMdW1pYW5jZSArIDAuMDUpO1xuICAgIH0gQGVsc2Uge1xuICAgICAgICBAcmV0dXJuIG1hdGguZGl2KCRmb3JlZ3JvdW5kTHVtaWFuY2UgKyAwLjA1LCAkYmFja2dyb3VuZEx1bWluYW5jZSArIDAuMDUpO1xuICAgIH1cbn1cblxuQGZ1bmN0aW9uIGx1bWluYW5jZSgkY29sb3IpIHtcbiAgICAkcjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwicmVkXCIpO1xuICAgICRnOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJncmVlblwiKTtcbiAgICAkYjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiYmx1ZVwiKTtcblxuICAgICRyOiBjb21wb25lbnQtbHVtaW5hbmNlKCRyKTtcbiAgICAkZzogY29tcG9uZW50LWx1bWluYW5jZSgkZyk7XG4gICAgJGI6IGNvbXBvbmVudC1sdW1pbmFuY2UoJGIpO1xuXG4gICAgQHJldHVybiAkciAqIDAuMjEyNiArICRnICogMC43MTUyICsgJGIgKiAwLjA3MjI7XG59XG5cbkBmdW5jdGlvbiBjb21wb25lbnQtbHVtaW5hbmNlKCR2YWx1ZSkge1xuICAgICR2YWx1ZTogbWF0aC5kaXYoJHZhbHVlLCAyNTUpO1xuXG4gICAgQGlmICgkdmFsdWUgPD0gMC4wMzkyOCkge1xuICAgICAgICBAcmV0dXJuIG1hdGguZGl2KCR2YWx1ZSwgMTIuOTIpO1xuICAgIH0gQGVsc2Uge1xuICAgICAgICBAcmV0dXJuIG1hdGgucG93KG1hdGguZGl2KCR2YWx1ZSArIDAuMDU1LCAxLjA1NSksIDIuNCk7XG4gICAgfVxufVxuIiwiLypcbiAqIEFwcCBDdXN0b20gQXBwIHZhcmlhYmxlcyBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBQbGFjZSBoZXJlIGFsbCBjdXN0b20gYXBwIHZhcmlhYmxlcy5cbiAqL1xuIiwiLypcbiAqIEFwcCBHbG9iYWwgdmFyaWFibGVzIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIFBsYWNlIGhlcmUgYWxsIGdsb2JhbCB2YXJpYWJsZXMuXG4gKi9cblxuQHVzZSBcInNhc3M6Y29sb3JcIjtcblxuJHdoaXRlOiAgICAgICAjZmZmZmZmICFkZWZhdWx0O1xuJGdyYXktMTAwOiAgICAjZjhmOWZhICFkZWZhdWx0O1xuJGdyYXktMjAwOiAgICAjZTllY2VmICFkZWZhdWx0O1xuJGdyYXktMzAwOiAgICAjZGVlMmU2ICFkZWZhdWx0OyAvLyBTdHJva2VcbiRncmF5LTQwMDogICAgI2NlZDRkYSAhZGVmYXVsdDtcbiRncmF5LTUwMDogICAgIzhmOTU5ZSAhZGVmYXVsdDsgLy8gU3Ryb2tlIG9uIGlucHV0c1xuJGdyYXktNjAwOiAgICAjNmE3MzdiICFkZWZhdWx0O1xuJGdyYXktNzAwOiAgICAjNDk1MDU3ICFkZWZhdWx0O1xuJGdyYXktODAwOiAgICAjMzQzYTQwICFkZWZhdWx0O1xuJGdyYXktOTAwOiAgICAjMjgyODI4ICFkZWZhdWx0OyAvLyBDb3B5IHRleHRcbiRibGFjazogICAgICAgIzAwMDAwMCAhZGVmYXVsdDsgLy8gQXZvaWQgdXNhZ2VcblxuJGJsdWU6ICAgICAgICAjMGY2Y2JmICFkZWZhdWx0O1xuJGN5YW46ICAgICAgICAjMDA4MTk2ICFkZWZhdWx0OyAvLyBOb3QgdXNlZC5cbiRncmVlbjogICAgICAgIzM1N2EzMiAhZGVmYXVsdDtcbiRyZWQ6ICAgICAgICAgI2NhMzEyMCAhZGVmYXVsdDtcbiR5ZWxsb3c6ICAgICAgI2YwYWQ0ZSAhZGVmYXVsdDtcblxuJGJyYW5kLWNvbG9yOiAjZjk4MDEyICFkZWZhdWx0O1xuXG4kdGV4dC1jb2xvcjogICAgICAgICAgICAgICAkZ3JheS05MDAgIWRlZmF1bHQ7XG4kdGV4dC1jb2xvci1yZ2I6ICAgICAgICAgICBjb2xvci10by1yZ2ItbGlzdCgkdGV4dC1jb2xvcikgIWRlZmF1bHQ7XG4kdGV4dC1jb2xvci1kYXJrOiAgICAgICAgICAkd2hpdGUgIWRlZmF1bHQ7XG4kdGV4dC1jb2xvci1kYXJrLXJnYjogICAgICBjb2xvci10by1yZ2ItbGlzdCgkdGV4dC1jb2xvci1kYXJrKSAhZGVmYXVsdDtcblxuJGJhY2tncm91bmQtY29sb3I6ICAgICAgICAgICR3aGl0ZSAhZGVmYXVsdDtcbiRiYWNrZ3JvdW5kLWNvbG9yLXJnYjogICAgICBjb2xvci10by1yZ2ItbGlzdCgkYmFja2dyb3VuZC1jb2xvcikgIWRlZmF1bHQ7XG4kYmFja2dyb3VuZC1jb2xvci1kYXJrOiAgICAgJGdyYXktOTAwICFkZWZhdWx0OyAvLyAjMWExYTFhXG4kYmFja2dyb3VuZC1jb2xvci1kYXJrLXJnYjogY29sb3ItdG8tcmdiLWxpc3QoJGJhY2tncm91bmQtY29sb3ItZGFyaykgIWRlZmF1bHQ7XG5cbiRpb24taXRlbS1iYWNrZ3JvdW5kOiAgICAgICR3aGl0ZSAhZGVmYXVsdDtcbiRpb24taXRlbS1iYWNrZ3JvdW5kLXJnYjogIGNvbG9yLXRvLXJnYi1saXN0KCRpb24taXRlbS1iYWNrZ3JvdW5kKSAhZGVmYXVsdDtcbiRpb24taXRlbS1iYWNrZ3JvdW5kLWRhcms6ICRncmF5LTkwMCAhZGVmYXVsdDtcbiRpb24taXRlbS1iYWNrZ3JvdW5kLWRhcmstcmdiOiBjb2xvci10by1yZ2ItbGlzdCgkaW9uLWl0ZW0tYmFja2dyb3VuZC1kYXJrKSAhZGVmYXVsdDtcblxuJHByaW1hcnk6ICAgICAgJGJyYW5kLWNvbG9yICFkZWZhdWx0O1xuJHByaW1hcnktZGFyazogJGJyYW5kLWNvbG9yICFkZWZhdWx0O1xuJHNlY29uZGFyeTogICAgJGdyYXktMzAwICFkZWZhdWx0O1xuJGRhbmdlcjogICAgICAgJHJlZCAhZGVmYXVsdDtcbiR3YXJuaW5nOiAgICAgICR5ZWxsb3cgIWRlZmF1bHQ7XG4kc3VjY2VzczogICAgICAkZ3JlZW4gIWRlZmF1bHQ7XG4kaW5mbzogICAgICAgICAkYmx1ZSAhZGVmYXVsdDtcbiRsaWdodDogICAgICAgICRncmF5LTEwMCAhZGVmYXVsdDtcbiRtZWRpdW06ICAgICAgICRncmF5LTcwMCAhZGVmYXVsdDtcbiRkYXJrOiAgICAgICAgICRncmF5LTkwMCAhZGVmYXVsdDtcblxuJGNvbG9yczogIChcbiAgICBwcmltYXJ5OiAobGlnaHQ6ICRwcmltYXJ5LCBkYXJrOiAkcHJpbWFyeS1kYXJrKSxcbiAgICBzZWNvbmRhcnk6IChsaWdodDogJHNlY29uZGFyeSwgZGFyazogJGdyYXktNzAwKSxcbiAgICBzdWNjZXNzOiAobGlnaHQ6ICRzdWNjZXNzKSxcbiAgICB3YXJuaW5nOiAobGlnaHQ6ICR3YXJuaW5nKSxcbiAgICBkYW5nZXI6ICAobGlnaHQ6ICRkYW5nZXIpLFxuICAgIGluZm86IChsaWdodDogJGluZm8pLFxuICAgIGxpZ2h0OiAobGlnaHQ6ICRsaWdodCwgZGFyazogJGRhcmspLFxuICAgIG1lZGl1bTogKGxpZ2h0OiAkbWVkaXVtLCBkYXJrOiAkZ3JheS0yMDApLFxuICAgIGRhcms6IChsaWdodDogJGRhcmssIGRhcms6ICRsaWdodCksXG4pICFkZWZhdWx0O1xuXG4vKipcbiAqIExheW91dCBCcmVha3BvaW50c1xuICpcbiAqIGh0dHBzOi8vaW9uaWNmcmFtZXdvcmsuY29tL2RvY3MvbGF5b3V0L2dyaWQjZGVmYXVsdC1icmVha3BvaW50c1xuICovXG5cbi8vIFRoZSBtaW5pbXVtIGRpbWVuc2lvbnMgYXQgd2hpY2ggeW91ciBsYXlvdXQgd2lsbCBjaGFuZ2UsXG4vLyBhZGFwdGluZyB0byBkaWZmZXJlbnQgc2NyZWVuIHNpemVzLCBmb3IgdXNlIGluIG1lZGlhIHF1ZXJpZXNcbiRzY3JlZW4tYnJlYWtwb2ludHM6IChcbiAgICB4czogMHB4LFxuICAgIHNtOiA1NzZweCxcbiAgICBtZDogNzY4cHgsXG4gICAgbGc6IDk5MnB4LFxuICAgIHRhYmxldDogOTkycHgsXG4gICAgeGw6IDEyMDBweFxuKSAhZGVmYXVsdDtcblxuJGNvcmUtY291cnNlLWltYWdlLWJhY2tncm91bmQ6ICM4MWVjZWMsICM3NGI5ZmYsICNhMjliZmUsICNkZmU2ZTksICMwMGI4OTQsICMwOTg0ZTMsICNiMmJlYzMsICNmZGNiNmUsICNmZDc5YTgsICM2YzVjZTcgIWRlZmF1bHQ7XG4kY29yZS1kZC1xdWVzdGlvbi1jb2xvcnM6ICNGRkZGRkYsICNCMEM0REUsICNEQ0RDREMsICNEOEJGRDgsICM4N0NFRkEsICNEQUE1MjAsICNGRkQ3MDAsICNGMEU2OEMgIWRlZmF1bHQ7XG4kY29yZS10ZXh0LWhpZ2h0bGlnaHQtYmFja2dyb3VuZC1jb2xvcjogY29sb3IuYWRqdXN0KCRibHVlLCAkbGlnaHRuZXNzOiA0MCUpICFkZWZhdWx0O1xuXG4kY29yZS1maXhlZC11cmw6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtYWx3YXlzLXNob3ctbWFpbi1tZW51OiBmYWxzZSAhZGVmYXVsdDtcbi8vIERlcHJlY2F0ZWQgaW4gNS4zLCB1c2UgdGhlIG5ldyBwZXItc2l0ZSBkaXNhYmxlZCBmZWF0dXJlIGluc3RlYWQuXG4kY29yZS1mb3JtYXQtdGV4dC1uZXZlci1zaG9ydGVuOiBmYWxzZSAhZGVmYXVsdDtcblxuJGNvcmUtaGlkZS1jb3Vyc2VpbWFnZS1vbi1jb3Vyc2U6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtaGlkZS1wcm9ncmVzcy1vbi1jb3Vyc2U6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtaGlkZS1wcm9ncmVzcy1vbi1zZWN0aW9uLXNlbGVjdG9yOiBmYWxzZSAhZGVmYXVsdDtcblxuJGNvcmUtY291cnNlLWhpZGUtcHJvZ3Jlc3Mtb24tbGlzdC1pdGVtczogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1jb3Vyc2UtaGlkZS10aHVtYi1vbi1jYXJkczogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1jb3Vyc2UtdGh1bWItb24tY2FyZHMtYmFja2dyb3VuZDogbnVsbCAhZGVmYXVsdDtcbiRjb3JlLWNvdXJzZS1oaWRlLXByb2dyZXNzLW9uLWNhcmRzOiBmYWxzZSAhZGVmYXVsdDtcblxuLy8gQ29uZmlndXJhdGlvbiBvcHRpb25zIGZvciBsb2dpbiBwYWdlLlxuJGNvcmUtbG9naW4tYnV0dG9uLW91dGxpbmU6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbG9naW4tYnV0dG9uLW91dGxpbmUtZGFyazogJGNvcmUtbG9naW4tYnV0dG9uLW91dGxpbmUgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1sb2FkaW5nLWNvbG9yOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWxvZ2luLWxvYWRpbmctY29sb3ItZGFyazogJHRleHQtY29sb3ItZGFyayAhZGVmYXVsdDtcbiRjb3JlLWxvZ2luLWhpZGUtZm9yZ290LXBhc3N3b3JkOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWxvZ2luLWhpZGUtbmVlZC1oZWxwOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWxvZ2luLWhpZGUtcXJjb2RlOiBmYWxzZSAhZGVmYXVsdDtcblxuLy8gQ29uZmlndXJhdGlvbiBvcHRpb25zIGZvciBtb3JlIHBhZ2UuIChkZXByZWNhdGVkIG9uIDQuMClcbiRjb3JlLW1vcmUtaGlkZS1zaXRlaW5mbzogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1tb3JlLWhpZGUtc2l0ZW5hbWU6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbW9yZS1oaWRlLXNpdGV1cmw6IGZhbHNlICFkZWZhdWx0O1xuXG4vLyBDb25maWd1cmF0aW9uIG9wdGlvbnMgZm9yIHVzZXIgcGFnZS5cbiRjb3JlLXVzZXItaGlkZS1zaXRlaW5mbzogJGNvcmUtbW9yZS1oaWRlLXNpdGVpbmZvICFkZWZhdWx0O1xuJGNvcmUtdXNlci1oaWRlLXNpdGVuYW1lOiAkY29yZS1tb3JlLWhpZGUtc2l0ZW5hbWUgIWRlZmF1bHQ7XG4kY29yZS11c2VyLWhpZGUtc2l0ZXVybDogJGNvcmUtbW9yZS1oaWRlLXNpdGV1cmwgIWRlZmF1bHQ7XG5cbi8vIEFjdGl2aXR5IGljb24gYmFja2dyb3VuZCBjb2xvcnMuIE9ubHkgdXNlZCBvbiA0LjAtNC4zLiBAZGVwcmVjYXRlZG9ubW9vZGxlIHNpbmNlIDQuNC5cbiRhY3Rpdml0eS1pY29uLWJhY2tncm91bmQtY29sb3JzOiAoXG4gICAgYWRtaW5pc3RyYXRpb246ICM1ZDYzZjYsXG4gICAgYXNzZXNzbWVudDogI2ViNjZhMixcbiAgICBjb2xsYWJvcmF0aW9uOiAjZjc2MzRkLFxuICAgIGNvbW11bmljYXRpb246ICMxMWE2NzYsXG4gICAgY29udGVudDogIzM5OWJlMixcbiAgICBpbnRlcmZhY2U6ICNhMzc4ZmZcbikgIWRlZmF1bHQ7XG5cbi8vIE1vb2RsZSA0LjQgb253YXJkcy5cbiRhY3Rpdml0eS1pY29uLWNvbG9yczogKFxuICAgIGFkbWluaXN0cmF0aW9uOiAjZGE1OGVmLFxuICAgIGFzc2Vzc21lbnQ6ICNmOTAwODYsXG4gICAgY29sbGFib3JhdGlvbjogIzViNDBmZixcbiAgICBjb21tdW5pY2F0aW9uOiAjZWI2MjAwLFxuICAgIGNvbnRlbnQ6ICMwMDk5YWQsXG4gICAgaW50ZXJhY3RpdmVjb250ZW50OiAjOGQzZDFiXG4pICFkZWZhdWx0O1xuXG4kYWN0aXZpdHktaWNvbi1jb2xvci1maWx0ZXJzOiAoXG4gICAgYWRtaW5pc3RyYXRpb246IGJyaWdodG5lc3MoMCUpIGludmVydCg0NSUpIHNlcGlhKDQ2JSkgc2F0dXJhdGUoMzgxOSUpIGh1ZS1yb3RhdGUoMjYwZGVnKSBicmlnaHRuZXNzKDEwMSUpIGNvbnRyYXN0KDg3JSksXG4gICAgYXNzZXNzbWVudDogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDM2JSkgc2VwaWEoOTglKSBzYXR1cmF0ZSg2OTY5JSkgaHVlLXJvdGF0ZSgzMTVkZWcpIGJyaWdodG5lc3MoOTAlKSBjb250cmFzdCgxMTklKSxcbiAgICBjb2xsYWJvcmF0aW9uOiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoMjUlKSBzZXBpYSg1NCUpIHNhdHVyYXRlKDYyMjYlKSBodWUtcm90YXRlKDI0NWRlZykgYnJpZ2h0bmVzcygxMDAlKSBjb250cmFzdCgxMDIlKSxcbiAgICBjb21tdW5pY2F0aW9uOiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoNDglKSBzZXBpYSg3NCUpIHNhdHVyYXRlKDQ4ODclKSBodWUtcm90YXRlKDExZGVnKSBicmlnaHRuZXNzKDEwMiUpIGNvbnRyYXN0KDEwMSUpLFxuICAgIGNvbnRlbnQ6IGJyaWdodG5lc3MoMCUpIGludmVydCg0OSUpIHNlcGlhKDUyJSkgc2F0dXJhdGUoNDY3NSUpIGh1ZS1yb3RhdGUoMTU2ZGVnKSBicmlnaHRuZXNzKDg5JSkgY29udHJhc3QoMTAyJSksXG4gICAgaW50ZXJhY3RpdmVjb250ZW50OiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoMjUlKSBzZXBpYSg2MyUpIHNhdHVyYXRlKDExNTIlKSBodWUtcm90YXRlKDM0NGRlZykgYnJpZ2h0bmVzcyg5NCUpIGNvbnRyYXN0KDkxJSlcbikgIWRlZmF1bHQ7XG5cbiRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1jYXRlZ29yeTogIzhlMjRhYSAhZGVmYXVsdDtcbiRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1jb3Vyc2U6ICRyZWQgIWRlZmF1bHQ7XG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktZ3JvdXA6ICR5ZWxsb3cgIWRlZmF1bHQ7XG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktdXNlcjogJGJsdWUgIWRlZmF1bHQ7XG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktc2l0ZTogJGdyZWVuICFkZWZhdWx0O1xuXG4vLyBDYWxlbmRhciBldmVudCBjYXRlZ29yeSBiYWNrZ3JvdW5kIGNvbG9ycy5cbiRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1jb2xvcnM6IChcbiAgICBjYXRlZ29yeTogJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWNhdGVnb3J5LFxuICAgIGNvdXJzZTogJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWNvdXJzZSxcbiAgICBncm91cDogJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWdyb3VwLFxuICAgIHVzZXI6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS11c2VyLFxuICAgIHNpdGU6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1zaXRlLFxuKSAhZGVmYXVsdDtcbiIsIkB1c2UgXCJzcmMvdGhlbWUvZ2xvYmFsc1wiIGFzICo7XG5cbjpob3N0IC5hZGRvbi1tb2RfZm9ydW0tcG9zdCB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0taW9uLWl0ZW0tYmFja2dyb3VuZCk7XG4gICAgYm9yZGVyLWJvdHRvbTogdmFyKC0tYWRkb24tZm9ydW0tYm9yZGVyLWNvbG9yLCAxcHgpIHNvbGlkIHZhcigtLWFkZG9uLWZvcnVtLWJvcmRlci1jb2xvcik7XG5cbiAgICAuYWRkb24tZm9ydW0tc3RhciB7XG4gICAgICAgIGNvbG9yOiB2YXIoLS1jb3JlLXN0YXItY29sb3IpO1xuICAgIH1cblxuICAgIC5jb3JlLWdyb3VwbmFtZSB7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgIGdhcDogNHB4O1xuICAgIH1cblxuICAgIGlvbi1jYXJkLWhlYWRlciAuaXRlbSB7XG5cbiAgICAgICAgJi5oaWdobGlnaHQ6OnBhcnQobmF0aXZlKSB7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1hZGRvbi1mb3J1bS1oaWdobGlnaHQtY29sb3IpO1xuICAgICAgICB9XG5cbiAgICAgICAgaW9uLWxhYmVsIHtcbiAgICAgICAgICAgIG1hcmdpbi10b3A6IDRweDtcblxuICAgICAgICAgICAgaDIge1xuICAgICAgICAgICAgICAgIG1hcmdpbi10b3A6IDhweDtcbiAgICAgICAgICAgICAgICBtYXJnaW4tYm90dG9tOiA4cHg7XG4gICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgICAgICAgICAgICAgZmxleC1ncm93OiAxO1xuXG4gICAgICAgICAgICAgICAgaW9uLWljb24ge1xuICAgICAgICAgICAgICAgICAgICBAaW5jbHVkZSBtYXJnaW4oMCwgNnB4LCAwLCAwKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICAgICAgY29yZS11c2VyLWF2YXRhciB7XG4gICAgICAgICAgICAtLWNvcmUtYXZhdGFyLXNpemU6IHZhcigtLWFkZG9uLWZvcnVtLWF2YXRhci1zaXplKTtcblxuICAgICAgICAgICAgQGluY2x1ZGUgbWFyZ2luKDAsIDhweCwgMCwgMCk7XG4gICAgICAgIH1cblxuICAgICAgICAuYWRkb24tbW9kLWZvcnVtLXBvc3QtdGl0bGUsXG4gICAgICAgIC5hZGRvbi1tb2QtZm9ydW0tcG9zdC1pbmZvIHtcbiAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICB9XG5cbiAgICAgICAgLmFkZG9uLW1vZC1mb3J1bS1wb3N0LWluZm8ge1xuICAgICAgICAgICAgbWFyZ2luLXRvcDogOHB4O1xuICAgICAgICAgICAgYWxpZ24taXRlbXM6IHN0YXJ0O1xuICAgICAgICB9XG5cbiAgICAgICAgLmFkZG9uLW1vZC1mb3J1bS1wb3N0LXRpdGxlICsgLmFkZG9uLW1vZC1mb3J1bS1wb3N0LWluZm8ge1xuICAgICAgICAgICAgbWFyZ2luLXRvcDogMHB4O1xuICAgICAgICB9XG5cbiAgICAgICAgLmFkZG9uLW1vZC1mb3J1bS1wb3N0LWluZm8gLmFkZG9uLW1vZC1mb3J1bS1wb3N0LWF1dGhvciB7XG4gICAgICAgICAgICBmbGV4LWdyb3c6IDE7XG4gICAgICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgICB9XG5cbiAgICAgICAgLmFkZG9uLW1vZC1mb3J1bS1wb3N0LXRpdGxlLW9wdGlvbnMge1xuICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgICAgICBnYXA6IDRweDtcbiAgICAgICAgICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gICAgICAgICAgICBpb24tYnV0dG9uIHtcbiAgICAgICAgICAgICAgICBtYXJnaW46IDBweDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfVxuXG4gICAgaW9uLWNhcmQtY29udGVudCB7XG4gICAgICAgIHBhZGRpbmctdG9wOiAxNHB4O1xuICAgIH1cblxuICAgIC5pdGVtIC5pdGVtLWlubmVyIHtcbiAgICAgICAgYm9yZGVyLWJvdHRvbTogMDtcbiAgICB9XG5cbiAgICAuYWRkb24tbW9kLWZvcnVtLXBvc3QtbW9yZS1pbmZvIGRpdiB7XG4gICAgICAgIGZvbnQtc2l6ZTogMXJlbTtcbiAgICB9XG5cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 3151
/*!*************************************************************!*\
  !*** ./src/addons/mod/forum/pages/discussion/discussion.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModForumDiscussionPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @components/split-view/split-view */ 29492);
/* harmony import */ var _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader */ 16082);
/* harmony import */ var _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/rating/services/rating */ 87326);
/* harmony import */ var _features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/rating/services/rating-offline */ 32440);
/* harmony import */ var _features_rating_services_rating_sync__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/rating/services/rating-sync */ 82308);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_screen__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/screen */ 93417);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _classes_forum_discussions_source__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../classes/forum-discussions-source */ 28750);
/* harmony import */ var _classes_forum_discussions_swipe_manager__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../classes/forum-discussions-swipe-manager */ 16450);
/* harmony import */ var _services_forum__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../services/forum */ 16179);
/* harmony import */ var _services_forum_helper__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../services/forum-helper */ 93956);
/* harmony import */ var _services_forum_offline__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../services/forum-offline */ 11945);
/* harmony import */ var _services_forum_sync__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../services/forum-sync */ 86275);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../constants */ 2216);
/* harmony import */ var _features_course_pages_contents_contents__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @features/course/pages/contents/contents */ 28643);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _components_post_post__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../components/post/post */ 88603);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! @features/user/services/user-preferences */ 11549);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_components_spacer_spacer__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ../../../../../core/components/spacer/spacer */ 4060);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ../../../../../core/directives/swipe-navigation */ 28988);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;















































const _c0 = a0 => ({
  $a: a0
});
const _c1 = a0 => ({
  post: a0
});
function AddonModForumDiscussionPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "core-format-text", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r1.startingPost.subject)("contextInstanceId", ctx_r1.cmId)("courseId", ctx_r1.courseId)("sanitize", !ctx_r1.startingPost.id || ctx_r1.startingPost.id < 0);
  }
}
function AddonModForumDiscussionPage_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "core-context-menu-item", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Conditional_10_Template_core_context_menu_item_action_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.doRefresh(null, $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("priority", 650)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 4, "addon.mod_forum.refreshposts"))("iconAction", ctx_r1.refreshIcon)("closeOnClick", false);
  }
}
function AddonModForumDiscussionPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "core-context-menu-item", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Conditional_11_Template_core_context_menu_item_action_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.doRefresh(null, $event, true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("priority", 550)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 4, "core.settings.synchronizenow"))("iconAction", ctx_r1.syncIcon)("closeOnClick", false);
  }
}
function AddonModForumDiscussionPage_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-alert-card", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](1, 1, "core.hasdatatosync", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](4, _c0, ctx_r1.discussionStr)));
  }
}
function AddonModForumDiscussionPage_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-alert-card", 20);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("message", ctx_r1.availabilityMessage);
  }
}
function AddonModForumDiscussionPage_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-alert-card", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.discussionlocked"));
  }
}
function AddonModForumDiscussionPage_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-alert-card", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.qandanotify"));
  }
}
function AddonModForumDiscussionPage_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 22)(1, "addon-mod-forum-post", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onPostChange", function AddonModForumDiscussionPage_Conditional_41_Template_addon_mod_forum_post_onPostChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.postListChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("post", ctx_r1.startingPost)("discussion", ctx_r1.discussion)("courseId", ctx_r1.courseId)("highlight", true)("discussionId", ctx_r1.discussionId)("component", ctx_r1.component)("componentId", ctx_r1.cmId)("formData", ctx_r1.formData)("originalData", ctx_r1.originalData)("forum", ctx_r1.forum)("accessInfo", ctx_r1.accessInfo)("trackPosts", ctx_r1.trackPosts)("ratingInfo", ctx_r1.ratingInfo)("leavingPage", ctx_r1.leavingPage);
  }
}
function AddonModForumDiscussionPage_Conditional_42_ng_container_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-spacer");
  }
}
function AddonModForumDiscussionPage_Conditional_42_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, AddonModForumDiscussionPage_Conditional_42_ng_container_1_Conditional_1_Template, 1, 0, "core-spacer");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "addon-mod-forum-post", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onPostChange", function AddonModForumDiscussionPage_Conditional_42_ng_container_1_Template_addon_mod_forum_post_onPostChange_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.postListChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const post_r7 = ctx.$implicit;
    const first_r8 = ctx.first;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](!first_r8 ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("post", post_r7)("courseId", ctx_r1.courseId)("discussionId", ctx_r1.discussionId)("component", ctx_r1.component)("componentId", ctx_r1.cmId)("formData", ctx_r1.formData)("originalData", ctx_r1.originalData)("parentSubject", ctx_r1.postSubjects[post_r7.parentid])("forum", ctx_r1.forum)("accessInfo", ctx_r1.accessInfo)("trackPosts", ctx_r1.trackPosts)("ratingInfo", ctx_r1.ratingInfo)("leavingPage", ctx_r1.leavingPage);
  }
}
function AddonModForumDiscussionPage_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, AddonModForumDiscussionPage_Conditional_42_ng_container_1_Template, 3, 14, "ng-container", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r1.posts);
  }
}
function AddonModForumDiscussionPage_Conditional_43_ng_container_0_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainer"](0);
  }
}
function AddonModForumDiscussionPage_Conditional_43_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, AddonModForumDiscussionPage_Conditional_43_ng_container_0_ng_container_1_Template, 1, 0, "ng-container", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const post_r9 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    const nestedPosts_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵreference"](45);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngTemplateOutlet", nestedPosts_r10)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](2, _c1, post_r9));
  }
}
function AddonModForumDiscussionPage_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, AddonModForumDiscussionPage_Conditional_43_ng_container_0_Template, 2, 4, "ng-container", 26);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r1.posts);
  }
}
function AddonModForumDiscussionPage_ng_template_44_Conditional_2_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainer"](0);
  }
}
function AddonModForumDiscussionPage_ng_template_44_Conditional_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, AddonModForumDiscussionPage_ng_template_44_Conditional_2_ng_container_1_ng_container_1_Template, 1, 0, "ng-container", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const child_r12 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
    const nestedPosts_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵreference"](45);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngTemplateOutlet", nestedPosts_r10)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](2, _c1, child_r12));
  }
}
function AddonModForumDiscussionPage_ng_template_44_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, AddonModForumDiscussionPage_ng_template_44_Conditional_2_ng_container_1_Template, 2, 4, "ng-container", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const post_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().post;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", post_r13.children);
  }
}
function AddonModForumDiscussionPage_ng_template_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-card")(1, "addon-mod-forum-post", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onPostChange", function AddonModForumDiscussionPage_ng_template_44_Template_addon_mod_forum_post_onPostChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r11);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.postListChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](2, AddonModForumDiscussionPage_ng_template_44_Conditional_2_Template, 2, 1, "div", 29);
  }
  if (rf & 2) {
    const post_r13 = ctx.post;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("post", post_r13)("courseId", ctx_r1.courseId)("discussionId", ctx_r1.discussionId)("component", ctx_r1.component)("componentId", ctx_r1.cmId)("formData", ctx_r1.formData)("originalData", ctx_r1.originalData)("parentSubject", ctx_r1.postSubjects[post_r13.parentid])("forum", ctx_r1.forum)("accessInfo", ctx_r1.accessInfo)("trackPosts", ctx_r1.trackPosts)("ratingInfo", ctx_r1.ratingInfo)("leavingPage", ctx_r1.leavingPage);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](post_r13.children && post_r13.children.length && post_r13.children[0].subject ? 2 : -1);
  }
}
/**
 * Page that displays a forum discussion.
 */
class AddonModForumDiscussionPage {
  constructor() {
    this.content = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonContent);
    this.splitView = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_6__.CoreSplitViewComponent, {
      optional: true
    });
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_3__.ElementRef).nativeElement;
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_4__.ActivatedRoute);
    this.courseContentsPage = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_features_course_pages_contents_contents__WEBPACK_IMPORTED_MODULE_28__["default"], {
      optional: true
    });
    this.forum = {};
    this.accessInfo = {};
    this.posts = [];
    this.discussionLoaded = false;
    this.isOnline = _services_network__WEBPACK_IMPORTED_MODULE_12__.CoreNetwork.onlineSignal;
    this.sort = 'nested';
    this.formData = {
      replyingTo: 0,
      isEditing: false,
      subject: '',
      message: null,
      files: [],
      isprivatereply: false
    };
    this.originalData = {
      subject: null,
      message: null,
      files: [],
      isprivatereply: false
    };
    this.refreshIcon = "spinner" /* CoreRefreshIcon.LOADING */;
    this.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
    this.discussionStr = '';
    this.component = _constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_FORUM_COMPONENT_LEGACY;
    this.canPin = false;
    this.availabilityMessage = null;
    this.showQAMessage = false;
    this.leavingPage = false;
    this.hasOfflineRatings = false;
  }
  get isMobile() {
    return _services_screen__WEBPACK_IMPORTED_MODULE_14__.CoreScreen.isMobile;
  }
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const routeData = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteData(_this.route);
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteNumberParam('courseId');
        _this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteNumberParam('cmId');
        _this.forumId = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteNumberParam('forumId');
        _this.discussion = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteParam('discussion');
        _this.discussionId = _this.discussion ? _this.discussion.discussion : _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRequiredRouteNumberParam('discussionId');
        _this.trackPosts = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteBooleanParam('trackPosts') || false;
        _this.postId = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteNumberParam('postId');
        _this.parent = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteNumberParam('parent');
        if (_this.courseId && _this.cmId && (routeData.swipeEnabled ?? true)) {
          _this.discussions = new AddonModForumDiscussionDiscussionsSwipeManager(_classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_5__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_classes_forum_discussions_source__WEBPACK_IMPORTED_MODULE_20__.AddonModForumDiscussionsSource, [_this.courseId, _this.cmId, routeData.discussionsPathPrefix ?? '']));
          yield _this.discussions.start();
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_33__.CoreAlerts.showError(error);
        _this.goBack();
        return;
      }
      const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSite();
      _this.externalUrl = currentSite && currentSite.shouldDisplayInformativeLinks() ? currentSite.createSiteUrl('/mod/forum/discuss.php', {
        d: _this.discussionId.toString()
      }) : undefined;
      _this.discussionStr = _singletons__WEBPACK_IMPORTED_MODULE_17__.Translate.instant('addon.mod_forum.discussion');
    })();
  }
  /**
   * View loaded.
   */
  ngAfterViewInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.sort = _this2.parent ? 'nested' // Force nested order.
      : yield _this2.getUserSort();
      yield _this2.fetchPosts(true, false, true);
      const scrollTo = _this2.postId || _this2.parent;
      if (scrollTo) {
        // Scroll to the post.
        _static_dom__WEBPACK_IMPORTED_MODULE_18__.CoreDom.scrollToElement(_this2.element, `#addon-mod_forum-post-${scrollTo}`);
      }
    })();
  }
  /**
   * User entered the page that contains the component.
   */
  ionViewDidEnter() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this3.syncObserver) {
        // Already setup.
        return;
      }
      // The discussion object was not passed as parameter.
      if (!_this3.discussion) {
        yield _this3.loadDiscussion(_this3.discussionId, _this3.forumId, _this3.cmId);
      }
      const discussion = _this3.discussion;
      // Refresh data if this discussion is synchronized automatically.
      _this3.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_FORUM_AUTO_SYNCED, data => {
        if (data.forumId == _this3.forumId && _this3.discussionId == data.discussionId && data.userId == _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteUserId()) {
          // Refresh the data.
          _this3.discussionLoaded = false;
          _this3.refreshPosts();
        }
      }, _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteId());
      // Refresh data if this forum discussion is synchronized from discussions list.
      _this3.syncManualObserver = _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_FORUM_MANUAL_SYNCED, data => {
        if (data.source !== 'discussion' && data.forumId == _this3.forumId && data.userId == _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteUserId()) {
          // Refresh the data.
          _this3.discussionLoaded = false;
          _this3.refreshPosts();
        }
      }, _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteId());
      // Invalidate discussion list if it was not read.
      if (_this3.forumId && discussion && discussion.numunread > 0) {
        _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.invalidateDiscussionsList(_this3.forumId);
      }
      // Listen for offline ratings saved and synced.
      _this3.ratingOfflineObserver = _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.on(_features_rating_services_rating__WEBPACK_IMPORTED_MODULE_8__.CoreRatingProvider.RATING_SAVED_EVENT, data => {
        if (data.component === 'mod_forum' && data.ratingArea === 'post' && data.contextLevel == "module" /* ContextLevel.MODULE */ && data.instanceId == _this3.cmId && data.itemSetId == _this3.discussionId) {
          _this3.hasOfflineRatings = true;
        }
      });
      _this3.ratingSyncObserver = _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.on(_features_rating_services_rating_sync__WEBPACK_IMPORTED_MODULE_10__.CoreRatingSyncProvider.SYNCED_EVENT, /*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (data) {
          if (data.component === 'mod_forum' && data.ratingArea === 'post' && data.contextLevel == "module" /* ContextLevel.MODULE */ && data.instanceId == _this3.cmId && data.itemSetId == _this3.discussionId) {
            _this3.hasOfflineRatings = false;
          }
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
      _this3.changeDiscObserver = _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_FORUM_CHANGE_DISCUSSION_EVENT, data => {
        if (discussion && _this3.forumId && (_this3.forumId === data.forumId || data.cmId === _this3.cmId)) {
          _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.invalidateDiscussionsList(_this3.forumId).finally(() => {
            if (data.locked !== undefined) {
              discussion.locked = data.locked;
            }
            if (data.pinned !== undefined) {
              discussion.pinned = data.pinned;
            }
            if (data.starred !== undefined) {
              discussion.starred = data.starred;
            }
            if (data.deleted !== undefined && data.deleted) {
              if (!data.post?.parentid) {
                _this3.goBack();
              } else {
                _this3.discussionLoaded = false;
                _this3.refreshPosts();
              }
            }
          });
        }
      });
    })();
  }
  /**
   * Check if we can leave the page or not.
   *
   * @returns Resolved if we can leave it, rejected if not.
   */
  canLeave() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_services_forum_helper__WEBPACK_IMPORTED_MODULE_23__.AddonModForumHelper.hasPostDataChanged(_this4.formData, _this4.originalData)) {
        // Show confirmation if some data has been modified.
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_33__.CoreAlerts.confirmLeaveWithChanges();
      }
      // Delete the local files from the tmp folder.
      _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.clearTmpFiles(_this4.formData.files);
      _this4.leavingPage = true;
      return true;
    })();
  }
  /**
   * Helper function to go back.
   */
  goBack() {
    if (this.leavingPage) {
      return;
    }
    if (this.splitView?.outletActivated) {
      _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.navigate((this.courseContentsPage ? '../' : '') + '../');
    } else {
      _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.back();
    }
  }
  /**
   * Runs when the page is about to leave and no longer be the active page.
   */
  ionViewWillLeave() {
    this.syncObserver?.off();
    this.syncManualObserver?.off();
    this.ratingOfflineObserver?.off();
    this.ratingSyncObserver?.off();
    this.changeDiscObserver?.off();
    delete this.syncObserver;
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.discussions?.destroy();
  }
  /**
   * Get sort type configured by the current user.
   *
   * @returns Promise resolved with the sort type.
   */
  getUserSort() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const value = yield _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getRequiredCurrentSite().getLocalSiteConfig('AddonModForumDiscussionSort');
        return value;
      } catch {
        try {
          const value = yield _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_36__.CoreUserPreferences.getPreference('forum_displaymode');
          switch (Number(value)) {
            case 1:
              return 'flat-oldest';
            case -1:
              return 'flat-newest';
            case 3:
              return 'nested';
            case 2: // Threaded not implemented.
            default:
            // Not set, use default sort.
            // @TODO add fallback to $CFG->forum_displaymode.
          }
        } catch {
          // Ignore errors.
        }
      }
      return 'flat-oldest';
    })();
  }
  /**
   * Convenience function to get the forum.
   *
   * @returns Promise resolved with the forum.
   */
  fetchForum() {
    if (this.courseId && this.cmId) {
      return _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.getForum(this.courseId, this.cmId);
    }
    if (this.courseId && this.forumId) {
      return _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.getForumById(this.courseId, this.forumId);
    }
    throw new Error('Cannot get the forum');
  }
  /**
   * Convenience function to get the posts.
   *
   * @param sync Whether to try to synchronize the discussion.
   * @param showErrors Whether to show errors in a modal.
   * @param forceMarkAsRead Whether to mark all posts as read.
   * @returns Promise resolved when done.
   */
  fetchPosts(sync, showErrors, forceMarkAsRead) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let onlinePosts = [];
      const offlineReplies = [];
      let hasUnreadPosts = false;
      try {
        if (sync) {
          // Try to synchronize the forum.
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_31__.CorePromiseUtils.ignoreErrors(_this5.syncDiscussion(!!showErrors));
        }
        const response = yield _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.getDiscussionPosts(_this5.discussionId, {
          cmId: _this5.cmId
        });
        const replies = yield _services_forum_offline__WEBPACK_IMPORTED_MODULE_24__.AddonModForumOffline.getDiscussionReplies(_this5.discussionId);
        _this5.ratingInfo = response.ratinginfo;
        onlinePosts = response.posts;
        _this5.courseId = response.courseid || _this5.courseId;
        _this5.forumId = response.forumid || _this5.forumId;
        // Check if there are responses stored in offline.
        _this5.postHasOffline = !!replies.length;
        const convertPromises = [];
        // Index posts to allow quick access. Also check unread field.
        const onlinePostsMap = {};
        onlinePosts.forEach(post => {
          onlinePostsMap[post.id] = post;
          hasUnreadPosts = hasUnreadPosts || !!post.unread;
        });
        replies.forEach(offlineReply => {
          // If we don't have forumId and courseId, get it from the post.
          if (!_this5.forumId) {
            _this5.forumId = offlineReply.forumid;
          }
          if (!_this5.courseId) {
            _this5.courseId = offlineReply.courseid;
          }
          convertPromises.push(_services_forum_helper__WEBPACK_IMPORTED_MODULE_23__.AddonModForumHelper.instance.convertOfflineReplyToOnline(offlineReply).then(/*#__PURE__*/function () {
            var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (reply) {
              offlineReplies.push(reply);
              // Disable reply of the parent. Reply in offline to the same post is not allowed, edit instead.
              reply.parentid && (onlinePostsMap[reply.parentid].capabilities.reply = false);
              return;
            });
            return function (_x2) {
              return _ref2.apply(this, arguments);
            };
          }()));
        });
        yield Promise.all(convertPromises);
        // Convert back to array.
        onlinePosts = _static_object__WEBPACK_IMPORTED_MODULE_32__.CoreObject.toArray(onlinePostsMap);
        let posts = offlineReplies.concat(onlinePosts);
        _this5.startingPost = _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.extractStartingPost(posts);
        // If sort type is nested, normal sorting is disabled and nested posts will be displayed.
        if (_this5.sort === 'nested') {
          // Sort first by creation date to make format tree work.
          _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.sortDiscussionPosts(posts, 'ASC');
          const rootId = _this5.startingPost ? _this5.startingPost.id : _this5.discussion ? _this5.discussion.id : 0;
          posts = _static_utils__WEBPACK_IMPORTED_MODULE_16__.CoreUtils.formatTree(posts, 'parentid', 'id', rootId);
        } else {
          // Set default reply subject.
          const direction = _this5.sort === 'flat-newest' ? 'DESC' : 'ASC';
          _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.sortDiscussionPosts(posts, direction);
        }
        try {
          // Now try to get the forum.
          const forum = yield _this5.fetchForum();
          // "forum.istracked" is more reliable than "trackPosts".
          if (forum.istracked !== undefined) {
            _this5.trackPosts = forum.istracked;
          }
          _this5.forumId = forum.id;
          _this5.cmId = forum.cmid;
          _this5.courseId = forum.course;
          _this5.forum = forum;
          _this5.availabilityMessage = _services_forum_helper__WEBPACK_IMPORTED_MODULE_23__.AddonModForumHelper.getAvailabilityMessage(forum);
          const promises = [];
          promises.push(_services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.instance.getAccessInformation(_this5.forumId, {
            cmId: _this5.cmId
          }).then(/*#__PURE__*/function () {
            var _ref3 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (accessInfo) {
              _this5.accessInfo = accessInfo;
              // Disallow replying if cut-off date is reached and the user has not the capability to override it.
              // Just in case the posts were fetched from WS when the cut-off date was not reached but it is now.
              if (_services_forum_helper__WEBPACK_IMPORTED_MODULE_23__.AddonModForumHelper.isCutoffDateReached(forum) && !accessInfo.cancanoverridecutoff) {
                posts.forEach(post => {
                  post.capabilities.reply = false;
                });
              }
              // Show Q&A message if user hasn't posted.
              const currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteUserId();
              _this5.showQAMessage = forum.type === "qanda" /* AddonModForumType.QANDA */ && !accessInfo.canviewqandawithoutposting && !posts.some(post => post.author.id === currentUserId);
              return;
            });
            return function (_x3) {
              return _ref3.apply(this, arguments);
            };
          }()));
          // The discussion object was not passed as parameter and there is no starting post.
          if (!_this5.discussion) {
            promises.push(_this5.loadDiscussion(_this5.discussionId, _this5.forumId, _this5.cmId));
          }
          yield Promise.all(promises);
        } catch {
          // Ignore errors.
        }
        if (!_this5.discussion && !_this5.startingPost) {
          // The discussion object was not passed as parameter and there is no starting post. Should not happen.
          throw new Error('Invalid forum discussion.');
        }
        if (_this5.startingPost && _this5.startingPost.author && _this5.forum.type === "single" /* AddonModForumType.SINGLE */) {
          // Hide author and groups for first post and type single.
          delete _this5.startingPost.author.fullname;
          delete _this5.startingPost.author.groups;
        }
        _this5.posts = posts;
        _this5.postSubjects = _this5.getAllPosts().reduce((postSubjects, post) => {
          postSubjects[post.id] = post.subject;
          return postSubjects;
        }, _this5.startingPost ? {
          [_this5.startingPost.id]: _this5.startingPost.subject
        } : {});
        if (_services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.isSetPinStateAvailableForSite() && _this5.forumId) {
          // Use the canAddDiscussion WS to check if the user can pin discussions.
          try {
            const response = yield _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.canAddDiscussionToAll(_this5.forumId, {
              cmId: _this5.cmId
            });
            _this5.canPin = !!response.canpindiscussions;
          } catch {
            _this5.canPin = false;
          }
        } else {
          _this5.canPin = false;
        }
        _this5.hasOfflineRatings = yield _features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_9__.CoreRatingOffline.hasRatings('mod_forum', 'post', "module" /* ContextLevel.MODULE */, _this5.cmId, _this5.discussionId);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_33__.CoreAlerts.showError(error);
      } finally {
        _this5.discussionLoaded = true;
        _this5.refreshIcon = "fas-rotate-right" /* CoreRefreshIcon.REFRESH */;
        _this5.syncIcon = "fas-rotate" /* CoreSyncIcon.SYNC */;
        if (forceMarkAsRead || hasUnreadPosts && _this5.trackPosts) {
          // Add log in Moodle and mark unread posts as readed.
          _this5.logDiscussionView(forceMarkAsRead);
        }
      }
    })();
  }
  /**
   * Convenience function to load discussion.
   *
   * @param discussionId Discussion ID.
   * @param forumId Forum ID.
   * @param cmId Forum cmid.
   * @returns Promise resolved when done.
   */
  loadDiscussion(discussionId, forumId, cmId) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Fetch the discussion if not passed as parameter.
      if (_this6.discussion || !forumId || !cmId) {
        return;
      }
      _this6.discussion = yield _services_forum_helper__WEBPACK_IMPORTED_MODULE_23__.AddonModForumHelper.getDiscussionById(forumId, cmId, discussionId);
      _this6.discussionId = _this6.discussion.discussion;
    })();
  }
  /**
   * Tries to synchronize the posts discussion.
   *
   * @param showErrors Whether to show errors in a modal.
   * @returns Promise resolved when done.
   */
  syncDiscussion(showErrors) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_forum_sync__WEBPACK_IMPORTED_MODULE_25__.AddonModForumSync.instance.syncDiscussionReplies(_this7.discussionId).then(result => {
        if (result.warnings && result.warnings.length) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_33__.CoreAlerts.show({
            message: result.warnings[0]
          });
        }
        if (result && result.updated && _this7.forumId) {
          // Sync successful, send event.
          _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_FORUM_MANUAL_SYNCED, {
            forumId: _this7.forumId,
            userId: _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteUserId(),
            source: 'discussion'
          }, _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteId());
        }
        return;
      }));
      promises.push(_services_forum_sync__WEBPACK_IMPORTED_MODULE_25__.AddonModForumSync.instance.syncRatings(_this7.cmId, _this7.discussionId).then(result => {
        if (result.warnings && result.warnings.length) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_33__.CoreAlerts.show({
            message: result.warnings[0]
          });
        }
        return;
      }));
      try {
        yield Promise.all(promises);
      } catch (error) {
        if (showErrors) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_33__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_17__.Translate.instant('core.errorsync')
          });
        }
        throw new Error('Failed syncing discussion');
      }
    })();
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   * @param done Function to call when done.
   * @param showErrors If show errors to the user of hide them.
   * @returns Promise resolved when done.
   */
  doRefresh(_x4, _x5) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresher, done, showErrors = false) {
      if (_this8.discussionLoaded) {
        yield _this8.refreshPosts(true, showErrors).finally(() => {
          refresher?.complete();
          done && done();
        });
      }
    }).apply(this, arguments);
  }
  /**
   * Refresh posts.
   *
   * @param sync Whether to try to synchronize the discussion.
   * @param showErrors Whether to show errors in a modal.
   * @returns Promise resolved when done.
   */
  refreshPosts(sync, showErrors) {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this9.content().scrollToTop();
      _this9.refreshIcon = "spinner" /* CoreRefreshIcon.LOADING */;
      _this9.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
      const promises = [];
      _this9.courseId && promises.push(_services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.invalidateForumData(_this9.courseId));
      promises.push(_services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.invalidateDiscussionPosts(_this9.discussionId, _this9.forumId));
      _this9.forumId && promises.push(_services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.invalidateAccessInformation(_this9.forumId));
      _this9.forumId && promises.push(_services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.invalidateCanAddDiscussion(_this9.forumId));
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_31__.CorePromiseUtils.allPromisesIgnoringErrors(promises);
      yield _this9.fetchPosts(sync, showErrors);
    })();
  }
  /**
   * Function to change posts sorting
   *
   * @param type Sort type.
   * @returns Promised resolved when done.
   */
  changeSort(type) {
    this.discussionLoaded = false;
    this.sort = type;
    _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getRequiredCurrentSite().setLocalSiteConfig('AddonModForumDiscussionSort', this.sort);
    this.content().scrollToTop();
    return this.fetchPosts();
  }
  /**
   * Lock or unlock the discussion.
   *
   * @param locked True to lock the discussion, false to unlock.
   */
  setLockState(locked) {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this0.discussion || !_this0.forumId || !_this0.cmId) {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_30__.CoreLoadings.show('core.sending', true);
      try {
        const response = yield _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.setLockState(_this0.forumId, _this0.discussionId, locked);
        _this0.discussion.locked = response.locked;
        const data = {
          forumId: _this0.forumId,
          discussionId: _this0.discussionId,
          cmId: _this0.cmId,
          locked: _this0.discussion.locked
        };
        _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_FORUM_CHANGE_DISCUSSION_EVENT, data, _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteId());
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_29__.CoreToasts.show({
          message: 'addon.mod_forum.lockupdated',
          translateMessage: true
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_33__.CoreAlerts.showError(error);
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Pin or unpin the discussion.
   *
   * @param pinned True to pin the discussion, false to unpin it.
   */
  setPinState(pinned) {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this1.discussion || !_this1.forumId || !_this1.cmId) {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_30__.CoreLoadings.show('core.sending', true);
      try {
        yield _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.setPinState(_this1.discussionId, pinned);
        _this1.discussion.pinned = pinned;
        const data = {
          forumId: _this1.forumId,
          discussionId: _this1.discussionId,
          cmId: _this1.cmId,
          pinned: _this1.discussion.pinned
        };
        _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_FORUM_CHANGE_DISCUSSION_EVENT, data, _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteId());
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_29__.CoreToasts.show({
          message: 'addon.mod_forum.pinupdated',
          translateMessage: true
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_33__.CoreAlerts.showError(error);
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Star or unstar the discussion.
   *
   * @param starred True to star the discussion, false to unstar it.
   */
  toggleFavouriteState(starred) {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this10.discussion || !_this10.forumId || !_this10.cmId) {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_30__.CoreLoadings.show('core.sending', true);
      try {
        yield _services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.toggleFavouriteState(_this10.discussionId, starred);
        _this10.discussion.starred = starred;
        const data = {
          forumId: _this10.forumId,
          discussionId: _this10.discussionId,
          cmId: _this10.cmId,
          starred: _this10.discussion.starred
        };
        _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_FORUM_CHANGE_DISCUSSION_EVENT, data, _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteId());
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_29__.CoreToasts.show({
          message: 'addon.mod_forum.favouriteupdated',
          translateMessage: true
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_33__.CoreAlerts.showError(error);
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * New post added.
   */
  postListChanged() {
    if (!this.forumId || !this.cmId) {
      return;
    }
    // Trigger an event to notify a new reply.
    const data = {
      forumId: this.forumId,
      discussionId: this.discussionId,
      cmId: this.cmId
    };
    _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_FORUM_REPLY_DISCUSSION_EVENT, data, _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteId());
    this.discussionLoaded = false;
    this.refreshPosts().finally(() => {
      this.discussionLoaded = true;
    });
  }
  /**
   * Get all the posts contained in the discussion.
   *
   * @returns Array containing all the posts of the discussion.
   */
  getAllPosts() {
    const allPosts = this.posts.map(post => this.flattenPostHierarchy(post));
    return allPosts.flat();
  }
  /**
   * Flatten a post's hierarchy into an array.
   *
   * @param parent Parent post.
   * @returns Array containing all the posts within the hierarchy (including the parent).
   */
  flattenPostHierarchy(parent) {
    const posts = [parent];
    const children = parent.children || [];
    for (const child of children) {
      posts.push(...this.flattenPostHierarchy(child));
    }
    return posts;
  }
  /**
   * Log discussion as viewed. This will also mark the posts as read.
   *
   * @param logAnalytics Whether to log analytics too or not.
   */
  logDiscussionView() {
    var _this11 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (logAnalytics = false) {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_31__.CorePromiseUtils.ignoreErrors(_services_forum__WEBPACK_IMPORTED_MODULE_22__.AddonModForum.logDiscussionView(_this11.discussionId, _this11.forumId || -1));
      if (logAnalytics) {
        _services_analytics__WEBPACK_IMPORTED_MODULE_26__.CoreAnalytics.logEvent({
          type: _services_analytics__WEBPACK_IMPORTED_MODULE_26__.CoreAnalyticsEventType.VIEW_ITEM,
          ws: 'mod_forum_view_forum_discussion',
          name: _this11.startingPost?.subject ?? _this11.forum.name ?? '',
          data: {
            id: _this11.discussionId,
            forumid: _this11.forumId,
            category: 'forum'
          },
          url: `/mod/forum/discuss.php?d=${_this11.discussionId}` + (_this11.postId ? `#p${_this11.postId}` : '')
        });
      }
      if (!_this11.courseId || !_this11.cmId || !_this11.trackPosts) {
        return;
      }
      // Trigger mark read posts.
      _static_events__WEBPACK_IMPORTED_MODULE_19__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_MOD_FORUM_MARK_READ_EVENT, {
        courseId: _this11.courseId,
        moduleId: _this11.cmId
      }, _services_sites__WEBPACK_IMPORTED_MODULE_15__.CoreSites.getCurrentSiteId());
    }).apply(this, arguments);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModForumDiscussionPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModForumDiscussionPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: AddonModForumDiscussionPage,
    selectors: [["page-addon-mod-forum-discussion"]],
    viewQuery: function AddonModForumDiscussionPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.content, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonContent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
      }
    },
    decls: 46,
    vars: 74,
    consts: [["nestedPosts", ""], ["slot", "start"], [3, "text"], ["slot", "end"], [3, "priority", "content", "iconAction", "closeOnClick"], ["iconAction", "fas-arrow-down", 3, "action", "hidden", "priority", "content"], ["iconAction", "fas-arrow-up", 3, "action", "hidden", "priority", "content"], ["iconAction", "fas-right-left", 3, "action", "hidden", "priority", "content"], ["iconAction", "fas-lock", 3, "action", "hidden", "priority", "content"], ["iconAction", "fas-unlock", 3, "action", "hidden", "priority", "content"], ["iconAction", "fas-map-pin", 3, "action", "hidden", "priority", "content"], ["iconAction", "fas-map-pin", 3, "action", "hidden", "priority", "content", "iconSlash"], ["iconAction", "fas-star", 3, "action", "hidden", "priority", "content"], ["iconAction", "fas-star", 3, "action", "hidden", "priority", "content", "iconSlash"], ["iconAction", "fas-up-right-from-square", 3, "hidden", "priority", "content", "href", "showBrowserWarning"], [1, "limited-width", 3, "core-swipe-navigation"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], ["type", "warning", 3, "message"], ["type", "info", 3, "message"], ["type", "info", "icon", "fas-lock", 3, "message"], [1, "ion-margin-bottom"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId", "sanitize"], [3, "action", "priority", "content", "iconAction", "closeOnClick"], [3, "onPostChange", "post", "discussion", "courseId", "highlight", "discussionId", "component", "componentId", "formData", "originalData", "forum", "accessInfo", "trackPosts", "ratingInfo", "leavingPage"], [4, "ngFor", "ngForOf"], [3, "onPostChange", "post", "courseId", "discussionId", "component", "componentId", "formData", "originalData", "parentSubject", "forum", "accessInfo", "trackPosts", "ratingInfo", "leavingPage"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "ion-padding-start"]],
    template: function AddonModForumDiscussionPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](6, AddonModForumDiscussionPage_Conditional_6_Template, 2, 4, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](7, "ion-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "core-navbar-buttons", 3)(9, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](10, AddonModForumDiscussionPage_Conditional_10_Template, 2, 6, "core-context-menu-item", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](11, AddonModForumDiscussionPage_Conditional_11_Template, 2, 6, "core-context-menu-item", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "core-context-menu-item", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Template_core_context_menu_item_action_12_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.changeSort("flat-oldest"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "core-context-menu-item", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](15, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Template_core_context_menu_item_action_14_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.changeSort("flat-newest"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "core-context-menu-item", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](17, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Template_core_context_menu_item_action_16_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.changeSort("nested"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](18, "core-context-menu-item", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](19, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Template_core_context_menu_item_action_18_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.setLockState(true));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](20, "core-context-menu-item", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](21, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Template_core_context_menu_item_action_20_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.setLockState(false));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](22, "core-context-menu-item", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](23, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Template_core_context_menu_item_action_22_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.setPinState(true));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](24, "core-context-menu-item", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](25, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Template_core_context_menu_item_action_24_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.setPinState(false));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](26, "core-context-menu-item", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](27, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Template_core_context_menu_item_action_26_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.toggleFavouriteState(true));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](28, "core-context-menu-item", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](29, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModForumDiscussionPage_Template_core_context_menu_item_action_28_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.toggleFavouriteState(false));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](30, "core-context-menu-item", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](31, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](32, "ion-content", 15)(33, "ion-refresher", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ionRefresh", function AddonModForumDiscussionPage_Template_ion_refresher_ionRefresh_33_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.doRefresh($event.target));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](34, "ion-refresher-content", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](35, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](36, "core-loading", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](37, AddonModForumDiscussionPage_Conditional_37_Template, 2, 6, "core-alert-card", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](38, AddonModForumDiscussionPage_Conditional_38_Template, 1, 1, "core-alert-card", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](39, AddonModForumDiscussionPage_Conditional_39_Template, 2, 3, "core-alert-card", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](40, AddonModForumDiscussionPage_Conditional_40_Template, 2, 3, "core-alert-card", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](41, AddonModForumDiscussionPage_Conditional_41_Template, 2, 14, "div", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](42, AddonModForumDiscussionPage_Conditional_42_Template, 2, 1, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](43, AddonModForumDiscussionPage_Conditional_43_Template, 1, 1, "ng-container");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](44, AddonModForumDiscussionPage_ng_template_44_Template, 3, 14, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](4, 50, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.startingPost ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.discussionLoaded && !ctx.postHasOffline && ctx.isOnline() ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.discussionLoaded && ctx.isMobile && ctx.postHasOffline && ctx.isOnline() ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", ctx.sort === "flat-oldest")("priority", 500)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](13, 52, "addon.mod_forum.modeflatoldestfirst"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", ctx.sort === "flat-newest")("priority", 450)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](15, 54, "addon.mod_forum.modeflatnewestfirst"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", ctx.sort === "nested")("priority", 400)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](17, 56, "addon.mod_forum.modenested"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", !ctx.discussion || !ctx.discussion.canlock || ctx.discussion.locked)("priority", 300)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](19, 58, "addon.mod_forum.lockdiscussion"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", !ctx.discussion || !ctx.discussion.canlock || !ctx.discussion.locked)("priority", 300)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](21, 60, "addon.mod_forum.unlockdiscussion"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", !ctx.discussion || !ctx.canPin || ctx.discussion.pinned)("priority", 250)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](23, 62, "addon.mod_forum.pindiscussion"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", !ctx.discussion || !ctx.canPin || !ctx.discussion.pinned)("priority", 250)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](25, 64, "addon.mod_forum.unpindiscussion"))("iconSlash", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", !ctx.discussion || !ctx.discussion.canfavourite || ctx.discussion.starred)("priority", 200)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](27, 66, "addon.mod_forum.addtofavourites"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", !ctx.discussion || !ctx.discussion.canfavourite || !ctx.discussion.starred)("priority", 200)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](29, 68, "addon.mod_forum.removefromfavourites"))("iconSlash", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", !ctx.externalUrl)("priority", 100)("content", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](31, 70, "core.openinbrowser"))("href", ctx.externalUrl)("showBrowserWarning", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("core-swipe-navigation", ctx.discussions);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", !ctx.discussionLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](35, 72, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hideUntil", ctx.discussionLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.postHasOffline || ctx.hasOfflineRatings ? 37 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.availabilityMessage ? 38 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.discussion && ctx.discussion.locked ? 39 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.showQAMessage ? 40 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.startingPost ? 41 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.sort !== "nested" && ctx.posts.length ? 42 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.sort === "nested" && ctx.posts.length ? 43 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_35__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_37__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_37__.NgTemplateOutlet, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonBackButton, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_38__.CoreAlertCardComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_39__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_40__.CoreContextMenuItemComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_41__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_42__.CoreNavBarButtonsComponent, _core_components_spacer_spacer__WEBPACK_IMPORTED_MODULE_43__.CoreSpacerComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_44__.CoreFormatTextDirective, _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_45__.CoreSwipeNavigationDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_46__.CoreContentDirective, _components_post_post__WEBPACK_IMPORTED_MODULE_34__.AddonModForumPostComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_47__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .addon-forum-reply-button[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  margin: 0px;\n}\n[_nghost-%COMP%]   ion-card[_ngcontent-%COMP%]   addon-mod-forum-post[_ngcontent-%COMP%] {\n  --addon-forum-border-color: 0px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2ZvcnVtL3BhZ2VzL2Rpc2N1c3Npb24vZGlzY3Vzc2lvbi5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUVJO0VBQ0ksV0FBQTtBQURSO0FBSUk7RUFDSSwrQkFBQTtBQUZSIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuXG4gICAgLmFkZG9uLWZvcnVtLXJlcGx5LWJ1dHRvbiBpb24tbGFiZWwge1xuICAgICAgICBtYXJnaW46IDBweDtcbiAgICB9XG5cbiAgICBpb24tY2FyZCBhZGRvbi1tb2QtZm9ydW0tcG9zdCB7XG4gICAgICAgIC0tYWRkb24tZm9ydW0tYm9yZGVyLWNvbG9yOiAwcHg7XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
/**
 * Helper to manage swiping within a collection of discussions.
 */
_staticBlock();
class AddonModForumDiscussionDiscussionsSwipeManager extends _classes_forum_discussions_swipe_manager__WEBPACK_IMPORTED_MODULE_21__.AddonModForumDiscussionsSwipeManager {
  /**
   * @inheritdoc
   */
  getSelectedItemPathFromRoute(route) {
    const params = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteParams(route);
    return this.getSource().discussionsPathPrefix + params.discussionId;
  }
}

/***/ },

/***/ 95990
/*!*******************************************************************!*\
  !*** ./src/core/classes/items-management/routed-items-manager.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreRoutedItemsManager: () => (/* binding */ CoreRoutedItemsManager)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _items_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./items-manager */ 42022);
/* harmony import */ var _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./routed-items-manager-sources-tracker */ 83696);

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
class CoreRoutedItemsManager extends _items_manager__WEBPACK_IMPORTED_MODULE_2__.CoreItemsManager {
  /**
   * @inheritdoc
   */
  setSource(newSource) {
    if (this.source) {
      _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.removeReference(this.source.instance, this);
    }
    if (newSource) {
      _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.addReference(newSource, this);
    }
    super.setSource(newSource);
  }
  /**
   * Get the path of the selected item.
   *
   * @param route Page route, if any.
   * @returns Path of the selected item.
   */
  getSelectedItemPath(route) {
    if (!route) {
      return null;
    }
    return this.getSelectedItemPathFromRoute(route);
  }
  /**
   * Update the selected item given the current route.
   *
   * @param route Current route.
   */
  updateSelectedItem(route = null) {
    route = route ?? this.getCurrentPageRoute() ?? null;
    const selectedItemPath = this.getSelectedItemPath(route);
    const selectedItem = selectedItemPath ? this.itemsMap?.[selectedItemPath] ?? null : null;
    this.setSelectedItem(selectedItem);
  }
  /**
   * Navigate to an item in the collection.
   *
   * @param item Item.
   * @param options Navigation options.
   */
  navigateToItem(_x) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (item, options = {}) {
      // Get current route in the page.
      const route = _this.getCurrentPageRoute();
      if (route === null) {
        return;
      }
      // If this item is already selected, do nothing.
      const itemPath = _this.getSource().getItemPath(item);
      const selectedItemPath = _this.getSelectedItemPath(route);
      if (selectedItemPath === itemPath) {
        return;
      }
      // Navigate to item.
      const params = _this.getSource().getItemQueryParams(item);
      const pathPrefix = selectedItemPath ? selectedItemPath.split('/').fill('../').join('') : '';
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.navigate(pathPrefix + itemPath, {
        params,
        ...options
      });
    }).apply(this, arguments);
  }
  /**
   * Navigate to the index page.
   *
   * @param options Navigation options.
   */
  navigateToIndex() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (options = {}) {
      // Get current route in the page.
      const route = _this2.getCurrentPageRoute();
      if (route === null) {
        return;
      }
      // If the current page is already the index, do nothing.
      const selectedItemPath = _this2.getSelectedItemPath(route);
      if (selectedItemPath === null) {
        return;
      }
      // Navigate to index.
      const indexPath = selectedItemPath ? selectedItemPath.split('/').fill('../').join('') : '';
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.navigate(indexPath, options);
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  onSourceItemsUpdated(items) {
    super.onSourceItemsUpdated(items);
    const selectedItem = this.selectedItem;
    if (selectedItem !== null && items.some(item => item === selectedItem)) {
      return;
    }
    this.updateSelectedItem();
  }
  /**
   * @inheritdoc
   */
  getItemId(item) {
    return this.getSource().getItemPath(item);
  }
}

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_forum_pages_discussion_discussion_ts-src_core_classes_items-management_routed--61e3f1.js.map