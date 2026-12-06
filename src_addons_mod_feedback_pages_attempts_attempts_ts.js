"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_feedback_pages_attempts_attempts_ts"],{

/***/ 84941
/*!************************************************************!*\
  !*** ./src/addons/mod/feedback/pages/attempts/attempts.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModFeedbackAttemptsPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../core/components/split-view/split-view */ 29492);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _classes_feedback_attempts_source__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../classes/feedback-attempts-source */ 4856);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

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
const _forTrack0 = ($index, $item) => $item.id;
function AddonModFeedbackAttemptsPage_Conditional_17_For_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const attempt_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, attempt_r2.timemodified * 1000));
  }
}
function AddonModFeedbackAttemptsPage_Conditional_17_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function AddonModFeedbackAttemptsPage_Conditional_17_For_6_Template_ion_item_click_0_listener() {
      const attempt_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.attempts == null ? null : ctx_r2.attempts.select(attempt_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](1, "core-user-avatar", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "ion-label")(3, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](5, AddonModFeedbackAttemptsPage_Conditional_17_For_6_Conditional_5_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const attempt_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵattribute"]("aria-current", ctx_r2.attempts == null ? null : ctx_r2.attempts.getItemAriaCurrent(attempt_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("user", attempt_r2)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](attempt_r2.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](attempt_r2.timemodified ? 5 : -1);
  }
}
function AddonModFeedbackAttemptsPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-item-divider")(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrepeaterCreate"](5, AddonModFeedbackAttemptsPage_Conditional_17_For_6_Template, 6, 6, "ion-item", 8, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind2"](4, 1, "addon.mod_feedback.non_anonymous_entries", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpureFunction1"](4, _c0, ctx_r2.identifiableAttemptsTotal)));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrepeater"](ctx_r2.identifiableAttempts);
  }
}
function AddonModFeedbackAttemptsPage_Conditional_18_ion_item_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function AddonModFeedbackAttemptsPage_Conditional_18_ion_item_5_Template_ion_item_click_0_listener() {
      const attempt_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.attempts == null ? null : ctx_r2.attempts.select(attempt_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](1, "core-user-avatar", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "ion-label")(3, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const attempt_r5 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵattribute"]("aria-current", ctx_r2.attempts == null ? null : ctx_r2.attempts.getItemAriaCurrent(attempt_r5));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](5, 6, "addon.mod_feedback.anonymous_user"));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate2"]("", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](8, 8, "addon.mod_feedback.response_nr"), ": ", attempt_r5.number);
  }
}
function AddonModFeedbackAttemptsPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-item-divider")(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](5, AddonModFeedbackAttemptsPage_Conditional_18_ion_item_5_Template, 9, 10, "ion-item", 12);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind2"](4, 2, "addon.mod_feedback.anonymous_entries", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpureFunction1"](5, _c0, ctx_r2.anonymousAttemptsTotal)));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngForOf", ctx_r2.anonymousAttempts);
  }
}
/**
 * Page that displays feedback attempts.
 */
