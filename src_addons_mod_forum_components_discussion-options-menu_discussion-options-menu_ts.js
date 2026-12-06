"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_forum_components_discussion-options-menu_discussion-options-menu_ts"],{

/***/ 4237
/*!********************************************************************************************!*\
  !*** ./src/addons/mod/forum/components/discussion-options-menu/discussion-options-menu.ts ***!
  \********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModForumDiscussionOptionsMenuComponent: () => (/* binding */ AddonModForumDiscussionOptionsMenuComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_forum__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/forum */ 16179);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants */ 2216);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;














function AddonModForumDiscussionOptionsMenuComponent_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModForumDiscussionOptionsMenuComponent_Conditional_2_Conditional_0_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.setLockState(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ion-icon", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "ion-label")(3, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 2, "addon.mod_forum.lockdiscussion"));
  }
}
function AddonModForumDiscussionOptionsMenuComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModForumDiscussionOptionsMenuComponent_Conditional_2_Conditional_1_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.setLockState(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ion-icon", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "ion-label")(3, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 2, "addon.mod_forum.unlockdiscussion"));
  }
}
function AddonModForumDiscussionOptionsMenuComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](0, AddonModForumDiscussionOptionsMenuComponent_Conditional_2_Conditional_0_Template, 6, 4, "ion-item", 0)(1, AddonModForumDiscussionOptionsMenuComponent_Conditional_2_Conditional_1_Template, 6, 4, "ion-item", 0);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](!ctx_r1.discussion.locked ? 0 : 1);
  }
}
function AddonModForumDiscussionOptionsMenuComponent_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModForumDiscussionOptionsMenuComponent_Conditional_3_Conditional_0_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.setPinState(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ion-icon", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "ion-label")(3, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 2, "addon.mod_forum.pindiscussion"));
  }
}
function AddonModForumDiscussionOptionsMenuComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModForumDiscussionOptionsMenuComponent_Conditional_3_Conditional_1_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.setPinState(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ion-icon", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "ion-label")(3, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 2, "addon.mod_forum.unpindiscussion"));
  }
}
function AddonModForumDiscussionOptionsMenuComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](0, AddonModForumDiscussionOptionsMenuComponent_Conditional_3_Conditional_0_Template, 6, 4, "ion-item", 0)(1, AddonModForumDiscussionOptionsMenuComponent_Conditional_3_Conditional_1_Template, 6, 4, "ion-item", 0);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](!ctx_r1.discussion.pinned ? 0 : 1);
  }
}
function AddonModForumDiscussionOptionsMenuComponent_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModForumDiscussionOptionsMenuComponent_Conditional_4_Conditional_0_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.toggleFavouriteState(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ion-icon", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "ion-label")(3, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 2, "addon.mod_forum.addtofavourites"));
  }
}
function AddonModForumDiscussionOptionsMenuComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModForumDiscussionOptionsMenuComponent_Conditional_4_Conditional_1_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.toggleFavouriteState(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ion-icon", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "ion-label")(3, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 2, "addon.mod_forum.removefromfavourites"));
  }
}
function AddonModForumDiscussionOptionsMenuComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](0, AddonModForumDiscussionOptionsMenuComponent_Conditional_4_Conditional_0_Template, 6, 4, "ion-item", 0)(1, AddonModForumDiscussionOptionsMenuComponent_Conditional_4_Conditional_1_Template, 6, 4, "ion-item", 0);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](!ctx_r1.discussion.starred ? 0 : 1);
  }
}
/**
 * This component is meant to display a popover with the discussion options.
 */
