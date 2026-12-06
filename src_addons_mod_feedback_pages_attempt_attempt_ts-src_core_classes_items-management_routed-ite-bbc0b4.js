"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_feedback_pages_attempt_attempt_ts-src_core_classes_items-management_routed-ite-bbc0b4"],{

/***/ 14647
/*!**********************************************************!*\
  !*** ./src/addons/mod/feedback/pages/attempt/attempt.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModFeedbackAttemptPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/items-management/swipe-navigation-items-manager */ 52266);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _classes_feedback_attempts_source__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../classes/feedback-attempts-source */ 4856);
/* harmony import */ var _services_feedback__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/feedback */ 4593);
/* harmony import */ var _services_feedback_helper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/feedback-helper */ 2538);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../constants */ 19634);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_components_spacer_spacer__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/components/spacer/spacer */ 4060);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_user_link__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/directives/user-link */ 37557);
/* harmony import */ var _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/directives/swipe-navigation */ 28988);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

var _staticBlock;


























function AddonModFeedbackAttemptPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r0.attempt.fullname);
  }
}
function AddonModFeedbackAttemptPage_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "addon.mod_feedback.anonymous_user"));
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, ctx_r0.attempt.timemodified * 1000));
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "core-user-avatar", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "ion-label")(4, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](6, AddonModFeedbackAttemptPage_Conditional_10_Conditional_1_Conditional_6_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("userId", ctx_r0.attempt.userid)("courseId", ctx_r0.attempt.courseid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 7, "core.user.viewprofile"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("user", ctx_r0.attempt)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r0.attempt.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r0.attempt.timemodified ? 6 : -1);
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "core-user-avatar", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 4, "addon.mod_feedback.anonymous_user"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate2"]("", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](8, 6, "addon.mod_feedback.response_nr"), ": ", ctx_r0.anonAttempt.number);
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-spacer");
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Conditional_2_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("", item_r2.itemnumber, ". ");
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](1, AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Conditional_2_Conditional_2_Conditional_1_Template, 2, 1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2).$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("core-mark-required", item_r2.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r0.feedback.autonumbering && item_r2.itemnumber ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.cmId)("text", item_r2.name)("contextInstanceId", ctx_r0.cmId)("courseId", ctx_r0.courseId);
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2).$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.cmId)("text", item_r2.submittedValue)("contextInstanceId", ctx_r0.cmId)("courseId", ctx_r0.courseId);
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 6)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](2, AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Conditional_2_Conditional_2_Template, 3, 7, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](3, AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Conditional_2_Conditional_3_Template, 2, 5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵclassProp"]("feedback_is_dependent", item_r2.dependitem > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](item_r2.name ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](item_r2.submittedValue ? 3 : -1);
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](1, AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Conditional_1_Template, 1, 0, "core-spacer")(2, AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Conditional_2_Template, 4, 4, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](item_r2.typ === "pagebreak" ? 1 : 2);
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](0, AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_ng_container_0_Template, 3, 1, "ng-container", 9);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r0.items);
  }
}
function AddonModFeedbackAttemptPage_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-list", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](1, AddonModFeedbackAttemptPage_Conditional_10_Conditional_1_Template, 7, 9, "ion-item", 5)(2, AddonModFeedbackAttemptPage_Conditional_10_Conditional_2_Template, 9, 8, "ion-item", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](3, AddonModFeedbackAttemptPage_Conditional_10_Conditional_3_Template, 1, 1, "ng-container");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r0.attempt ? 1 : ctx_r0.anonAttempt ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r0.items && ctx_r0.items.length ? 3 : -1);
  }
}
/**
 * Page that displays a feedback attempt review.
 */
