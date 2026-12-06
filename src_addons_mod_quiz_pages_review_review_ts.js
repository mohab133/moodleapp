"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_quiz_pages_review_review_ts"],{

/***/ 81723
/*!****************************************************!*\
  !*** ./src/addons/mod/quiz/pages/review/review.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModQuizReviewPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/question/services/question-helper */ 69319);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_quiz__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../services/quiz */ 45181);
/* harmony import */ var _services_quiz_helper__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../services/quiz-helper */ 93918);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../constants */ 20860);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _components_question_card_question_card__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../components/question-card/question-card */ 65377);
/* harmony import */ var _components_attempt_info_attempt_info__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../components/attempt-info/attempt-info */ 31283);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_question_components_question_question__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @features/question/components/question/question */ 58529);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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






























function AddonModQuizReviewPage_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddonModQuizReviewPage_Conditional_10_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openNavigation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "ion-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 1, "addon.mod_quiz.opentoc"));
  }
}
function AddonModQuizReviewPage_Conditional_16_Conditional_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "addon-mod-quiz-question-card", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "core-question", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const question_r3 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("question", question_r3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("question", question_r3)("component", ctx_r1.component)("componentId", ctx_r1.cmId)("attemptId", ctx_r1.attempt.id)("usageId", ctx_r1.attempt.uniqueid)("offlineEnabled", false)("contextInstanceId", ctx_r1.cmId)("courseId", ctx_r1.courseId)("review", true)("preferredBehaviour", ctx_r1.quiz == null ? null : ctx_r1.quiz.preferredbehaviour);
  }
}
function AddonModQuizReviewPage_Conditional_16_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "core-infinite-loading", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function AddonModQuizReviewPage_Conditional_16_Conditional_3_Conditional_1_Template_core_infinite_loading_action_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.loadMore($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("enabled", ctx_r1.canLoadMore);
  }
}
function AddonModQuizReviewPage_Conditional_16_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, AddonModQuizReviewPage_Conditional_16_Conditional_3_ng_container_0_Template, 3, 11, "ng-container", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, AddonModQuizReviewPage_Conditional_16_Conditional_3_Conditional_1_Template, 1, 1, "core-infinite-loading", 13);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r1.questions);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r1.showAll ? 1 : -1);
  }
}
function AddonModQuizReviewPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-card")(1, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "addon-mod-quiz-attempt-info", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](3, AddonModQuizReviewPage_Conditional_16_Conditional_3_Template, 2, 2);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("quiz", ctx_r1.quiz)("attempt", ctx_r1.attempt)("additionalData", ctx_r1.additionalData);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r1.questions.length ? 3 : -1);
  }
}
function AddonModQuizReviewPage_Conditional_17_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-col", 18)(1, "ion-button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddonModQuizReviewPage_Conditional_17_Conditional_2_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.changePage(ctx_r1.previousPage));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "ion-icon", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r1.previousPage < 0)("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 2, "core.previous"));
  }
}
function AddonModQuizReviewPage_Conditional_17_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 1, "addon.mod_quiz.showall"));
  }
}
function AddonModQuizReviewPage_Conditional_17_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 1, "addon.mod_quiz.showeachpage"));
  }
}
function AddonModQuizReviewPage_Conditional_17_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddonModQuizReviewPage_Conditional_17_Conditional_4_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.switchMode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, AddonModQuizReviewPage_Conditional_17_Conditional_4_Conditional_1_Template, 3, 3, "span")(2, AddonModQuizReviewPage_Conditional_17_Conditional_4_Conditional_2_Template, 3, 3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](!ctx_r1.showAll ? 1 : 2);
  }
}
function AddonModQuizReviewPage_Conditional_17_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-col", 21)(1, "ion-button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddonModQuizReviewPage_Conditional_17_Conditional_5_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.changePage(ctx_r1.nextPage));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "ion-icon", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r1.nextPage >= ctx_r1.numPages)("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 2, "core.next"));
  }
}
function AddonModQuizReviewPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 8)(1, "ion-row", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](2, AddonModQuizReviewPage_Conditional_17_Conditional_2_Template, 4, 4, "ion-col", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "ion-col", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](4, AddonModQuizReviewPage_Conditional_17_Conditional_4_Template, 3, 1, "ion-button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](5, AddonModQuizReviewPage_Conditional_17_Conditional_5_Template, 4, 4, "ion-col", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](!ctx_r1.showAll ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r1.numPages > 1 ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](!ctx_r1.showAll ? 5 : -1);
  }
}
/**
 * Page that allows reviewing a quiz attempt.
 */
