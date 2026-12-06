"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_quiz_components_navigation-modal_navigation-modal_ts"],{

/***/ 12423
/*!*****************************************************************************!*\
  !*** ./src/addons/mod/quiz/components/navigation-modal/navigation-modal.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModQuizNavigationModalComponent: () => (/* binding */ AddonModQuizNavigationModalComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/question/services/question-helper */ 69319);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
function AddonModQuizNavigationModalComponent_ion_item_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "p", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const question_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](2, 1, "core.question.questionno", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction1"](4, _c0, question_r2.questionnumber)), " ");
  }
}
function AddonModQuizNavigationModalComponent_ion_item_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "p", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](2, 1, "core.question.information"), " ");
  }
}
function AddonModQuizNavigationModalComponent_ion_item_13_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "ion-icon", 8);
  }
}
function AddonModQuizNavigationModalComponent_ion_item_13_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "ion-icon", 9);
  }
}
function AddonModQuizNavigationModalComponent_ion_item_13_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "ion-icon", 10);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("name", ctx_r2.correctIcon);
  }
}
function AddonModQuizNavigationModalComponent_ion_item_13_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "ion-icon", 11);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("name", ctx_r2.partialCorrectIcon);
  }
}
function AddonModQuizNavigationModalComponent_ion_item_13_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "ion-icon", 12);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("name", ctx_r2.incorrectIcon);
  }
}
function AddonModQuizNavigationModalComponent_ion_item_13_Case_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "ion-icon", 12);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("name", ctx_r2.incorrectIcon);
  }
}
function AddonModQuizNavigationModalComponent_ion_item_13_Case_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "ion-icon", 13);
  }
}
function AddonModQuizNavigationModalComponent_ion_item_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function AddonModQuizNavigationModalComponent_ion_item_13_Template_ion_item_click_0_listener() {
      const question_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r2.loadPage(question_r2.page, question_r2.slot));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "ion-label", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](2, AddonModQuizNavigationModalComponent_ion_item_13_Conditional_2_Template, 3, 6, "p", 7)(3, AddonModQuizNavigationModalComponent_ion_item_13_Conditional_3_Template, 3, 3, "p", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](6, AddonModQuizNavigationModalComponent_ion_item_13_Conditional_6_Template, 1, 0, "ion-icon", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](7, AddonModQuizNavigationModalComponent_ion_item_13_Case_7_Template, 1, 0, "ion-icon", 9)(8, AddonModQuizNavigationModalComponent_ion_item_13_Case_8_Template, 1, 1, "ion-icon", 10)(9, AddonModQuizNavigationModalComponent_ion_item_13_Case_9_Template, 1, 1, "ion-icon", 11)(10, AddonModQuizNavigationModalComponent_ion_item_13_Case_10_Template, 1, 1, "ion-icon", 12)(11, AddonModQuizNavigationModalComponent_ion_item_13_Case_11_Template, 1, 1, "ion-icon", 12)(12, AddonModQuizNavigationModalComponent_ion_item_13_Case_12_Template, 1, 0, "ion-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    let tmp_9_0;
    const question_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinterpolate1"]("ion-text-wrap ", question_r2.stateClass));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", !ctx_r2.isReview && ctx_r2.isSequential && ctx_r2.currentPage !== question_r2.page)("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("aria-current", !ctx_r2.summaryShown && ctx_r2.currentPage === question_r2.page ? "page" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](question_r2.type !== "description" && question_r2.questionnumber ? 2 : 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](question_r2.status);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](question_r2.type === "description" || !question_r2.questionnumber ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"]((tmp_9_0 = question_r2.stateclass) === "requiresgrading" ? 7 : tmp_9_0 === "correct" ? 8 : tmp_9_0 === "partiallycorrect" ? 9 : tmp_9_0 === "incorrect" ? 10 : tmp_9_0 === "notanswered" ? 11 : tmp_9_0 === "invalidanswer" ? 12 : -1);
  }
}
function AddonModQuizNavigationModalComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-footer")(1, "ion-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function AddonModQuizNavigationModalComponent_Conditional_14_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r2.loadPage(-1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", ctx_r2.isSequential && ctx_r2.nextPage !== -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](3, 2, "addon.mod_quiz.finishattemptdots"), " ");
  }
}
/**
 * Modal that renders the quiz navigation.
 */