class AddonModFeedbackAttemptPage {
  constructor() {
    this.items = [];
    this.component = _constants__WEBPACK_IMPORTED_MODULE_10__.ADDON_MOD_FEEDBACK_COMPONENT_LEGACY;
    this.loaded = false;
    this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRequiredRouteNumberParam('cmId');
    this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRequiredRouteNumberParam('courseId');
    this.attemptId = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRequiredRouteNumberParam('attemptId');
    this.groupId = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteNumberParam('groupId');
    const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_classes_feedback_attempts_source__WEBPACK_IMPORTED_MODULE_5__.AddonModFeedbackAttemptsSource, [this.courseId, this.cmId]);
    this.attempts = new AddonModFeedbackAttemptsSwipeManager(source);
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.once(() => {
      if (!this.feedback) {
        return;
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_9__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_9__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'mod_feedback_get_responses_analysis',
        name: this.feedback.name,
        data: {
          id: this.attemptId,
          feedbackid: this.feedback.id,
          category: 'feedback'
        },
        url: `/mod/feedback/show_entries.php?id=${this.cmId}` + (this.attempt ? `userid=${this.attempt.userid}` : '') + `&showcompleted=${this.attemptId}`
      });
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this.attempts.start();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.back();
        return;
      }
      _this.fetchData();
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.attempts.destroy();
  }
  /**
   * Fetch all the data required for the view.
   *
   * @returns Promise resolved when done.
   */
  fetchData() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this2.feedback = yield _services_feedback__WEBPACK_IMPORTED_MODULE_6__.AddonModFeedback.getFeedback(_this2.courseId, _this2.cmId);
        const attempt = yield _services_feedback__WEBPACK_IMPORTED_MODULE_6__.AddonModFeedback.getAttempt(_this2.feedback.id, _this2.attemptId, {
          cmId: _this2.cmId,
          groupId: _this2.groupId
        });
        if (_this2.isAnonAttempt(attempt)) {
          _this2.anonAttempt = attempt;
          delete _this2.attempt;
        } else {
          _this2.attempt = (yield _services_feedback_helper__WEBPACK_IMPORTED_MODULE_7__.AddonModFeedbackHelper.addImageProfile([attempt]))[0];
          delete _this2.anonAttempt;
        }
        const items = yield _services_feedback__WEBPACK_IMPORTED_MODULE_6__.AddonModFeedback.getItems(_this2.feedback.id, {
          cmId: _this2.cmId
        });
        // Add responses and format items.
        _this2.items = items.items.map(item => {
          const formItem = _services_feedback_helper__WEBPACK_IMPORTED_MODULE_7__.AddonModFeedbackHelper.getItemForm(item, true);
          if (!formItem) {
            return;
          }
          const attemptItem = formItem;
          if (item.typ === _constants__WEBPACK_IMPORTED_MODULE_10__.AddonModFeedbackQuestionType.LABEL) {
            attemptItem.submittedValue = _services_file_helper__WEBPACK_IMPORTED_MODULE_4__.CoreFileHelper.replacePluginfileUrls(item.presentation, item.itemfiles);
          } else {
            for (const x in attempt.responses) {
              if (attempt.responses[x].id == item.id) {
                attemptItem.submittedValue = attempt.responses[x].printval;
                break;
              }
            }
          }
          return attemptItem;
        }).filter(itemData => itemData); // Filter items with errors.
        _this2.logView();
      } catch (message) {
        // Some call failed on fetch, go back.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.showError(message, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.course.errorgetmodule')
        });
        _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.back();
      } finally {
        _this2.loaded = true;
      }
    })();
  }
  /**
   * Check if an attempt is anonymous or not.
   *
   * @param attempt Attempt to check.
   * @returns If attempt is anonymous.
   */
  isAnonAttempt(attempt) {
    return !('fullname' in attempt);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModFeedbackAttemptPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModFeedbackAttemptPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: AddonModFeedbackAttemptPage,
    selectors: [["page-addon-mod-feedback-attempt"]],
    decls: 11,
    vars: 7,
    consts: [["slot", "start"], [3, "text"], [3, "core-swipe-navigation"], [3, "hideUntil"], [1, "ion-no-margin"], ["core-user-link", "", 1, "ion-text-wrap", 3, "userId", "courseId"], [1, "ion-text-wrap"], ["slot", "start", 3, "user", "linkProfile"], ["slot", "start", 3, "linkProfile"], [4, "ngFor", "ngForOf"], [1, "ion-text-wrap", 3, "feedback_is_dependent"], [1, "item-heading", 3, "core-mark-required"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId"]],
    template: function AddonModFeedbackAttemptPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](6, AddonModFeedbackAttemptPage_Conditional_6_Template, 2, 1, "h1")(7, AddonModFeedbackAttemptPage_Conditional_7_Template, 3, 3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "ion-content", 2)(9, "core-loading", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](10, AddonModFeedbackAttemptPage_Conditional_10_Template, 4, 2, "ion-list", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 5, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.attempt ? 6 : ctx.anonAttempt ? 7 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("core-swipe-navigation", ctx.attempts);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.attempt || ctx.anonAttempt ? 10 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_13__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_15__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonBackButton, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_17__.CoreLoadingComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_18__.CoreMarkRequiredComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_19__.CoreUserAvatarComponent, _core_components_spacer_spacer__WEBPACK_IMPORTED_MODULE_20__.CoreSpacerComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_21__.CoreFormatTextDirective, _core_directives_user_link__WEBPACK_IMPORTED_MODULE_22__.CoreUserLinkDirective, _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_23__.CoreSwipeNavigationDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_24__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_26__.CoreFormatDatePipe],
    styles: ["[_nghost-%COMP%] {\n  --dependant-background: var(--gray-200);\n}\n[_nghost-%COMP%]   .feedback_is_dependent[_ngcontent-%COMP%] {\n  --background: var(--dependant-background);\n}\n\n:root.dark[_nghost-%COMP%], :root.dark   [_nghost-%COMP%] {\n  --dependant-background: var(--gray-800);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2ZlZWRiYWNrL2ZlZWRiYWNrLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSx1Q0FBQTtBQUNKO0FBQ0k7RUFDSSx5Q0FBQTtBQUNSOztBQUlBO0VBQ0ksdUNBQUE7QUFESiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICAtLWRlcGVuZGFudC1iYWNrZ3JvdW5kOiB2YXIoLS1ncmF5LTIwMCk7XG5cbiAgICAuZmVlZGJhY2tfaXNfZGVwZW5kZW50IHtcbiAgICAgICAgLS1iYWNrZ3JvdW5kOiB2YXIoLS1kZXBlbmRhbnQtYmFja2dyb3VuZCk7XG4gICAgfVxuXG59XG5cbjpob3N0LWNvbnRleHQoOnJvb3QuZGFyaykge1xuICAgIC0tZGVwZW5kYW50LWJhY2tncm91bmQ6IHZhcigtLWdyYXktODAwKTtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
/**
 * Helper to manage swiping within a collection of discussions.
 */
_staticBlock();
class AddonModFeedbackAttemptsSwipeManager extends _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_2__.CoreSwipeNavigationItemsManager {
  /**
   * @inheritdoc
   */
  getSelectedItemPathFromRoute(route) {
    return _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteParams(route).attemptId;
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
//# sourceMappingURL=src_addons_mod_feedback_pages_attempt_attempt_ts-src_core_classes_items-management_routed-ite-bbc0b4.js.map