class AddonModQuizReviewPage {
  constructor() {
    this.content = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent);
    this.component = _constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_QUIZ_COMPONENT_LEGACY; // Component to link the files to.
    this.showAll = false; // Whether to view all questions in the same page.
    this.numPages = 1; // Number of pages.
    this.showCompleted = false; // Whether to show completed time.
    this.loaded = false; // Whether data has been loaded.
    this.navigation = []; // List of questions to navigate them.
    this.questions = []; // Questions of the current page.
    this.nextPage = -2; // Next page.
    this.previousPage = -2; // Previous page.
    this.gradeItemMarks = [];
    this.canLoadMore = false;
    this.allQuestions = []; // When using infinite loading, this will contain all the questions.
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_3__.ElementRef).nativeElement;
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_9__.CoreTime.once(() => this.performLogView(true, {
      showAllDisabled: !this.showAll,
      page: this.currentPage
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRequiredRouteNumberParam('cmId');
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        _this.attemptId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRequiredRouteNumberParam('attemptId');
        _this.currentPage = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('page') || 0;
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
        return;
      }
      try {
        yield _this.fetchData();
      } finally {
        _this.loaded = true;
      }
    })();
  }
  /**
   * Change the current page. If slot is supplied, try to scroll to that question.
   *
   * @param page Page to load. -1 means all questions in same page.
   * @param slot Slot of the question to scroll to.
   */
  changePage(page, slot) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (slot !== undefined && (_this2.attempt?.currentpage === -1 || page === _this2.currentPage)) {
        // Scrol to a certain question in the current page.
        _this2.scrollToQuestion(slot);
        return;
      } else if (page === _this2.currentPage) {
        // If the user is navigating to the current page and no question specified, we do nothing.
        return;
      }
      _this2.loaded = false;
      _this2.content().scrollToTop();
      try {
        yield _this2.loadPage(page);
        _this2.performLogView(false, {
          page
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('addon.mod_quiz.errorgetquestions')
        });
      } finally {
        _this2.loaded = true;
        if (slot !== undefined) {
          // Scroll to the question.
          _this2.scrollToQuestion(slot);
        }
      }
    })();
  }
  /**
   * Convenience function to get the quiz data.
   */
  fetchData() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this3.quiz = yield _services_quiz__WEBPACK_IMPORTED_MODULE_10__.AddonModQuiz.getQuiz(_this3.courseId, _this3.cmId);
        _this3.options = yield _services_quiz__WEBPACK_IMPORTED_MODULE_10__.AddonModQuiz.getCombinedReviewOptions(_this3.quiz.id, {
          cmId: _this3.cmId
        });
        _services_quiz_helper__WEBPACK_IMPORTED_MODULE_11__.AddonModQuizHelper.setQuizCalculatedData(_this3.quiz, _this3.options);
        // Load the navigation data.
        yield _this3.loadNavigation();
        // Load questions.
        yield _this3.loadPage(_this3.currentPage);
        _this3.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('addon.mod_quiz.errorgetquiz')
        });
        if (error.errorcode === 'noreview' || error.errorcode === 'noreviewattempt') {
          _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
        }
      }
    })();
  }
  /**
   * Load a page questions.
   *
   * @param page The page to load.
   */
  loadPage(page) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.quiz) {
        return;
      }
      const data = yield _services_quiz__WEBPACK_IMPORTED_MODULE_10__.AddonModQuiz.getAttemptReview(_this4.attemptId, {
        page,
        cmId: _this4.quiz.coursemodule
      });
      _this4.attempt = yield _services_quiz_helper__WEBPACK_IMPORTED_MODULE_11__.AddonModQuizHelper.setAttemptCalculatedData(_this4.quiz, data.attempt);
      _this4.attempt.currentpage = page;
      _this4.additionalData = data.additionaldata;
      _this4.currentPage = page;
      if (page === -1) {
        _this4.allQuestions = data.questions;
        _this4.questions = data.questions.slice(0, AddonModQuizReviewPage.QUESTIONS_PER_LOAD_WHEN_SHOW_ALL);
        _this4.canLoadMore = _this4.allQuestions.length > _this4.questions.length;
      } else {
        _this4.questions = data.questions;
        _this4.nextPage = page + 1;
        _this4.previousPage = page - 1;
      }
      _this4.questions.forEach(question => {
        // Get the readable mark for each question.
        question.readableMark = _services_quiz_helper__WEBPACK_IMPORTED_MODULE_11__.AddonModQuizHelper.getQuestionMarkFromHtml(question.html);
        // Extract the question info box.
        _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_4__.CoreQuestionHelper.extractQuestionInfoBox(question, '.info');
      });
    })();
  }
  /**
   * Show more questions (only used when showing all the questions at the same time).
   *
   * @param infiniteComplete Infinite scroll complete function. Only used from core-infinite-loading.
   */
  loadMore(infiniteComplete) {
    this.questions = this.questions.concat(this.allQuestions.slice(this.questions.length, this.questions.length + AddonModQuizReviewPage.QUESTIONS_PER_LOAD_WHEN_SHOW_ALL));
    this.canLoadMore = this.allQuestions.length > this.questions.length;
    infiniteComplete?.();
  }
  /**
   * Load data to navigate the questions using the navigation modal.
   */
  loadNavigation() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get all questions in single page to retrieve all the questions.
      const data = yield _services_quiz__WEBPACK_IMPORTED_MODULE_10__.AddonModQuiz.getAttemptReview(_this5.attemptId, {
        page: -1,
        cmId: _this5.quiz?.coursemodule
      });
      _this5.navigation = data.questions;
      _this5.navigation.forEach(question => {
        _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_4__.CoreQuestionHelper.populateQuestionStateClass(question);
      });
      const lastQuestion = data.questions[data.questions.length - 1];
      _this5.numPages = lastQuestion ? lastQuestion.page + 1 : 0;
    })();
  }
  /**
   * Refreshes data.
   *
   * @param refresher Refresher
   */
  refreshData(refresher) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_quiz__WEBPACK_IMPORTED_MODULE_10__.AddonModQuiz.invalidateQuizData(_this6.courseId));
      promises.push(_services_quiz__WEBPACK_IMPORTED_MODULE_10__.AddonModQuiz.invalidateAttemptReview(_this6.attemptId));
      if (_this6.quiz) {
        promises.push(_services_quiz__WEBPACK_IMPORTED_MODULE_10__.AddonModQuiz.invalidateCombinedReviewOptionsForUser(_this6.quiz.id));
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(Promise.all(promises));
      try {
        yield _this6.fetchData();
      } finally {
        refresher.complete();
      }
    })();
  }
  /**
   * Scroll to a certain question.
   *
   * @param slot Slot of the question to scroll to.
   */
  scrollToQuestion(slot) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this7.showAll && _this7.canLoadMore) {
        // First make sure that the question is visible.
        const pageIndex = _this7.allQuestions.findIndex(question => question.slot === slot);
        if (pageIndex > _this7.questions.length) {
          // Not visible, load the needed questions.
          // Show a loading modal because if there are a lot of questions to load it can take a few seconds to render.
          const loading = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_22__.CoreLoadings.show();
          const lastQuestionToLoad = Math.ceil(pageIndex / AddonModQuizReviewPage.QUESTIONS_PER_LOAD_WHEN_SHOW_ALL) * AddonModQuizReviewPage.QUESTIONS_PER_LOAD_WHEN_SHOW_ALL;
          _this7.questions = _this7.questions.concat(_this7.allQuestions.slice(_this7.questions.length, lastQuestionToLoad));
          _this7.canLoadMore = _this7.allQuestions.length > _this7.questions.length;
          // Wait some ticks to let the questions render, otherwise the scroll might end up in a wrong position.
          yield _static_wait__WEBPACK_IMPORTED_MODULE_21__.CoreWait.nextTicks(5);
          yield loading.dismiss();
          yield _static_wait__WEBPACK_IMPORTED_MODULE_21__.CoreWait.nextTick(); // For some reason scrolling doesn't work right after dismiss, wait a tick.
        }
      }
      _static_dom__WEBPACK_IMPORTED_MODULE_8__.CoreDom.scrollToElement(_this7.element, `#addon-mod_quiz-question-${slot}`);
    })();
  }
  /**
   * Switch mode: all questions in same page OR one page at a time.
   */
  switchMode() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this8.showAll = !_this8.showAll;
      // Load all questions or first page, depending on the mode.
      yield _this8.loadPage(_this8.showAll ? -1 : 0);
      _this8.performLogView(false, {
        showAllDisabled: !_this8.showAll
      });
    })();
  }
  openNavigation() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModQuizNavigationModalComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_quiz_components_navigation-modal_navigation-modal_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../../components/navigation-modal/navigation-modal */ 12423));
      // Create the navigation modal.
      const modalData = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_14__.CoreModals.openSideModal({
        component: AddonModQuizNavigationModalComponent,
        componentProps: {
          navigation: _this9.navigation,
          summaryShown: false,
          currentPage: _this9.attempt?.currentpage,
          nextPage: _this9.nextPage,
          isReview: true,
          isSequential: _this9.quiz && _services_quiz__WEBPACK_IMPORTED_MODULE_10__.AddonModQuiz.isNavigationSequential(_this9.quiz)
        }
      });
      if (!modalData) {
        return;
      }
      _this9.changePage(modalData.page, modalData.slot);
    })();
  }
  /**
   * Perform log view.
   *
   * @param logInLMS Whether to log in LMS too or only in analytics.
   * @param options Other options.
   */
  performLogView() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (logInLMS = false, options = {}) {
      if (!_this0.quiz) {
        return;
      }
      if (logInLMS) {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(_services_quiz__WEBPACK_IMPORTED_MODULE_10__.AddonModQuiz.logViewAttemptReview(_this0.attemptId, _this0.quiz.id));
      }
      let url = `/mod/quiz/review.php?attempt=${_this0.attemptId}&cmid=${_this0.cmId}`;
      if (options.showAllDisabled) {
        url += '&showall=0';
      } else if (options.page && options.page > 0) {
        url += `&page=${options.page}`;
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_12__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_12__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'mod_quiz_view_attempt_review',
        name: _this0.quiz.name,
        data: {
          id: _this0.attemptId,
          quizid: _this0.quiz.id,
          page: options.page,
          category: 'quiz'
        },
        url: url
      });
    }).apply(this, arguments);
  }
  static #_ = (() => _staticBlock = () => (this.QUESTIONS_PER_LOAD_WHEN_SHOW_ALL = 10, this.ɵfac = function AddonModQuizReviewPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModQuizReviewPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: AddonModQuizReviewPage,
    selectors: [["page-addon-mod-quiz-review"]],
    viewQuery: function AddonModQuizReviewPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.content, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
      }
    },
    decls: 18,
    vars: 15,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [1, "limited-width"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], ["collapsible-footer", "", "appearOnBottom", "", "slot", "fixed"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-list-ul", "slot", "icon-only", "aria-hidden", "true"], [3, "quiz", "attempt", "additionalData"], [4, "ngFor", "ngForOf"], [3, "enabled"], [3, "question"], ["contextLevel", "module", 1, "ion-text-wrap", 3, "question", "component", "componentId", "attemptId", "usageId", "offlineEnabled", "contextInstanceId", "courseId", "review", "preferredBehaviour"], [3, "action", "enabled"], [1, "ion-justify-content-between", "ion-align-items-center", "ion-no-padding", "ion-wrap"], ["size", "auto", 1, "ion-text-start", "ion-no-padding", "core-navigation-arrow"], [1, "ion-text-center"], ["fill", "outline", 1, "ion-text-wrap"], ["size", "auto", 1, "ion-text-end", "ion-no-padding", "core-navigation-arrow"], ["fill", "clear", 3, "click", "disabled", "ariaLabel"], ["name", "fas-chevron-left", "slot", "icon-only", "aria-hidden", "true"], ["fill", "outline", 1, "ion-text-wrap", 3, "click"], ["name", "fas-chevron-right", "slot", "icon-only", "aria-hidden", "true"]],
    template: function AddonModQuizReviewPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](10, AddonModQuizReviewPage_Conditional_10_Template, 3, 3, "ion-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "ion-content", 4)(12, "ion-refresher", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ionRefresh", function AddonModQuizReviewPage_Template_ion_refresher_ionRefresh_12_listener($event) {
          return ctx.refreshData($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](13, "ion-refresher-content", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "core-loading", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](16, AddonModQuizReviewPage_Conditional_16_Template, 4, 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](17, AddonModQuizReviewPage_Conditional_17_Template, 6, 3, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](8, 11, "addon.mod_quiz.review"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.navigation.length ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](14, 13, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.attempt ? 16 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.loaded && ctx.numPages > 1 ? 17 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_19__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_23__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonBackButton, _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_24__.CoreInfiniteLoadingComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_25__.CoreLoadingComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_26__.CoreFaIconDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_27__.CoreCollapsibleFooterDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_28__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_29__.CoreUpdateNonReactiveAttributesDirective, _components_attempt_info_attempt_info__WEBPACK_IMPORTED_MODULE_18__.AddonModQuizAttemptInfoComponent, _components_question_card_question_card__WEBPACK_IMPORTED_MODULE_17__.AddonModQuizQuestionCardComponent, _features_question_components_question_question__WEBPACK_IMPORTED_MODULE_20__.CoreQuestionComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_30__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_quiz_pages_review_review_ts.js.map