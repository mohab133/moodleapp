"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_bigbluebuttonbn_components_index_index_ts"],{

/***/ 10524
/*!******************************************************************!*\
  !*** ./src/addons/mod/bigbluebuttonbn/components/index/index.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModBBBIndexComponent: () => (/* binding */ AddonModBBBIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/classes/main-activity-component */ 69006);
/* harmony import */ var _services_app__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/app */ 36358);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_array__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/array */ 16406);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/bigbluebuttonbn */ 47101);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../constants */ 91767);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _core_utils_create_html_element__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @/core/utils/create-html-element */ 35161);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_opener__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @static/opener */ 70584);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_files_files__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/components/files/files */ 31498);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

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






































const _forTrack0 = ($index, $item) => $item.timestamp || $index;
const _forTrack1 = ($index, $item) => $item.label;
const _forTrack2 = ($index, $item) => $item.url;
function AddonModBBBIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-button", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("click", function AddonModBBBIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](2, "ion-icon", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModBBBIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("action", function AddonModBBBIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModBBBIndexComponent_Conditional_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](4, 1, "addon.mod_bigbluebuttonbn.view_message_conference_room_ready"));
  }
}
function AddonModBBBIndexComponent_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-alert-card", 10);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
    const info_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("message", info_r5.statusmessage);
  }
}
function AddonModBBBIndexComponent_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-alert-card", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "addon.mod_bigbluebuttonbn.moderatorhasjoinedlong"));
  }
}
function AddonModBBBIndexComponent_Conditional_9_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](5, "p", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](7, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](3);
    const info_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](4, 2, "addon.mod_bigbluebuttonbn.view_message_session_started_at"));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind2"](7, 4, info_r5.startedat * 1000, "strftimetime"));
  }
}
function AddonModBBBIndexComponent_Conditional_9_Conditional_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](2, 1, "addon.mod_bigbluebuttonbn.view_message_moderators"), " ");
  }
}
function AddonModBBBIndexComponent_Conditional_9_Conditional_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](2, 1, "addon.mod_bigbluebuttonbn.view_message_moderator"), " ");
  }
}
function AddonModBBBIndexComponent_Conditional_9_Conditional_3_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](2, 1, "addon.mod_bigbluebuttonbn.view_message_viewers"), " ");
  }
}
function AddonModBBBIndexComponent_Conditional_9_Conditional_3_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](2, 1, "addon.mod_bigbluebuttonbn.view_message_viewer"), " ");
  }
}
function AddonModBBBIndexComponent_Conditional_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](5, AddonModBBBIndexComponent_Conditional_9_Conditional_3_Conditional_5_Template, 8, 7, "ion-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](6, "ion-item", 9)(7, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](8, AddonModBBBIndexComponent_Conditional_9_Conditional_3_Conditional_8_Template, 3, 3, "p", 12)(9, AddonModBBBIndexComponent_Conditional_9_Conditional_3_Conditional_9_Template, 3, 3, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](10, "p", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](12, "ion-item", 9)(13, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](14, AddonModBBBIndexComponent_Conditional_9_Conditional_3_Conditional_14_Template, 3, 3, "p", 12)(15, AddonModBBBIndexComponent_Conditional_9_Conditional_3_Conditional_15_Template, 3, 3, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](16, "p", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
    const info_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](4, 6, "addon.mod_bigbluebuttonbn.view_message_conference_in_progress"));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](info_r5.startedat ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](info_r5.moderatorplural ? 8 : 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](info_r5.moderatorcount);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](info_r5.participantplural ? 14 : 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](info_r5.participantcount);
  }
}
function AddonModBBBIndexComponent_Conditional_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](5, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](6, "core-files", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
    const info_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](4, 5, "addon.mod_bigbluebuttonbn.view_section_title_presentation"));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("files", info_r5.presentations)("component", ctx_r2.component)("componentId", ctx_r2.module.id)("alwaysDownload", true);
  }
}
function AddonModBBBIndexComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](0, AddonModBBBIndexComponent_Conditional_9_Conditional_0_Template, 5, 3, "ion-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](1, AddonModBBBIndexComponent_Conditional_9_Conditional_1_Template, 1, 1, "core-alert-card", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](2, AddonModBBBIndexComponent_Conditional_9_Conditional_2_Template, 2, 3, "core-alert-card", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](3, AddonModBBBIndexComponent_Conditional_9_Conditional_3_Template, 18, 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](4, AddonModBBBIndexComponent_Conditional_9_Conditional_4_Template, 7, 7, "ion-item", 9);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
    const info_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](info_r5.canjoin && !info_r5.statusrunning ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](!info_r5.canjoin ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx_r2.moderatorHasJoined() ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](info_r5.statusrunning ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](info_r5.showpresentations && info_r5.presentations.length ? 4 : -1);
  }
}
function AddonModBBBIndexComponent_Conditional_10_For_6_Conditional_7_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("click", function AddonModBBBIndexComponent_Conditional_10_For_6_Conditional_7_For_6_Template_ion_item_click_0_listener($event) {
      const playback_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r8).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.openPlayback($event, playback_r9));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](4, "ion-icon", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const playback_r9 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](playback_r9.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("name", playback_r9.icon);
  }
}
function AddonModBBBIndexComponent_Conditional_10_For_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "div", 18)(1, "ion-item", 19)(2, "ion-label")(3, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeaterCreate"](5, AddonModBBBIndexComponent_Conditional_10_For_6_Conditional_7_For_6_Template, 5, 3, "ion-item", 20, _forTrack2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const recording_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](recording_r7.playbackLabel);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeater"](recording_r7.playbacks);
  }
}
function AddonModBBBIndexComponent_Conditional_10_For_6_For_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](1, "core-format-text", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const data_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("text", data_r10.value)("component", ctx_r2.component)("componentId", ctx_r2.module.id)("contextInstanceId", ctx_r2.module.id)("courseId", ctx_r2.module.course);
  }
}
function AddonModBBBIndexComponent_Conditional_10_For_6_For_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const data_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](data_r10.value);
  }
}
function AddonModBBBIndexComponent_Conditional_10_For_6_For_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](4, AddonModBBBIndexComponent_Conditional_10_For_6_For_9_Conditional_4_Template, 2, 5, "p")(5, AddonModBBBIndexComponent_Conditional_10_For_6_For_9_Conditional_5_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const data_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](data_r10.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](data_r10.allowHTML ? 4 : 5);
  }
}
function AddonModBBBIndexComponent_Conditional_10_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("click", function AddonModBBBIndexComponent_Conditional_10_For_6_Template_ion_item_click_0_listener() {
      const recording_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r6).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.toggle(recording_r7));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](2, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](3, "ion-label")(4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](6, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](7, AddonModBBBIndexComponent_Conditional_10_For_6_Conditional_7_Template, 7, 1, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeaterCreate"](8, AddonModBBBIndexComponent_Conditional_10_For_6_For_9_Template, 6, 2, "ion-item", 9, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const recording_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵattribute"]("aria-expanded", recording_r7.expanded)("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 8, recording_r7.expanded ? "core.collapse" : "core.expand"));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵclassProp"]("expandable-status-icon-expanded", recording_r7.expanded);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](recording_r7.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("hidden", !recording_r7.expanded);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](recording_r7.playbacks.length ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeater"](recording_r7.details);
  }
}
function AddonModBBBIndexComponent_Conditional_10_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-empty-box", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "addon.mod_bigbluebuttonbn.view_message_norecordings"));
  }
}
function AddonModBBBIndexComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeaterCreate"](5, AddonModBBBIndexComponent_Conditional_10_For_6_Template, 10, 10, null, null, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](7, AddonModBBBIndexComponent_Conditional_10_Conditional_7_Template, 2, 3, "core-empty-box", 14);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
    const recordingList_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](4, 2, "addon.mod_bigbluebuttonbn.view_section_title_recordings"));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeater"](recordingList_r11);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](!recordingList_r11.length ? 7 : -1);
  }
}
function AddonModBBBIndexComponent_Conditional_11_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](2, "ion-spinner", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("disabled", true)("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 2, "core.loading"));
  }
}
function AddonModBBBIndexComponent_Conditional_11_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("click", function AddonModBBBIndexComponent_Conditional_11_Conditional_1_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r12);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.refreshWaitingMeetingInfo());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](1, "ion-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](3, 1, "core.refresh"), " ");
  }
}
function AddonModBBBIndexComponent_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](1, AddonModBBBIndexComponent_Conditional_11_Conditional_1_Conditional_1_Template, 3, 4, "ion-button", 26)(2, AddonModBBBIndexComponent_Conditional_11_Conditional_1_Conditional_2_Template, 4, 3, "ion-button", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](3, "ion-button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx_r2.isRefreshingMeetingInfo() ? 1 : 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("disabled", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](5, 3, "addon.mod_bigbluebuttonbn.view_conference_action_join"), " ");
  }
}
function AddonModBBBIndexComponent_Conditional_11_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("click", function AddonModBBBIndexComponent_Conditional_11_Conditional_2_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.endMeeting());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](2, 1, "addon.mod_bigbluebuttonbn.view_conference_action_end"), " ");
  }
}
function AddonModBBBIndexComponent_Conditional_11_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("click", function AddonModBBBIndexComponent_Conditional_11_Conditional_2_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r14);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.joinRoom());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](2, 1, "addon.mod_bigbluebuttonbn.view_conference_action_join"), " ");
  }
}
function AddonModBBBIndexComponent_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](1, AddonModBBBIndexComponent_Conditional_11_Conditional_2_Conditional_1_Template, 3, 3, "ion-button", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](2, AddonModBBBIndexComponent_Conditional_11_Conditional_2_Conditional_2_Template, 3, 3, "ion-button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
    const info_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](info_r5.statusrunning && info_r5.ismoderator ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](info_r5.canjoin ? 2 : -1);
  }
}
function AddonModBBBIndexComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](1, AddonModBBBIndexComponent_Conditional_11_Conditional_1_Template, 6, 5, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](2, AddonModBBBIndexComponent_Conditional_11_Conditional_2_Template, 3, 2, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](3, "core-course-module-navigation", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
    const info_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx_r2.showRoom() && info_r5 && info_r5.usermustwaittojoin === true && !info_r5.canjoin && !ctx_r2.userLimitReached() ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](info_r5 && ctx_r2.showRoom() && (info_r5.canjoin || info_r5.statusrunning && info_r5.ismoderator) ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("courseId", ctx_r2.courseId)("currentModuleId", ctx_r2.module.id);
  }
}
/**
 * Component that displays a Big Blue Button activity.
 */
