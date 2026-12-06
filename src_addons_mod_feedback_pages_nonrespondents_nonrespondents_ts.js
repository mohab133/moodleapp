"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_feedback_pages_nonrespondents_nonrespondents_ts"],{

/***/ 12385
/*!************************************************************************!*\
  !*** ./src/addons/mod/feedback/pages/nonrespondents/nonrespondents.ts ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModFeedbackNonRespondentsPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_feedback__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/feedback */ 4593);
/* harmony import */ var _services_feedback_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/feedback-helper */ 2538);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;


















const _c0 = a0 => ({
  $a: a0
});
const _forTrack0 = ($index, $item) => $item.userid;
function AddonModFeedbackNonRespondentsPage_Conditional_21_For_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "addon.mod_feedback.started"), " ");
  }
}
function AddonModFeedbackNonRespondentsPage_Conditional_21_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "addon.mod_feedback.not_started"), " ");
  }
}
function AddonModFeedbackNonRespondentsPage_Conditional_21_For_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "core-user-avatar", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "ion-label")(3, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](6, AddonModFeedbackNonRespondentsPage_Conditional_21_For_1_Conditional_6_Template, 3, 3, "ion-badge", 11)(7, AddonModFeedbackNonRespondentsPage_Conditional_21_For_1_Conditional_7_Template, 3, 3, "ion-badge", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const user_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("user", user_r1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](user_r1.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](user_r1.started ? 6 : 7);
  }
}
function AddonModFeedbackNonRespondentsPage_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeaterCreate"](0, AddonModFeedbackNonRespondentsPage_Conditional_21_For_1_Template, 8, 3, "ion-item", 8, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeater"](ctx_r1.users);
  }
}
/**
 * Page that displays feedback non respondents.
 */
