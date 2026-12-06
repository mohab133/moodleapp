"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_login_components_site-help_site-help_ts"],{

/***/ 71470
/*!*******************************************************************!*\
  !*** ./src/core/features/login/components/site-help/site-help.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreLoginSiteHelpComponent: () => (/* binding */ CoreLoginSiteHelpComponent)
/* harmony export */ });
/* harmony import */ var _services_qrscan__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @services/qrscan */ 68831);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _features_login_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/login/constants */ 84129);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
var _staticBlock;











const _c0 = a0 => [a0, "ion-text-wrap", "core-login-site-help--answer"];
const _forTrack0 = ($index, $item) => $item.id;
function CoreLoginSiteHelpComponent_For_14_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const question_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](question_r1.answer.text);
  }
}
function CoreLoginSiteHelpComponent_For_14_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "p", 4);
  }
  if (rf & 2) {
    const question_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("innerHTML", question_r1.answer.text, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeHtml"]);
  }
}
function CoreLoginSiteHelpComponent_For_14_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "core-format-text", 7);
  }
  if (rf & 2) {
    const question_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("text", question_r1.answer.text)("filter", false);
  }
}
function CoreLoginSiteHelpComponent_For_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-accordion", 3)(1, "ion-item", 5)(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "div", 6)(6, "ion-item")(7, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](8, CoreLoginSiteHelpComponent_For_14_Conditional_8_Template, 2, 1, "p")(9, CoreLoginSiteHelpComponent_For_14_Conditional_9_Template, 1, 1, "p", 4)(10, CoreLoginSiteHelpComponent_For_14_Conditional_10_Template, 1, 2, "core-format-text", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const question_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", question_r1.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](question_r1.text);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction1"](5, _c0, question_r1.answer.class));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](question_r1.answer.format === "text" ? 8 : question_r1.answer.format === "safe-html" ? 9 : question_r1.answer.format === "unsafe-html" ? 10 : -1);
  }
}
/**
 * Component that displays help to connect to a site.
 */
class CoreLoginSiteHelpComponent {
  constructor() {
    this.questions = [];
    const getStartedTitle = _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqsetupsitelinktitle');
    const canScanQR = _services_qrscan__WEBPACK_IMPORTED_MODULE_0__.CoreQRScan.canScanQR();
    const urlImageHtml = _features_login_constants__WEBPACK_IMPORTED_MODULE_2__.FAQ_URL_IMAGE_HTML;
    const qrCodeImageHtml = _features_login_constants__WEBPACK_IMPORTED_MODULE_2__.FAQ_QRCODE_IMAGE_HTML;
    const setupLinkHtml = `<a href="${_features_login_constants__WEBPACK_IMPORTED_MODULE_2__.GET_STARTED_URL}" title="${getStartedTitle}">${_features_login_constants__WEBPACK_IMPORTED_MODULE_2__.GET_STARTED_URL}</a>`;
    const questions = [{
      text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqwhatisurlquestion'),
      answer: {
        text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqwhatisurlanswer', {
          $image: urlImageHtml
        }),
        format: AnswerFormat.SafeHTML,
        class: 'core-login-faqwhatisurlanswer'
      }
    }, {
      text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqcannotfindmysitequestion'),
      answer: {
        text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqcannotfindmysiteanswer'),
        format: AnswerFormat.Text
      }
    }, {
      text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqcantloginquestion'),
      answer: {
        text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqcantloginanswer'),
        format: AnswerFormat.SafeHTML
      }
    }, canScanQR && {
      text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqwhereisqrcode'),
      answer: {
        text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqwhereisqrcodeanswer', {
          $image: qrCodeImageHtml
        }),
        format: AnswerFormat.SafeHTML,
        class: 'core-login-faqwhereisqrcodeanswer'
      }
    }, {
      text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqsetupsitequestion'),
      answer: {
        text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqsetupsiteanswer', {
          $link: setupLinkHtml
        }),
        format: AnswerFormat.UnsafeHTML
      }
    }, {
      text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqtestappquestion'),
      answer: {
        text: _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.login.faqtestappanswer'),
        format: AnswerFormat.SafeHTML
      }
    }];
    for (const question of questions) {
      if (!question) {
        continue;
      }
      this.questions.push({
        ...question,
        id: this.questions.length + 1,
        answer: {
          ...question.answer,
          class: question.answer.class ?? ''
        }
      });
    }
  }
  /**
   * Close help modal.
   */
  close() {
    _singletons__WEBPACK_IMPORTED_MODULE_1__.ModalController.dismiss();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreLoginSiteHelpComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreLoginSiteHelpComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: CoreLoginSiteHelpComponent,
    selectors: [["core-login-site-help"]],
    decls: 19,
    vars: 9,
    consts: [["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-xmark", "aria-hidden", "true"], ["toggleIconSlot", "start", 3, "value"], [3, "innerHTML"], ["slot", "header", 1, "ion-text-wrap", "divider"], ["slot", "content"], [3, "text", "filter"]],
    template: function CoreLoginSiteHelpComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "ion-buttons", 0)(7, "ion-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function CoreLoginSiteHelpComponent_Template_ion_button_click_7_listener() {
          return ctx.close();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](9, "ion-icon", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "ion-content")(11, "ion-list")(12, "ion-accordion-group");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrepeaterCreate"](13, CoreLoginSiteHelpComponent_For_14_Template, 11, 7, "ion-accordion", 3, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "ion-item")(16, "ion-label");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](17, "p", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](18, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](5, 3, "core.login.help"));
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](8, 5, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrepeater"](ctx.questions);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("innerHTML", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](18, 7, "core.login.faqmore"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeHtml"]);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_3__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonAccordion, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonAccordionGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonToolbar, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_6__.CoreFaIconDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_7__.CoreFormatTextDirective, _directives_content__WEBPACK_IMPORTED_MODULE_8__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_9__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .core-login-faqwhatisurlanswer[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-height: 50px;\n}\n[_nghost-%COMP%]   .core-login-faqwhereisqrcodeanswer[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-height: 220px;\n  margin-top: 5px;\n  margin-bottom: 5px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2xvZ2luL2NvbXBvbmVudHMvc2l0ZS1oZWxwL3NpdGUtaGVscC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUVJO0VBQ0ksZ0JBQUE7QUFEUjtBQUlJO0VBQ0ksaUJBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7QUFGUiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcblxuICAgIC5jb3JlLWxvZ2luLWZhcXdoYXRpc3VybGFuc3dlciBpbWcge1xuICAgICAgICBtYXgtaGVpZ2h0OiA1MHB4O1xuICAgIH1cblxuICAgIC5jb3JlLWxvZ2luLWZhcXdoZXJlaXNxcmNvZGVhbnN3ZXIgaW1nIHtcbiAgICAgICAgbWF4LWhlaWdodDogMjIwcHg7XG4gICAgICAgIG1hcmdpbi10b3A6IDVweDtcbiAgICAgICAgbWFyZ2luLWJvdHRvbTogNXB4O1xuICAgIH1cblxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
/**
 * Question answer format.
 */
_staticBlock();
var AnswerFormat;
(function (AnswerFormat) {
  AnswerFormat["Text"] = "text";
  AnswerFormat["SafeHTML"] = "safe-html";
  AnswerFormat["UnsafeHTML"] = "unsafe-html";
})(AnswerFormat || (AnswerFormat = {}));

/***/ }

}]);
//# sourceMappingURL=src_core_features_login_components_site-help_site-help_ts.js.map