class AddonModBBBIndexComponent extends _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_4__.CoreCourseModuleMainActivityComponent {
  constructor() {
    super(...arguments);
    this.component = _constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_BBB_COMPONENT_LEGACY;
    this.pluginName = _constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_BBB_MODNAME;
    this.bbb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "bbb"
    }] : []));
    this.groupInfo = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "groupInfo"
    }] : []));
    this.groupId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(0, ...(ngDevMode ? [{
      debugName: "groupId"
    }] : []));
    this.meetingInfo = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "meetingInfo"
    }] : []));
    this.recordings = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "recordings"
    }] : []));
    this.isRefreshingMeetingInfo = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "isRefreshingMeetingInfo"
    }] : []));
    this.moderatorHasJoined = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "moderatorHasJoined"
    }] : []));
    this.showRoom = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const meetingInfo = this.meetingInfo();
      return !!meetingInfo && (!meetingInfo.features || !!meetingInfo.features.showroom);
    }, ...(ngDevMode ? [{
      debugName: "showRoom"
    }] : []));
    this.showRecordings = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const meetingInfo = this.meetingInfo();
      return !!meetingInfo && (!meetingInfo.features || !!meetingInfo.features.showrecordings);
    }, ...(ngDevMode ? [{
      debugName: "showRecordings"
    }] : []));
    this.userLimitReached = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const meetingInfo = this.meetingInfo();
      return !!meetingInfo && !!meetingInfo.statusrunning && meetingInfo.userlimit > 0 && (meetingInfo.participantcount || 0) + (meetingInfo.moderatorcount || 0) >= meetingInfo.userlimit;
    }, ...(ngDevMode ? [{
      debugName: "userLimitReached"
    }] : []));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _superprop_getNgOnInit().call(_this);
      yield _this.loadContent();
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.moderatorHasJoined.set(false);
      const bbb = yield _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.getBBB(_this2.courseId, _this2.module.id);
      _this2.bbb.set(bbb);
      _this2.description = bbb.intro;
      _this2.dataRetrieved.emit(bbb);
      const groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_6__.CoreGroups.getActivityGroupInfo(_this2.module.id, false);
      _this2.groupInfo.set(groupInfo);
      _this2.groupId.set(_services_groups__WEBPACK_IMPORTED_MODULE_6__.CoreGroups.validateGroupId(_this2.groupId(), groupInfo));
      if (groupInfo.separateGroups && !groupInfo.groups.length) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_3__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_bigbluebuttonbn.view_nojoin'));
      }
      yield _this2.fetchMeetingInfo();
      yield _this2.fetchRecordings();
    })();
  }
  /**
   * Get meeting info.
   *
   * @param updateCache Whether to update info cached data (in server).
   * @returns Promise resolved when done.
   */
  fetchMeetingInfo(updateCache) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const bbb = _this3.bbb();
      if (!bbb) {
        return;
      }
      try {
        const meetingInfo = yield _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.getMeetingInfo(bbb.id, _this3.groupId(), {
          cmId: _this3.module.id,
          updateCache
        });
        _this3.setStatusMessage(meetingInfo);
        // If the module doesn't include activity dates, populate them from meetingInfo.
        // As of LMS v5.1.0, these dates are normally provided by the module.
        if (_this3.module && (!_this3.module.dates || !_this3.module.dates.length)) {
          const site = _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSite();
          if (site && !site.isVersionGreaterEqualThan('5.1')) {
            const dates = [];
            const now = _static_time__WEBPACK_IMPORTED_MODULE_9__.CoreTime.timestamp();
            if (meetingInfo.openingtime) {
              const openLabelId = meetingInfo.openingtime > now ? 'activitydate:opens' : 'activitydate:opened';
              dates.push({
                dataid: 'timeopen',
                label: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant(`core.course.${openLabelId}`),
                timestamp: meetingInfo.openingtime
              });
            }
            if (meetingInfo.closingtime) {
              const closeLabelId = meetingInfo.closingtime > now ? 'activitydate:closes' : 'activitydate:closed';
              dates.push({
                dataid: 'timeclose',
                label: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant(`core.course.${closeLabelId}`),
                timestamp: meetingInfo.closingtime
              });
            }
            if (dates.length) {
              _this3.module.dates = dates;
            }
          }
        }
        _this3.meetingInfo.set(meetingInfo);
      } catch (error) {
        if (error && error.errorcode === 'restrictedcontextexception') {
          error.message = _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_bigbluebuttonbn.view_nojoin');
        }
        throw error;
      }
    })();
  }
  /**
   * Change the status message of the meeting info if needed.
   *
   * @param meetingInfo Meeting info to change its status message if needed.
   */
  setStatusMessage(meetingInfo) {
    // User limit wasn't calculated properly before MDL-76303 (4.0.8, 4.1.3).
    if (this.userLimitReached()) {
      meetingInfo.statusmessage = _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_bigbluebuttonbn.userlimitreached');
      return;
    }
    // Wait for moderator has more priority than open/close dates, when it shouldn't. See MDL-88273.
    // Calculate the right status message.
    if (meetingInfo.openingtime && meetingInfo.openingtime > _static_time__WEBPACK_IMPORTED_MODULE_9__.CoreTime.timestamp()) {
      meetingInfo.statusmessage = _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_bigbluebuttonbn.view_message_conference_not_started');
      meetingInfo.usermustwaittojoin = false;
      return;
    }
    if (meetingInfo.closingtime && meetingInfo.closingtime < _static_time__WEBPACK_IMPORTED_MODULE_9__.CoreTime.timestamp()) {
      meetingInfo.statusmessage = _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_bigbluebuttonbn.view_message_conference_has_ended');
      meetingInfo.usermustwaittojoin = false;
      return;
    }
  }
  /**
   * Get recordings.
   *
   * @returns Promise resolved when done.
   */
  fetchRecordings() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const bbb = _this4.bbb();
      if (!bbb || !_this4.showRecordings()) {
        return;
      }
      const recordingsTable = yield _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.getRecordings(bbb.id, _this4.groupId(), {
        cmId: _this4.module.id
      });
      const columns = _static_array__WEBPACK_IMPORTED_MODULE_10__.CoreArray.toObject(recordingsTable.columns, 'key');
      const recordings = recordingsTable.parsedData.map(recordingData => {
        const details = [];
        const playbacksEl = (0,_core_utils_create_html_element__WEBPACK_IMPORTED_MODULE_15__.convertTextToHTMLElement)(String(recordingData.playback));
        const playbacks = Array.from(playbacksEl.querySelectorAll('a')).map(playbackAnchor => ({
          name: playbackAnchor.textContent ?? '',
          url: playbackAnchor.href,
          icon: _this4.getPlaybackIcon(playbackAnchor)
        }));
        Object.entries(recordingData).forEach(([key, value]) => {
          const columnData = columns[key];
          if (!columnData || value === '' || key === 'actionbar' || key === 'playback') {
            return;
          }
          if (columnData.formatter === 'customDate' && !isNaN(Number(value))) {
            value = _static_time__WEBPACK_IMPORTED_MODULE_9__.CoreTime.userDate(Number(value), 'core.strftimedaydate');
          } else if (columnData.allowHTML && typeof value === 'string') {
            // If the HTML is empty, don't display it.
            const valueElement = (0,_core_utils_create_html_element__WEBPACK_IMPORTED_MODULE_15__.convertTextToHTMLElement)(value);
            if (!valueElement.querySelector('img') && (valueElement.textContent ?? '').trim() === '') {
              return;
            }
            // Treat "quick edit" buttons, they aren't supported in the app.
            const quickEditLink = valueElement.querySelector('.quickeditlink');
            if (quickEditLink) {
              // The first span in quick edit link contains the actual HTML, use it.
              value = (quickEditLink.querySelector('span')?.innerHTML ?? '').trim();
            }
          }
          details.push({
            label: columnData.label,
            value: String(value),
            allowHTML: !!columnData.allowHTML
          });
        });
        return {
          name: _static_text__WEBPACK_IMPORTED_MODULE_8__.CoreText.cleanTags(String(recordingData.recording), {
            singleLine: true
          }),
          playbackLabel: columns.playback.label,
          playbacks,
          details,
          expanded: false,
          timestamp: recordingData.date ? Number(recordingData.date) : undefined
        };
      });
      _this4.recordings.set(recordings);
    })();
  }
  /**
   * Get the playback icon.
   *
   * @param playbackAnchor Anchor element.
   * @returns Icon name.
   */
  getPlaybackIcon(playbackAnchor) {
    const type = playbackAnchor.dataset.target;
    switch (type) {
      case _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBBRecordingPlaybackTypes.NOTES:
        return 'far-file-lines';
      case _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBBRecordingPlaybackTypes.PODCAST:
        return 'fas-microphone-lines';
      case _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBBRecordingPlaybackTypes.SCREENSHARE:
        return 'fas-display';
      case _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBBRecordingPlaybackTypes.STATISTICS:
        return 'fas-chart-line';
      case _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBBRecordingPlaybackTypes.VIDEO:
        return 'fas-video';
      case _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBBRecordingPlaybackTypes.PRESENTATION:
      default:
        return 'fas-circle-play';
    }
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const bbb = _this5.bbb();
      if (!bbb) {
        return; // Shouldn't happen.
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_16__.CorePromiseUtils.ignoreErrors(_services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.logView(bbb.id));
      _this5.analyticsLogEvent('mod_bigbluebuttonbn_view_bigbluebuttonbn');
    })();
  }
  /**
   * Update meeting info.
   *
   * @param updateCache Whether to update info cached data (in server).
   * @returns Promise resolved when done.
   */
  updateMeetingInfo(updateCache) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const bbb = _this6.bbb();
      if (!bbb) {
        return;
      }
      _this6.showLoading = true;
      try {
        yield _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.invalidateAllGroupsMeetingInfo(bbb.id);
        yield _this6.fetchMeetingInfo(updateCache);
      } finally {
        _this6.showLoading = false;
      }
    })();
  }
  /**
   * Refresh meeting info while in "waiting for moderator" state.
   */
  refreshWaitingMeetingInfo() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const bbb = _this7.bbb();
      if (!bbb || _this7.isRefreshingMeetingInfo()) {
        return;
      }
      _this7.isRefreshingMeetingInfo.set(true);
      try {
        yield _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.invalidateAllGroupsMeetingInfo(bbb.id);
        yield _this7.fetchMeetingInfo(false);
        const meetingInfo = _this7.meetingInfo();
        if (!meetingInfo) {
          return;
        }
        if (meetingInfo.canjoin) {
          yield _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_19__.CoreToasts.show({
            message: 'addon.mod_bigbluebuttonbn.moderatorhasjoinedshort',
            translateMessage: true,
            duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_19__.ToastDuration.LONG
          });
          _this7.moderatorHasJoined.set(true);
        } else if (!_this7.userLimitReached()) {
          yield _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_19__.CoreToasts.show({
            message: 'addon.mod_bigbluebuttonbn.stillwaitingformoderator',
            translateMessage: true,
            duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_19__.ToastDuration.LONG
          });
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error);
      } finally {
        _this7.isRefreshingMeetingInfo.set(false);
      }
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.invalidateBBBs(_this8.courseId));
      promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_6__.CoreGroups.invalidateActivityGroupInfo(_this8.module.id));
      const bbb = _this8.bbb();
      if (bbb) {
        promises.push(_services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.invalidateAllGroupsMeetingInfo(bbb.id));
        promises.push(_services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.invalidateAllGroupsRecordings(bbb.id));
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * Group changed, reload some data.
   *
   * @returns Promise resolved when done.
   */
  groupChanged() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this9.showLoading = true;
      try {
        yield _this9.fetchMeetingInfo();
        yield _this9.fetchRecordings();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error);
      } finally {
        _this9.showLoading = false;
      }
    })();
  }
  /**
   * Join the room.
   *
   * @returns Promise resolved when done.
   */
  joinRoom() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_14__.CoreLoadings.show();
      try {
        const joinUrl = yield _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.getJoinUrl(_this0.module.id, _this0.groupId());
        yield _static_opener__WEBPACK_IMPORTED_MODULE_17__.CoreOpener.openInBrowser(joinUrl, {
          showBrowserWarning: false
        });
        // Leave some time for the room to load.
        yield _services_app__WEBPACK_IMPORTED_MODULE_5__.CoreApp.waitForResume(10000);
        _this0.updateMeetingInfo(true);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error);
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * End the meeting.
   *
   * @returns Promise resolved when done.
   */
  endMeeting() {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const bbb = _this1.bbb();
      if (!bbb) {
        return;
      }
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.confirm(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_bigbluebuttonbn.end_session_confirm'), {
          header: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_bigbluebuttonbn.end_session_confirm_title'),
          okText: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.yes')
        });
      } catch {
        // User canceled.
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_14__.CoreLoadings.show();
      try {
        yield _services_bigbluebuttonbn__WEBPACK_IMPORTED_MODULE_12__.AddonModBBB.endMeeting(bbb.id, _this1.groupId());
        _this1.updateMeetingInfo();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error);
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Toogle the visibility of a recording (expand/collapse).
   *
   * @param recording Recording.
   */
  toggle(recording) {
    this.recordings.update(recordings => recordings?.map(r => r === recording ? {
      ...r,
      expanded: !r.expanded
    } : r));
  }
  /**
   * Open a recording playback.
   *
   * @param event Click event.
   * @param playback Playback.
   */
  openPlayback(event, playback) {
    event.preventDefault();
    event.stopPropagation();
    let url = playback.url;
    if (!url.match(/[&?]group=/)) {
      url = _static_url__WEBPACK_IMPORTED_MODULE_23__.CoreUrl.addParamsToUrl(url, {
        group: String(this.groupId())
      });
    }
    _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSite()?.openInBrowserWithAutoLogin(url);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModBBBIndexComponent_BaseFactory;
    return function AddonModBBBIndexComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModBBBIndexComponent_BaseFactory || (ɵAddonModBBBIndexComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetInheritedFactory"](AddonModBBBIndexComponent)))(__ngFactoryType__ || AddonModBBBIndexComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdefineComponent"]({
    type: AddonModBBBIndexComponent,
    selectors: [["addon-mod-bbb-index"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵInheritDefinitionFeature"]],
    decls: 12,
    vars: 18,
    consts: [["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId"], [3, "selectedChange", "groupInfo", "selected", "multipleGroupsMessage", "courseId"], ["collapsible-footer", "", "slot", "fixed"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], [1, "ion-text-wrap"], ["type", "warning", 3, "message"], ["type", "success", 3, "message"], [1, "item-heading"], [3, "files", "component", "componentId", "alwaysDownload"], ["icon", "far-file-video", 3, "message"], ["button", "", 1, "addon-mod_bbb-recording-title", 3, "click", "detail"], ["name", "fas-chevron-right", "flip-rtl", "", "slot", "start", "aria-hidden", "true", 1, "expandable-status-icon"], [1, "addon-mod_bbb-recording-details", 3, "hidden"], [1, "addon-mod_bbb-recording-playbacks"], [1, "ion-text-wrap", "addon-mod_bbb-recording-playback-title"], ["button", "", 1, "ion-text-wrap", "addon-mod_bbb-recording-playback-item", 3, "detail"], ["button", "", 1, "ion-text-wrap", "addon-mod_bbb-recording-playback-item", 3, "click", "detail"], ["slot", "end", "aria-hidden", "true", 3, "name"], ["contextLevel", "module", 3, "text", "component", "componentId", "contextInstanceId", "courseId"], [1, "list-item-limited-width", "adaptable-buttons-row"], [3, "courseId", "currentModuleId"], ["fill", "outline", "expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "disabled", "ariaLabel"], ["fill", "outline", "expand", "block", 1, "ion-margin", "ion-text-wrap"], ["expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "disabled"], ["aria-hidden", "true"], ["fill", "outline", "expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "click"], ["name", "fas-rotate-right", "slot", "start", "aria-hidden", "true"], ["expand", "block", 1, "ion-margin", "ion-text-wrap"], ["expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "click"]],
    template: function AddonModBBBIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](1, AddonModBBBIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 1)(2, AddonModBBBIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](3, "core-loading", 2)(4, "core-course-module-info", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("completionChanged", function AddonModBBBIndexComponent_Template_core_course_module_info_completionChanged_4_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx.onCompletionChange());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](5, "core-group-selector", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](6, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtwoWayListener"]("selectedChange", function AddonModBBBIndexComponent_Template_core_group_selector_selectedChange_5_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
          _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtwoWayBindingSet"](ctx.groupId, $event) || (ctx.groupId = $event);
          return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("selectedChange", function AddonModBBBIndexComponent_Template_core_group_selector_selectedChange_5_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx.groupChanged());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdeclareLet"](7)(8);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](9, AddonModBBBIndexComponent_Conditional_9_Template, 5, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](10, AddonModBBBIndexComponent_Conditional_10_Template, 8, 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](11, AddonModBBBIndexComponent_Conditional_11_Template, 4, 4, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("module", ctx.module)("description", ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("groupInfo", ctx.groupInfo());
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtwoWayProperty"]("selected", ctx.groupId);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("multipleGroupsMessage", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](6, 14, "addon.mod_bigbluebuttonbn.view_groups_selection_warning"))("courseId", ctx.module.course);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
        const info_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵstoreLet"](ctx.meetingInfo());
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        const recordingList_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵstoreLet"](ctx.recordings());
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](info_r15 && ctx.showRoom() ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx.showRecordings() && recordingList_r16 ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](!ctx.showLoading ? 11 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_20__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonSpinner, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_26__.CoreAlertCardComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_27__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_28__.CoreContextMenuItemComponent, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_29__.CoreEmptyBoxComponent, _core_components_files_files__WEBPACK_IMPORTED_MODULE_30__.CoreFilesComponent, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_31__.CoreGroupSelectorComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_32__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_33__.CoreNavBarButtonsComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_34__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_35__.CoreFormatTextDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_36__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_37__.CoreUpdateNonReactiveAttributesDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_21__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_22__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_38__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_39__.CoreFormatDatePipe],
    styles: ["[_nghost-%COMP%] {\n  --recording-details-background: var(--gray-100);\n  --recording-details-border: var(--gray-500);\n}\n[_nghost-%COMP%]   ion-item[_ngcontent-%COMP%]    > p[slot=end][_ngcontent-%COMP%] {\n  font-size: var(--text-size);\n}\n[_nghost-%COMP%]   core-empty-box[_ngcontent-%COMP%]     p {\n  font-size: 100%;\n}\n[_nghost-%COMP%]   .addon-mod_bbb-recording-playback-title[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n}\n[_nghost-%COMP%]   .addon-mod_bbb-recording-details[_ngcontent-%COMP%] {\n  border-top: 2px solid var(--recording-details-border);\n  border-bottom: 2px solid var(--recording-details-border);\n}\n[_nghost-%COMP%]   .addon-mod_bbb-recording-details[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%] {\n  --background: var(--recording-details-background);\n}\n\n:root.dark[_nghost-%COMP%], :root.dark   [_nghost-%COMP%] {\n  --recording-details-background: var(--gray-800);\n  --recording-details-border: var(--gray-500);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2JpZ2JsdWVidXR0b25ibi9jb21wb25lbnRzL2luZGV4L2luZGV4LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSwrQ0FBQTtFQUNBLDJDQUFBO0FBQ0o7QUFDSTtFQUNJLDJCQUFBO0FBQ1I7QUFFSTtFQUNJLGVBQUE7QUFBUjtBQUdJO0VBQ0ksZ0JBQUE7QUFEUjtBQUlJO0VBQ0kscURBQUE7RUFDQSx3REFBQTtBQUZSO0FBSVE7RUFDSSxpREFBQTtBQUZaOztBQU9BO0VBQ0ksK0NBQUE7RUFDQSwyQ0FBQTtBQUpKIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICAgIC0tcmVjb3JkaW5nLWRldGFpbHMtYmFja2dyb3VuZDogdmFyKC0tZ3JheS0xMDApO1xuICAgIC0tcmVjb3JkaW5nLWRldGFpbHMtYm9yZGVyOiB2YXIoLS1ncmF5LTUwMCk7XG5cbiAgICBpb24taXRlbSA+IHBbc2xvdD1cImVuZFwiXSB7XG4gICAgICAgIGZvbnQtc2l6ZTogdmFyKC0tdGV4dC1zaXplKTtcbiAgICB9XG5cbiAgICBjb3JlLWVtcHR5LWJveCA6Om5nLWRlZXAgcCB7XG4gICAgICAgIGZvbnQtc2l6ZTogMTAwJTtcbiAgICB9XG5cbiAgICAuYWRkb24tbW9kX2JiYi1yZWNvcmRpbmctcGxheWJhY2stdGl0bGUgaW9uLWxhYmVsIHtcbiAgICAgICAgbWFyZ2luLWJvdHRvbTogMDtcbiAgICB9XG5cbiAgICAuYWRkb24tbW9kX2JiYi1yZWNvcmRpbmctZGV0YWlscyB7XG4gICAgICAgIGJvcmRlci10b3A6IDJweCBzb2xpZCB2YXIoLS1yZWNvcmRpbmctZGV0YWlscy1ib3JkZXIpO1xuICAgICAgICBib3JkZXItYm90dG9tOiAycHggc29saWQgdmFyKC0tcmVjb3JkaW5nLWRldGFpbHMtYm9yZGVyKTtcblxuICAgICAgICBpb24taXRlbSB7XG4gICAgICAgICAgICAtLWJhY2tncm91bmQ6IHZhcigtLXJlY29yZGluZy1kZXRhaWxzLWJhY2tncm91bmQpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG46aG9zdC1jb250ZXh0KDpyb290LmRhcmspIHtcbiAgICAtLXJlY29yZGluZy1kZXRhaWxzLWJhY2tncm91bmQ6IHZhcigtLWdyYXktODAwKTtcbiAgICAtLXJlY29yZGluZy1kZXRhaWxzLWJvcmRlcjogdmFyKC0tZ3JheS01MDApO1xufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 69006
/*!*********************************************************************!*\
  !*** ./src/core/features/course/classes/main-activity-component.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleMainActivityComponent: () => (/* binding */ CoreCourseModuleMainActivityComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _main_resource_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./main-resource-component */ 23063);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_course__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/course */ 44682);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../services/course-module-helper */ 95384);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);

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











/**
 * Template class to easily create CoreCourseModuleMainComponent of activities.
 */
class CoreCourseModuleMainActivityComponent extends _main_resource_component__WEBPACK_IMPORTED_MODULE_3__.CoreCourseModuleMainResourceComponent {
  constructor() {
    super(...arguments);
    this.moduleName = ''; // Translated module name. Calculated from pluginName.
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonContent);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _superprop_getNgOnInit().call(_this);
      _this.hasOffline = false;
      _this.moduleName = _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.translateModuleName(_this.pluginName || _this.moduleName || '');
      if (_this.syncEventName) {
        // Refresh data if this discussion is synchronized automatically.
        _this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_this.syncEventName, data => {
          _this.autoSyncEventReceived(data);
        }, _this.siteId);
      }
    })();
  }
  /**
   * Compares sync event data with current data to check if refresh content is needed.
   *
   * @param syncEventData Data received on sync observer.
   * @returns True if refresh is needed, false otherwise.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isRefreshSyncNeeded(syncEventData) {
    return false;
  }
  /**
   * An autosync event has been received, check if refresh is needed and update the view.
   *
   * @param syncEventData Data receiven on sync observer.
   */
  autoSyncEventReceived(syncEventData) {
    if (this.isRefreshSyncNeeded(syncEventData)) {
      // Refresh the data.
      this.showLoadingAndRefresh(false);
    }
  }
  /**
   * Perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  refreshContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      if (!_this2.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(Promise.all([_this2.invalidateContent(), _this2.showCompletion ? _services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.invalidateModule(_this2.module.id) : undefined]));
      yield _this2.loadContent(true, sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Show loading and perform the load content function.
   *
   * @param sync If the fetch needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  showLoadingAndFetch() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      _this3.showLoading = true;
      _this3.content?.scrollToTop();
      yield _this3.loadContent(false, sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Show loading and perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  showLoadingAndRefresh(sync = false, showErrors = false) {
    this.showLoading = true;
    this.content?.scrollToTop();
    return this.refreshContent(sync, showErrors);
  }
  /**
   * Download the component contents.
   *
   * @param refresh Whether we're refreshing data.
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Promise resolved when done.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  fetchContent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false, sync = false, showErrors = false) {
      return;
    }).apply(this, arguments);
  }
  /**
   * Loads the component contents and shows the corresponding error.
   *
   * @param refresh Whether we're refreshing data.
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Promise resolved when done.
   */
  loadContent(_x) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      if (!_this4.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      try {
        if (refresh && _this4.showCompletion) {
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_this4.fetchModule());
        }
        yield _this4.fetchContent(refresh, sync, showErrors);
        _this4.finishSuccessfulFetch();
      } catch (error) {
        if (!refresh && !_services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSite()?.isOfflineDisabled() && _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.isNotFoundError(error)) {
          // Module not found, retry without using cache.
          return yield _this4.refreshContent(sync);
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant(_this4.fetchContentDefaultError)
        });
      } finally {
        _this4.showLoading = false;
      }
    }).apply(this, arguments);
  }
  /**
   * Performs the sync of the activity.
   *
   * @returns Promise resolved when done.
   */
  sync() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return {
        updated: false,
        warnings: []
      };
    })();
  }
  /**
   * Checks if sync has updated data on the server.
   *
   * @param result Data returned on the sync function.
   * @returns If data has been updated or not.
   */
  hasSyncSucceed(result) {
    return result.updated;
  }
  /**
   * Tries to synchronize the activity.
   *
   * @param showErrors If show errors to the user of hide them.
   * @returns Promise resolved with true if sync hast updated data to the server, false otherwise.
   */
  syncActivity() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (showErrors = false) {
      try {
        const result = yield _this5.sync();
        if (result.warnings.length) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.show({
            message: result.warnings[0]
          });
        }
        return _this5.hasSyncSucceed(result);
      } catch (error) {
        if (showErrors) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.errorsync')
          });
        }
        return false;
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.syncObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreCourseModuleMainActivityComponent_BaseFactory;
    return function CoreCourseModuleMainActivityComponent_Factory(__ngFactoryType__) {
      return (ɵCoreCourseModuleMainActivityComponent_BaseFactory || (ɵCoreCourseModuleMainActivityComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetInheritedFactory"](CoreCourseModuleMainActivityComponent)))(__ngFactoryType__ || CoreCourseModuleMainActivityComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: CoreCourseModuleMainActivityComponent,
    selectors: [["ng-component"]],
    inputs: {
      group: "group"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵInheritDefinitionFeature"]],
    decls: 0,
    vars: 0,
    template: function CoreCourseModuleMainActivityComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_bigbluebuttonbn_components_index_index_ts.js.map