class AddonModFeedbackNonRespondentsPage {
  constructor() {
    this.page = 0;
    this.users = [];
    this.total = 0;
    this.canLoadMore = false;
    this.loaded = false;
    this.loadMoreError = false;
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_6__.CoreTime.once(() => {
      if (!this.feedback) {
        return;
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'mod_feedback_get_non_respondents',
        name: this.feedback.name,
        data: {
          feedbackid: this.feedback.id,
          category: 'feedback'
        },
        url: `/mod/feedback/show_nonrespondents.php?id=${this.cmId}&courseid=${this.courseId}`
      });
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    try {
      this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRequiredRouteNumberParam('cmId');
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      this.selectedGroup = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteNumberParam('group') || 0;
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.back();
      return;
    }
    this.fetchData();
  }
  /**
   * Fetch all the data required for the view.
   *
   * @param refresh Empty events array first.
   * @returns Promise resolved when done.
   */
  fetchData() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false) {
      _this.page = 0;
      _this.total = 0;
      _this.users = [];
      try {
        _this.feedback = yield _services_feedback__WEBPACK_IMPORTED_MODULE_4__.AddonModFeedback.getFeedback(_this.courseId, _this.cmId);
        _this.groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_1__.CoreGroups.getActivityGroupInfo(_this.cmId);
        _this.selectedGroup = _services_groups__WEBPACK_IMPORTED_MODULE_1__.CoreGroups.validateGroupId(_this.selectedGroup, _this.groupInfo);
        yield _this.loadGroupUsers(_this.selectedGroup);
        _this.logView();
      } catch (message) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(message, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.course.errorgetmodule')
        });
        if (!refresh) {
          // Some call failed on first fetch, go back.
          _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.back();
        }
      }
    }).apply(this, arguments);
  }
  /**
   * Load Group responses.
   *
   * @param groupId If defined it will change group if not, it will load more users for the same group.
   * @returns Promise resolved when done.
   */
  loadGroupUsers(groupId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.loadMoreError = false;
      if (groupId === undefined) {
        _this2.page++;
      } else {
        _this2.selectedGroup = groupId;
        _this2.page = 0;
        _this2.total = 0;
        _this2.users = [];
        _this2.loaded = false;
      }
      try {
        const response = yield _services_feedback_helper__WEBPACK_IMPORTED_MODULE_5__.AddonModFeedbackHelper.getNonRespondents(_this2.feedback.id, {
          groupId: _this2.selectedGroup,
          page: _this2.page,
          cmId: _this2.cmId
        });
        _this2.total = response.total;
        if (_this2.users.length < response.total) {
          _this2.users = _this2.users.concat(response.users);
        }
        _this2.canLoadMore = _this2.users.length < response.total;
      } catch (error) {
        _this2.loadMoreError = true;
        throw error;
      } finally {
        _this2.loaded = true;
      }
    })();
  }
  /**
   * Change selected group or load more users.
   *
   * @param groupId Group ID selected. If not defined, it will load more users.
   * @param infiniteComplete Infinite scroll complete function. Only used from core-infinite-loading.
   */
  loadAttempts(groupId, infiniteComplete) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this3.loadGroupUsers(groupId);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.course.errorgetmodule')
        });
      } finally {
        infiniteComplete && infiniteComplete();
      }
    })();
  }
  /**
   * Refresh the attempts.
   *
   * @param refresher Refresher.
   */
  refreshFeedback(refresher) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const promises = [];
        promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_1__.CoreGroups.invalidateActivityGroupInfo(_this4.cmId));
        if (_this4.feedback) {
          promises.push(_services_feedback__WEBPACK_IMPORTED_MODULE_4__.AddonModFeedback.invalidateNonRespondentsData(_this4.feedback.id));
        }
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_3__.CorePromiseUtils.ignoreErrors(Promise.all(promises));
        yield _this4.fetchData(true);
      } finally {
        refresher.complete();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModFeedbackNonRespondentsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModFeedbackNonRespondentsPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: AddonModFeedbackNonRespondentsPage,
    selectors: [["page-addon-mod-feedback-nonrespondents"]],
    decls: 23,
    vars: 24,
    consts: [["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [1, "ion-no-margin"], [3, "selectedChange", "groupInfo", "selected", "courseId"], [3, "action", "enabled", "error"], [1, "ion-text-wrap"], ["slot", "start", 3, "user"], [1, "item-heading"], ["color", "success"], ["color", "danger"]],
    template: function AddonModFeedbackNonRespondentsPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "ion-content")(10, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ionRefresh", function AddonModFeedbackNonRespondentsPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          return ctx.refreshFeedback($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](11, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "core-loading", 4)(14, "ion-list", 5)(15, "core-group-selector", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtwoWayListener"]("selectedChange", function AddonModFeedbackNonRespondentsPage_Template_core_group_selector_selectedChange_15_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtwoWayBindingSet"](ctx.selectedGroup, $event) || (ctx.selectedGroup = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("selectedChange", function AddonModFeedbackNonRespondentsPage_Template_core_group_selector_selectedChange_15_listener() {
          return ctx.loadAttempts(ctx.selectedGroup);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "ion-item-divider")(17, "ion-label")(18, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](19);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](20, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](21, AddonModFeedbackNonRespondentsPage_Conditional_21_Template, 2, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "core-infinite-loading", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("action", function AddonModFeedbackNonRespondentsPage_Template_core_infinite_loading_action_22_listener($event) {
          return ctx.loadAttempts(undefined, $event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 13, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](8, 15, "addon.mod_feedback.responses"));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](12, 17, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("groupInfo", ctx.groupInfo);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtwoWayProperty"]("selected", ctx.selectedGroup);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](20, 19, "addon.mod_feedback.non_respondents_students", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction1"](22, _c0, ctx.total)));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.total > 0 ? 21 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("enabled", ctx.canLoadMore)("error", ctx.loadMoreError);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonBackButton, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_13__.CoreGroupSelectorComponent, _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_14__.CoreInfiniteLoadingComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_15__.CoreLoadingComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_16__.CoreUserAvatarComponent, _core_directives_content__WEBPACK_IMPORTED_MODULE_17__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_feedback_pages_nonrespondents_nonrespondents_ts.js.map