class AddonModFeedbackAttemptsPage {
  constructor() {
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__.CoreSplitViewComponent);
    this.fetchFailed = false;
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_3__.ActivatedRoute);
    this.promisedAttempts = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_6__.CorePromisedValue();
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_11__.CoreTime.once(() => {
      const source = this.attempts?.getSource();
      if (!source || !source.feedback) {
        return;
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_12__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_12__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'mod_feedback_get_responses_analysis',
        name: source.feedback.name,
        data: {
          feedbackid: source.feedback.id,
          category: 'feedback'
        },
        url: `/mod/feedback/show_entries.php?id=${source.cmId}`
      });
    });
  }
  get attempts() {
    return this.promisedAttempts.value;
  }
  get groupInfo() {
    return this.attempts?.getSource().groupInfo;
  }
  get selectedGroup() {
    return this.attempts?.getSource().selectedGroup;
  }
  set selectedGroup(group) {
    if (!this.attempts) {
      return;
    }
    this.attempts.getSource().selectedGroup = group;
    this.attempts.getSource().setDirty(true);
  }
  get identifiableAttempts() {
    return this.attempts?.getSource().identifiable ?? [];
  }
  get identifiableAttemptsTotal() {
    return this.attempts?.getSource().identifiableTotal ?? 0;
  }
  get anonymousAttempts() {
    return this.attempts?.getSource().anonymous ?? [];
  }
  get anonymousAttemptsTotal() {
    return this.attempts?.getSource().anonymousTotal ?? 0;
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        const cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteNumberParam('cmId');
        const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_4__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_classes_feedback_attempts_source__WEBPACK_IMPORTED_MODULE_10__.AddonModFeedbackAttemptsSource, [_this.courseId, cmId]);
        source.selectedGroup = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRouteNumberParam('group') || 0;
        _this.promisedAttempts.resolve(new AddonModFeedbackAttemptsManager(source, _this.route.component));
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.back();
        return;
      }
      const attempts = yield _this.promisedAttempts;
      try {
        _this.fetchFailed = false;
        yield attempts.getSource().loadFeedback();
        yield attempts.load();
        _this.logView();
      } catch (error) {
        _this.fetchFailed = true;
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_14__.Translate.instant('core.course.errorgetmodule')
        });
      }
      yield attempts.start(_this.splitView());
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.attempts?.destroy();
  }
  /**
   * Fetch more attempts, if any.
   *
   * @param infiniteComplete Complete callback for infinite loader.
   */
  fetchMoreAttempts(infiniteComplete) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const attempts = yield _this2.promisedAttempts;
      try {
        _this2.fetchFailed = false;
        yield attempts.load();
      } catch (error) {
        _this2.fetchFailed = true;
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_14__.Translate.instant('core.course.errorgetmodule')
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
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const attempts = yield _this3.promisedAttempts;
      try {
        _this3.fetchFailed = false;
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__.CorePromiseUtils.ignoreErrors(attempts.getSource().invalidateCache());
        yield attempts.getSource().loadFeedback();
        yield attempts.reload();
      } catch (error) {
        _this3.fetchFailed = true;
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_14__.Translate.instant('core.course.errorgetmodule')
        });
      } finally {
        refresher.complete();
      }
    })();
  }
  /**
   * Reload attempts list.
   */
  reloadAttempts() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const attempts = yield _this4.promisedAttempts;
      yield attempts.reload();
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModFeedbackAttemptsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModFeedbackAttemptsPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineComponent"]({
    type: AddonModFeedbackAttemptsPage,
    selectors: [["page-addon-mod-feedback-attempts"]],
    viewQuery: function AddonModFeedbackAttemptsPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵqueryAdvance"]();
      }
    },
    decls: 20,
    vars: 19,
    consts: [["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [1, "ion-no-margin"], [3, "selectedChange", "groupInfo", "selected", "courseId"], [3, "action", "enabled", "error"], ["button", "", 1, "ion-text-wrap", 3, "detail"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["slot", "start", 3, "user", "linkProfile"], [1, "item-heading"], ["class", "ion-text-wrap", "button", "", 3, "detail", "click", 4, "ngFor", "ngForOf"], ["slot", "start", 3, "linkProfile"]],
    template: function AddonModFeedbackAttemptsPage_Template(rf, ctx) {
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
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("ionRefresh", function AddonModFeedbackAttemptsPage_Template_ion_refresher_ionRefresh_11_listener($event) {
          return ctx.refreshFeedback($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](12, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](14, "core-loading", 4)(15, "ion-list", 5)(16, "core-group-selector", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayListener"]("selectedChange", function AddonModFeedbackAttemptsPage_Template_core_group_selector_selectedChange_16_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayBindingSet"](ctx.selectedGroup, $event) || (ctx.selectedGroup = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("selectedChange", function AddonModFeedbackAttemptsPage_Template_core_group_selector_selectedChange_16_listener() {
          return ctx.reloadAttempts();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](17, AddonModFeedbackAttemptsPage_Conditional_17_Template, 7, 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](18, AddonModFeedbackAttemptsPage_Conditional_18_Template, 6, 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](19, "core-infinite-loading", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("action", function AddonModFeedbackAttemptsPage_Template_core_infinite_loading_action_19_listener($event) {
          return ctx.fetchMoreAttempts($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](4, 13, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](8, 15, "addon.mod_feedback.responses"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", !ctx.attempts || !ctx.attempts.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](13, 17, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("hideUntil", ctx.attempts && ctx.attempts.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("groupInfo", ctx.groupInfo);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayProperty"]("selected", ctx.selectedGroup);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx.identifiableAttemptsTotal > 0 ? 17 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx.identifiableAttemptsTotal === ctx.identifiableAttempts.length && ctx.anonymousAttemptsTotal > 0 ? 18 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("enabled", ctx.attempts && ctx.attempts.loaded && !ctx.attempts.completed)("error", ctx.fetchFailed);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_15__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_17__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonBackButton, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_19__.CoreGroupSelectorComponent, _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_20__.CoreInfiniteLoadingComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_21__.CoreLoadingComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__.CoreSplitViewComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_22__.CoreUserAvatarComponent, _core_directives_content__WEBPACK_IMPORTED_MODULE_23__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_25__.CoreFormatDatePipe],
    encapsulation: 2
  })))();
}
/**
 * Attempts manager.
 */
_staticBlock();
class AddonModFeedbackAttemptsManager extends _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_5__.CoreListItemsManager {}

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_feedback_pages_attempts_attempts_ts.js.map