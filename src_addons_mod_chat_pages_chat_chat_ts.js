"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_chat_pages_chat_chat_ts"],{

/***/ 81184
/*!************************************************!*\
  !*** ./src/addons/mod/chat/pages/chat/chat.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModChatChatPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _components_send_message_form_send_message_form__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../core/components/send-message-form/send-message-form */ 85122);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_chat__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../services/chat */ 35853);
/* harmony import */ var _services_chat_helper__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../services/chat-helper */ 50638);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_keyboard__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/keyboard */ 8426);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_message_message__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/components/message/message */ 28042);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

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
function AddonModChatChatPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModChatChatPage_Conditional_9_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.showChatUsers());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "core.users"));
  }
}
function AddonModChatChatPage_ng_container_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const message_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](2, 1, message_r3.timestamp * 1000, "strftimedayshort"), " ");
  }
}
function AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-badge", 17)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const message_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](4, 2, message_r3.timestamp * 1000, "strftimetime"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](5, 5, "addon.mod_chat.messageenter", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](8, _c0, message_r3.userfullname)), " ");
  }
}
function AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-badge", 18)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const message_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](4, 2, message_r3.timestamp * 1000, "strftimetime"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](5, 5, "addon.mod_chat.messageexit", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](8, _c0, message_r3.userfullname)), " ");
  }
}
function AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-badge", 19)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const message_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](4, 2, message_r3.timestamp * 1000, "strftimetime"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](5, 5, "addon.mod_chat.messagebeepseveryone", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](8, _c0, message_r3.userfullname)), " ");
  }
}
function AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-badge", 19)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const message_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](4, 2, message_r3.timestamp * 1000, "strftimetime"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](5, 5, "addon.mod_chat.messagebeepsyou", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](8, _c0, message_r3.userfullname)), " ");
  }
}
function AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-badge", 20)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const message_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](4, 2, message_r3.timestamp * 1000, "strftimetime"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](5, 5, "addon.mod_chat.messageyoubeep", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](8, _c0, message_r3.beepWho)), " ");
  }
}
function AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-badge", 21)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](7, "core-format-text", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("afterRender", function AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_6_Template_core_format_text_afterRender_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r4);
      const last_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).last;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](last_r5 && ctx_r1.scrollToBottom());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const message_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](4, 5, message_r3.timestamp * 1000, "strftimetime"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", message_r3.userfullname, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("text", message_r3.message)("contextInstanceId", ctx_r1.cmId)("courseId", ctx_r1.courseId);
  }
}
function AddonModChatChatPage_ng_container_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_1_Template, 6, 10, "ion-badge", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](2, AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_2_Template, 6, 10, "ion-badge", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](3, AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_3_Template, 6, 10, "ion-badge", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](4, AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_4_Template, 6, 10, "ion-badge", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_5_Template, 6, 10, "ion-badge", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, AddonModChatChatPage_ng_container_13_Conditional_2_Conditional_6_Template, 8, 8, "ion-badge", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const message_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](message_r3.system && message_r3.message === "enter" ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](message_r3.system && message_r3.message === "exit" ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](message_r3.beep === "all" ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](message_r3.userid !== ctx_r1.currentUserId && message_r3.beep === ctx_r1.currentUserId ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](message_r3.userid === ctx_r1.currentUserId && message_r3.beep && message_r3.beep !== "all" ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!message_r3.system && !message_r3.beep ? 6 : -1);
  }
}
function AddonModChatChatPage_ng_container_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "core-message", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("afterRender", function AddonModChatChatPage_ng_container_13_Conditional_3_Template_core_message_afterRender_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r6);
      const last_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().last;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](last_r5 && ctx_r1.scrollToBottom());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const message_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("message", message_r3)("user", message_r3)("text", message_r3.message)("time", message_r3.timestamp * 1000)("instanceId", ctx_r1.cmId)("courseId", ctx_r1.courseId);
  }
}
function AddonModChatChatPage_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModChatChatPage_ng_container_13_Conditional_1_Template, 3, 4, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](2, AddonModChatChatPage_ng_container_13_Conditional_2_Template, 7, 6, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](3, AddonModChatChatPage_ng_container_13_Conditional_3_Template, 1, 6, "core-message", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const message_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](message_r3.showDate ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](message_r3.special ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!message_r3.special ? 3 : -1);
  }
}
function AddonModChatChatPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "core-empty-box", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "addon.mod_chat.nomessages"));
  }
}
function AddonModChatChatPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "addon.mod_chat.mustbeonlinetosendmessages"), " ");
  }
}
function AddonModChatChatPage_Conditional_18_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "core-send-message-form", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("onSubmit", function AddonModChatChatPage_Conditional_18_Conditional_0_Template_core_send_message_form_onSubmit_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.sendMessage($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("sendDisabled", ctx_r1.sending)("message", ctx_r1.newMessage)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 3, "addon.messages.newmessage"));
  }
}
function AddonModChatChatPage_Conditional_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModChatChatPage_Conditional_18_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r8);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.reconnect());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.login.reconnect"), " ");
  }
}
function AddonModChatChatPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](0, AddonModChatChatPage_Conditional_18_Conditional_0_Template, 2, 5, "core-send-message-form", 28)(1, AddonModChatChatPage_Conditional_18_Conditional_1_Template, 3, 3, "ion-button", 29);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.polling ? 0 : 1);
  }
}
/**
 * Page that displays a chat session.
 */