class AddonModQuizNavigationModalComponent {
  constructor() {
    this.summaryShown = false; // Whether summary is currently being shown.
    this.isReview = false; // Whether the user is reviewing the attempt.
    this.isSequential = false; // Whether quiz navigation is sequential.
    this.correctIcon = '';
    this.incorrectIcon = '';
    this.partialCorrectIcon = '';
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_4__.ElementRef).nativeElement;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.correctIcon = _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_5__.CoreQuestionHelper.getCorrectIcon().fullName;
      _this.incorrectIcon = _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_5__.CoreQuestionHelper.getIncorrectIcon().fullName;
      _this.partialCorrectIcon = _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_5__.CoreQuestionHelper.getPartiallyCorrectIcon().fullName;
      yield _static_dom__WEBPACK_IMPORTED_MODULE_7__.CoreDom.scrollToElement(_this.element, 'ion-item[aria-current="page"]');
    })();
  }
  /**
   * Close modal.
   */
  closeModal() {
    _singletons__WEBPACK_IMPORTED_MODULE_6__.ModalController.dismiss();
  }
  /**
   * Load a certain page.
   *
   * @param page The page to load.
   * @param slot Slot of the question to scroll to.
   */
  loadPage(page, slot) {
    _singletons__WEBPACK_IMPORTED_MODULE_6__.ModalController.dismiss({
      page,
      slot
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModQuizNavigationModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModQuizNavigationModalComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: AddonModQuizNavigationModalComponent,
    selectors: [["addon-mod-quiz-navigation-modal"]],
    inputs: {
      navigation: "navigation",
      summaryShown: [2, "summaryShown", "summaryShown", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__.toBoolean],
      nextPage: "nextPage",
      currentPage: "currentPage",
      isReview: [2, "isReview", "isReview", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__.toBoolean],
      isSequential: [2, "isSequential", "isSequential", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__.toBoolean]
    },
    decls: 15,
    vars: 8,
    consts: [["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-xmark", "aria-hidden", "true"], [1, "addon-mod_quiz-navigation-modal"], ["button", "", 3, "class", "disabled", "detail", "click", 4, "ngFor", "ngForOf"], ["button", "", 3, "click", "disabled", "detail"], [1, "ion-text-wrap"], [1, "item-heading"], ["name", "fas-circle-info", "slot", "end", "aria-hidden", "true"], ["name", "fas-circle-question", "aria-hidden", "true", "slot", "end"], ["color", "success", "aria-hidden", "true", "slot", "end", 3, "name"], ["color", "warning", "aria-hidden", "true", "slot", "end", 3, "name"], ["color", "danger", "aria-hidden", "true", "slot", "end", 3, "name"], ["name", "fas-triangle-exclamation", "color", "danger", "aria-hidden", "true", "slot", "end"], ["expand", "block", 1, "ion-text-wrap", "ion-margin", 3, "click", "disabled"]],
    template: function AddonModQuizNavigationModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "ion-buttons", 0)(7, "ion-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function AddonModQuizNavigationModalComponent_Template_ion_button_click_7_listener() {
          return ctx.closeModal();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](9, "ion-icon", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "ion-content", 3)(11, "nav")(12, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](13, AddonModQuizNavigationModalComponent_ion_item_13_Template, 13, 10, "ion-item", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](14, AddonModQuizNavigationModalComponent_Conditional_14_Template, 4, 4, "ion-footer");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](5, 4, "addon.mod_quiz.quiznavigation"));
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](8, 6, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.navigation);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](!ctx.isReview ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonFooter, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonToolbar, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_10__.CoreFaIconDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_11__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__.TranslatePipe],
    styles: ["ion-item.core-question-blocked[_ngcontent-%COMP%], \nion-item.core-question-complete[_ngcontent-%COMP%], \nion-item.core-question-answersaved[_ngcontent-%COMP%], \nion-item.core-question-requiresgrading[_ngcontent-%COMP%] {\n  --background: var(--core-question-saved-color-bg);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL3F1aXovY29tcG9uZW50cy9uYXZpZ2F0aW9uLW1vZGFsL25hdmlnYXRpb24tbW9kYWwuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTs7OztFQUlJLGlEQUFBO0FBQ0oiLCJzb3VyY2VzQ29udGVudCI6WyJpb24taXRlbS5jb3JlLXF1ZXN0aW9uLWJsb2NrZWQsXG5pb24taXRlbS5jb3JlLXF1ZXN0aW9uLWNvbXBsZXRlLFxuaW9uLWl0ZW0uY29yZS1xdWVzdGlvbi1hbnN3ZXJzYXZlZCxcbmlvbi1pdGVtLmNvcmUtcXVlc3Rpb24tcmVxdWlyZXNncmFkaW5nIHtcbiAgICAtLWJhY2tncm91bmQ6IHZhcigtLWNvcmUtcXVlc3Rpb24tc2F2ZWQtY29sb3ItYmcpO1xufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_quiz_components_navigation-modal_navigation-modal_ts.js.map