class AddonModForumDiscussionOptionsMenuComponent {
  constructor() {
    this.canPin = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_services_forum__WEBPACK_IMPORTED_MODULE_4__.AddonModForum.isSetPinStateAvailableForSite()) {
        _this.canPin = false;
        return;
      }
      // Use the canAddDiscussion WS to check if the user can pin discussions.
      try {
        const response = yield _services_forum__WEBPACK_IMPORTED_MODULE_4__.AddonModForum.canAddDiscussionToAll(_this.forumId, {
          cmId: _this.cmId
        });
        _this.canPin = !!response.canpindiscussions;
      } catch {
        _this.canPin = false;
      }
    })();
  }
  /**
   * Lock or unlock the discussion.
   *
   * @param locked True to lock the discussion, false to unlock.
   */
  setLockState(locked) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_8__.CoreLoadings.show('core.sending', true);
      try {
        const response = yield _services_forum__WEBPACK_IMPORTED_MODULE_4__.AddonModForum.setLockState(_this2.forumId, _this2.discussion.discussion, locked);
        const data = {
          forumId: _this2.forumId,
          discussionId: _this2.discussion.discussion,
          cmId: _this2.cmId,
          locked: response.locked
        };
        _static_events__WEBPACK_IMPORTED_MODULE_3__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_FORUM_CHANGE_DISCUSSION_EVENT, data, _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSiteId());
        _singletons__WEBPACK_IMPORTED_MODULE_2__.PopoverController.dismiss({
          action: 'lock',
          value: locked
        });
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_6__.CoreToasts.show({
          message: 'addon.mod_forum.lockupdated',
          translateMessage: true
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__.CoreAlerts.showError(error);
        _singletons__WEBPACK_IMPORTED_MODULE_2__.PopoverController.dismiss();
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
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_8__.CoreLoadings.show('core.sending', true);
      try {
        yield _services_forum__WEBPACK_IMPORTED_MODULE_4__.AddonModForum.setPinState(_this3.discussion.discussion, pinned);
        const data = {
          forumId: _this3.forumId,
          discussionId: _this3.discussion.discussion,
          cmId: _this3.cmId,
          pinned: pinned
        };
        _static_events__WEBPACK_IMPORTED_MODULE_3__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_FORUM_CHANGE_DISCUSSION_EVENT, data, _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSiteId());
        _singletons__WEBPACK_IMPORTED_MODULE_2__.PopoverController.dismiss({
          action: 'pin',
          value: pinned
        });
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_6__.CoreToasts.show({
          message: 'addon.mod_forum.pinupdated',
          translateMessage: true
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__.CoreAlerts.showError(error);
        _singletons__WEBPACK_IMPORTED_MODULE_2__.PopoverController.dismiss();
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
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_8__.CoreLoadings.show('core.sending', true);
      try {
        yield _services_forum__WEBPACK_IMPORTED_MODULE_4__.AddonModForum.toggleFavouriteState(_this4.discussion.discussion, starred);
        const data = {
          forumId: _this4.forumId,
          discussionId: _this4.discussion.discussion,
          cmId: _this4.cmId,
          starred: starred
        };
        _static_events__WEBPACK_IMPORTED_MODULE_3__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_FORUM_CHANGE_DISCUSSION_EVENT, data, _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSiteId());
        _singletons__WEBPACK_IMPORTED_MODULE_2__.PopoverController.dismiss({
          action: 'star',
          value: starred
        });
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_6__.CoreToasts.show({
          message: 'addon.mod_forum.favouriteupdated',
          translateMessage: true
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__.CoreAlerts.showError(error);
        _singletons__WEBPACK_IMPORTED_MODULE_2__.PopoverController.dismiss();
      } finally {
        modal.dismiss();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModForumDiscussionOptionsMenuComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModForumDiscussionOptionsMenuComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: AddonModForumDiscussionOptionsMenuComponent,
    selectors: [["addon-forum-discussion-options-menu"]],
    inputs: {
      discussion: "discussion",
      forumId: "forumId",
      cmId: "cmId"
    },
    decls: 5,
    vars: 3,
    consts: [["button", "", 1, "ion-text-wrap", 3, "detail"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["name", "fas-lock", "slot", "start", "aria-hidden", "true"], [1, "item-heading"], ["name", "fas-unlock", "slot", "start", "aria-hidden", "true"], ["name", "fas-map-pin", "slot", "start", "aria-hidden", "true"], ["name", "fas-map-pin", "slot", "start", "aria-hidden", "true", 1, "icon-slash"], ["name", "fas-star", "slot", "start", "aria-hidden", "true"], ["name", "fas-star", "slot", "start", "aria-hidden", "true", 1, "icon-slash"]],
    template: function AddonModForumDiscussionOptionsMenuComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-content")(1, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](2, AddonModForumDiscussionOptionsMenuComponent_Conditional_2_Template, 2, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](3, AddonModForumDiscussionOptionsMenuComponent_Conditional_3_Template, 2, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](4, AddonModForumDiscussionOptionsMenuComponent_Conditional_4_Template, 2, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.discussion.canlock ? 2 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.canPin ? 3 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.discussion.canfavourite ? 4 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_7__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonList, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_13__.CoreFaIconDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_14__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_forum_components_discussion-options-menu_discussion-options-menu_ts.js.map