class AddonModChatChatPage {
  constructor() {
    this.content = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonContent);
    this.sendMessageForm = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_send_message_form_send_message_form__WEBPACK_IMPORTED_MODULE_2__.CoreSendMessageFormComponent, ...(ngDevMode ? [{
      debugName: "sendMessageForm"
    }] : []));
    this.loaded = false;
    this.title = '';
    this.messages = [];
    this.isOnline = _services_network__WEBPACK_IMPORTED_MODULE_4__.CoreNetwork.onlineSignal;
    this.sending = false;
    this.lastTime = 0;
    this.oldContentHeight = 0;
    this.viewDestroyed = false;
    this.pollingRunning = false;
    this.users = [];
    this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteUserId();
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_12__.CoreTime.once(() => {
      _services_analytics__WEBPACK_IMPORTED_MODULE_13__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_13__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'mod_chat_get_chat_latest_messages',
        name: this.title,
        data: {
          chatid: this.chatId,
          category: 'chat'
        },
        url: `/mod/chat/gui_ajax/index.php?id=${this.chatId}`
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
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        _this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRequiredRouteNumberParam('cmId');
        _this.chatId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRequiredRouteNumberParam('chatId');
        _this.title = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRouteParam('title') || '';
        yield _this.loginUser();
        yield _this.fetchMessages();
        _this.startPolling();
        _this.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_chat.errorwhileconnecting')
        });
        _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.back();
      } finally {
        _this.loaded = true;
      }
    })();
  }
  /**
   * Runs when the page has fully entered and is now the active page.
   * This event will fire, whether it was the first load or a cached page.
   */
  ionViewDidEnter() {
    this.startPolling();
  }
  /**
   * Runs when the page is about to leave and no longer be the active page.
   */
  ionViewWillLeave() {
    _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.ACTIVITY_DATA_SENT, {
      module: 'chat'
    });
    this.stopPolling();
  }
  /**
   * Convenience function to login the user.
   *
   * @returns Promise resolved when done.
   */
  loginUser() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.sessionId = yield _services_chat__WEBPACK_IMPORTED_MODULE_10__.AddonModChat.loginUser(_this2.chatId);
    })();
  }
  /**
   * Convenience function to fetch chat messages.
   *
   * @returns Promise resolved when done.
   */
  fetchMessages() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const messagesInfo = yield _services_chat__WEBPACK_IMPORTED_MODULE_10__.AddonModChat.getLatestMessages(_this3.sessionId, _this3.lastTime);
      _this3.lastTime = messagesInfo.chatnewlasttime || 0;
      const messages = yield _services_chat__WEBPACK_IMPORTED_MODULE_10__.AddonModChat.getMessagesUserData(messagesInfo.messages, _this3.courseId);
      if (!messages.length) {
        // No messages yet, nothing else to do.
        return;
      }
      const previousLength = _this3.messages.length;
      _this3.messages = _this3.messages.concat(messages);
      // Calculate which messages need to display the date or user data.
      for (let index = previousLength; index < _this3.messages.length; index++) {
        const prevMessage = index > 0 ? _this3.messages[index - 1] : undefined;
        _this3.messages[index] = _services_chat_helper__WEBPACK_IMPORTED_MODULE_11__.AddonModChatHelper.formatMessage(_this3.currentUserId, _this3.messages[index], prevMessage);
        const message = _this3.messages[index];
        if (message.beep && message.beep !== _this3.currentUserId) {
          _this3.loadMessageBeepWho(message);
        }
      }
      _this3.messages[_this3.messages.length - 1].showTail = true;
      // New messages or beeps, scroll to bottom.
      _this3.scrollToBottom();
    })();
  }
  loadMessageBeepWho(message) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      message.beepWho = yield _this4.getUserFullname(message.beep);
    })();
  }
  /**
   * Display the chat users modal.
   */
  showChatUsers() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModChatUsersModalComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_chat_components_users-modal_users-modal_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../../components/users-modal/users-modal */ 35712));
      // Create the toc modal.
      const modalData = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_16__.CoreModals.openSideModal({
        component: AddonModChatUsersModalComponent,
        componentProps: {
          sessionId: _this5.sessionId,
          cmId: _this5.cmId
        }
      });
      if (modalData) {
        if (modalData.talkTo) {
          _this5.newMessage = `To ${modalData.talkTo}: ${_this5.sendMessageForm()?.message() ?? ''}`;
        }
        if (modalData.beepTo) {
          _this5.sendMessage('', modalData.beepTo);
        }
        _this5.users = modalData.users;
      }
    })();
  }
  /**
   * Get the user fullname for a beep.
   *
   * @param id User Id before parsing.
   * @returns User fullname.
   */
  getUserFullname(id) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const idNumber = Number(id);
      if (isNaN(idNumber)) {
        return String(id);
      }
      const user = _this6.users.find(user => user.id == idNumber);
      if (user) {
        return user.fullname;
      }
      try {
        const data = yield _services_chat__WEBPACK_IMPORTED_MODULE_10__.AddonModChat.getChatUsers(_this6.sessionId, {
          cmId: _this6.cmId
        });
        _this6.users = data.users;
        const user = _this6.users.find(user => user.id == idNumber);
        if (user) {
          return user.fullname;
        }
        return String(id);
      } catch {
        // Ignore errors.
        return String(id);
      }
    })();
  }
  /**
   * Start the polling to get chat messages periodically.
   */
  startPolling() {
    // We already have the polling in place.
    if (this.polling) {
      return;
    }
    // Start polling.
    this.polling = window.setInterval(() => {
      _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(this.fetchMessagesInterval());
    }, AddonModChatChatPage.POLL_INTERVAL);
  }
  /**
   * Stop polling for messages.
   */
  stopPolling() {
    clearInterval(this.polling);
    this.polling = undefined;
  }
  /**
   * Convenience function to be called every certain time to fetch chat messages.
   *
   * @returns Promise resolved when done.
   */
  fetchMessagesInterval() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.isOnline || _this7.pollingRunning) {
        // Obviously we cannot check for new messages when the app is offline.
        return;
      }
      _this7.pollingRunning = true;
      try {
        yield _this7.fetchMessages();
      } catch {
        try {
          // Try to login, it might have failed because the session expired.
          yield _this7.loginUser();
          yield _this7.fetchMessages();
        } catch (error) {
          // Fail again. Stop polling if needed.
          _this7.stopPolling();
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_chat.errorwhileretrievingmessages')
          });
          throw error;
        }
      } finally {
        _this7.pollingRunning = false;
      }
    })();
  }
  /**
   * Send a message to the chat.
   *
   * @param text Text of the nessage.
   * @param beep ID of the user to beep.
   */
  sendMessage(_x) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (text, beep = 0) {
      if (!_this8.isOnline) {
        // Silent error, the view should prevent this.
        return;
      } else if (beep === 0 && !text.trim()) {
        // Silent error.
        return;
      }
      _this8.sending = true;
      try {
        yield _services_chat__WEBPACK_IMPORTED_MODULE_10__.AddonModChat.sendMessage(_this8.sessionId, text, beep);
        // Update messages to show the sent message.
        _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(_this8.fetchMessagesInterval());
      } catch (error) {
        // Only close the keyboard if an error happens, we want the user to be able to send multiple
        // messages without the keyboard being closed.
        _static_keyboard__WEBPACK_IMPORTED_MODULE_14__.CoreKeyboard.close();
        _this8.newMessage = text;
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_chat.errorwhilesendingmessage')
        });
      } finally {
        _this8.sending = false;
      }
    }).apply(this, arguments);
  }
  /**
   * Try to reconnect.
   *
   * @returns Promise resolved when done.
   */
  reconnect() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_17__.CoreLoadings.show();
      try {
        // Call startPolling would take a while for the first execution, so we'll execute it manually to check if it works now.
        yield _this9.fetchMessagesInterval();
        // It works, start the polling again.
        _this9.startPolling();
      } catch {
        // Ignore errors.
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Scroll bottom when render has finished.
   */
  scrollToBottom() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Need a timeout to leave time to the view to be rendered.
      yield _static_wait__WEBPACK_IMPORTED_MODULE_15__.CoreWait.nextTick();
      if (!_this0.viewDestroyed) {
        _this0.content().scrollToBottom();
      }
    })();
  }
  /**
   * Check if we can leave the page or not.
   *
   * @returns Resolved with true if we can leave it, rejected if not.
   */
  canLeave() {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this1.messages.some(message => !message.special)) {
        return true;
      }
      // Modified, confirm user wants to go back.
      yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.confirm(_singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_chat.confirmloss'));
      return true;
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.stopPolling();
    this.viewDestroyed = true;
  }
  static #_ = (() => _staticBlock = () => (this.POLL_INTERVAL = 4000, this.ɵfac = function AddonModChatChatPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModChatChatPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵdefineComponent"]({
    type: AddonModChatChatPage,
    selectors: [["page-addon-mod-chat-chat"]],
    viewQuery: function AddonModChatChatPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵviewQuerySignal"](ctx.content, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonContent, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵviewQuerySignal"](ctx.sendMessageForm, _components_send_message_form_send_message_form__WEBPACK_IMPORTED_MODULE_2__.CoreSendMessageFormComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵqueryAdvance"](2);
      }
    },
    decls: 19,
    vars: 12,
    consts: [["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], ["fill", "clear", 3, "ariaLabel"], [3, "hideUntil"], ["aria-live", "polite", 1, "addon-messages-discussion-container"], [4, "ngFor", "ngForOf"], ["icon", "far-comments", 3, "message"], [1, "footer-adjustable"], [3, "color"], [1, "ion-text-center"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-users", "slot", "icon-only", "aria-hidden", "true"], [1, "ion-text-center", "addon-messages-date"], [1, "ion-text-center", "addon-mod_chat-notice"], ["contextLevel", "module", 3, "message", "user", "text", "time", "instanceId", "courseId"], ["color", "success", 1, "ion-text-wrap"], ["color", "danger", 1, "ion-text-wrap"], ["color", "primary", 1, "ion-text-wrap"], ["color", "light", 1, "ion-text-wrap"], ["color", "info", 1, "ion-text-wrap"], ["name", "fas-right-to-bracket", "aria-hidden", "true"], ["name", "fas-right-from-bracket", "aria-hidden", "true"], ["name", "fas-bell", "aria-hidden", "true"], ["name", "fas-asterisk", "aria-hidden", "true"], ["contextLevel", "module", 3, "afterRender", "text", "contextInstanceId", "courseId"], ["contextLevel", "module", 3, "afterRender", "message", "user", "text", "time", "instanceId", "courseId"], [3, "sendDisabled", "message", "placeholder"], ["expand", "block", "fill", "outline"], [3, "onSubmit", "sendDisabled", "message", "placeholder"], ["expand", "block", "fill", "outline", 3, "click"]],
    template: function AddonModChatChatPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](7, "core-format-text", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](8, "ion-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](9, AddonModChatChatPage_Conditional_9_Template, 3, 3, "ion-button", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](10, "ion-content")(11, "core-loading", 5)(12, "ion-list", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](13, AddonModChatChatPage_ng_container_13_Template, 4, 3, "ng-container", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](14, AddonModChatChatPage_Conditional_14_Template, 2, 3, "core-empty-box", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](15, "ion-footer", 9)(16, "ion-toolbar", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](17, AddonModChatChatPage_Conditional_17_Template, 3, 3, "p", 11)(18, AddonModChatChatPage_Conditional_18_Template, 2, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.cmId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.loaded ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", ctx.messages);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx.messages || ctx.messages.length <= 0 ? 14 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("color", ctx.isOnline() && ctx.polling && ctx.loaded ? null : "light");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx.isOnline() ? 17 : ctx.loaded ? 18 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_19__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonFooter, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonBackButton, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_23__.CoreEmptyBoxComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_24__.CoreLoadingComponent, _core_components_message_message__WEBPACK_IMPORTED_MODULE_25__.CoreMessageComponent, _components_send_message_form_send_message_form__WEBPACK_IMPORTED_MODULE_2__.CoreSendMessageFormComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_26__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_27__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_28__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_29__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_30__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_31__.CoreFormatDatePipe],
    styles: [".ios[_nghost-%COMP%]   ion-footer[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]:last-child, .ios   [_nghost-%COMP%]   ion-footer[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]:last-child {\n  padding-bottom: 4px;\n  min-height: 0px;\n}\n\nion-content[_ngcontent-%COMP%] {\n  --content-background: var(--background-alternative);\n  --background: var(--content-background);\n}\nion-content[_ngcontent-%COMP%]::part(scroll) {\n  padding-bottom: 0px !important;\n}\nion-content[_ngcontent-%COMP%]   core-empty-box[_ngcontent-%COMP%] {\n  --core-empty-box-icon-color: var(--dark);\n}\n\n.addon-messages-discussion-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding-bottom: 16px !important;\n  background: var(--content-background);\n}\n\n.addon-messages-date[_ngcontent-%COMP%] {\n  font-weight: normal;\n  font-size: 0.9rem;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9jb21wb25lbnRzL2Rpc2N1c3Npb24uc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUNJLG1CQUFBO0VBQ0EsZUFBQTtBQUFSOztBQUlBO0VBQ0ksbURBQUE7RUFDQSx1Q0FBQTtBQURKO0FBR0k7RUFDSSw4QkFBQTtBQURSO0FBSUk7RUFDSSx3Q0FBQTtBQUZSOztBQU1BO0VBQ0ksYUFBQTtFQUNBLHNCQUFBO0VBQ0EsK0JBQUE7RUFDQSxxQ0FBQTtBQUhKOztBQU1BO0VBQ0ksbUJBQUE7RUFDQSxpQkFBQTtBQUhKIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3QtY29udGV4dCguaW9zKSB7XG4gICAgaW9uLWZvb3RlciAudG9vbGJhcjpsYXN0LWNoaWxkIHtcbiAgICAgICAgcGFkZGluZy1ib3R0b206IDRweDtcbiAgICAgICAgbWluLWhlaWdodDogMHB4O1xuICAgIH1cbn1cblxuaW9uLWNvbnRlbnQge1xuICAgIC0tY29udGVudC1iYWNrZ3JvdW5kOiB2YXIoLS1iYWNrZ3JvdW5kLWFsdGVybmF0aXZlKTtcbiAgICAtLWJhY2tncm91bmQ6IHZhcigtLWNvbnRlbnQtYmFja2dyb3VuZCk7XG5cbiAgICAmOjpwYXJ0KHNjcm9sbCkge1xuICAgICAgICBwYWRkaW5nLWJvdHRvbTogMHB4ICFpbXBvcnRhbnQ7XG4gICAgfVxuXG4gICAgY29yZS1lbXB0eS1ib3gge1xuICAgICAgICAtLWNvcmUtZW1wdHktYm94LWljb24tY29sb3I6IHZhcigtLWRhcmspO1xuICAgIH1cbn1cblxuLmFkZG9uLW1lc3NhZ2VzLWRpc2N1c3Npb24tY29udGFpbmVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgcGFkZGluZy1ib3R0b206IDE2cHggIWltcG9ydGFudDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jb250ZW50LWJhY2tncm91bmQpO1xufVxuXG4uYWRkb24tbWVzc2FnZXMtZGF0ZSB7XG4gICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgICBmb250LXNpemU6IDAuOXJlbTtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */", "[_nghost-%COMP%]   .addon-mod_chat-notice[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  margin-bottom: 8px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2NoYXQvcGFnZXMvY2hhdC9jaGF0LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0k7RUFDSSxlQUFBO0VBQ0Esa0JBQUE7QUFBUiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICAuYWRkb24tbW9kX2NoYXQtbm90aWNlIHtcbiAgICAgICAgbWFyZ2luLXRvcDogOHB4O1xuICAgICAgICBtYXJnaW4tYm90dG9tOiA4cHg7XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_chat_pages_chat_chat_ts.js.map