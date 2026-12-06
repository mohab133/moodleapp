"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_forum_components_index_index_ts"],{

/***/ 93593
/*!********************************************************!*\
  !*** ./src/addons/mod/forum/components/index/index.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModForumIndexComponent: () => (/* binding */ AddonModForumIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/classes/main-activity-component */ 69006);
/* harmony import */ var _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @addons/mod/forum/services/forum */ 16179);
/* harmony import */ var _addons_mod_forum_services_forum_offline__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/mod/forum/services/forum-offline */ 11945);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _addons_mod_forum_services_forum_helper__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @addons/mod/forum/services/forum-helper */ 93956);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/user/services/user-preferences */ 11549);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/components/split-view/split-view */ 29492);
/* harmony import */ var _services_screen__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/screen */ 93417);
/* harmony import */ var _services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/handlers/prefetch */ 57095);
/* harmony import */ var _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @features/rating/services/rating */ 87326);
/* harmony import */ var _features_rating_services_rating_sync__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @features/rating/services/rating-sync */ 82308);
/* harmony import */ var _features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @features/rating/services/rating-offline */ 32440);
/* harmony import */ var _classes_forum_discussions_source__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../classes/forum-discussions-source */ 28750);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @addons/mod/forum/constants */ 2216);
/* harmony import */ var _features_search_services_global_search__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @features/search/services/global-search */ 89014);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @services/overlays/popovers */ 24813);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../../core/components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_components_combobox_combobox__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ../../../../../core/components/combobox/combobox */ 7570);
/* harmony import */ var _core_directives_fab__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! ../../../../../core/directives/fab */ 19858);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_aria_button__WEBPACK_IMPORTED_MODULE_49__ = __webpack_require__(/*! ../../../../../core/directives/aria-button */ 8199);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_50__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_51__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_52__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_53__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);
/* harmony import */ var _core_pipes_time_ago__WEBPACK_IMPORTED_MODULE_54__ = __webpack_require__(/*! ../../../../../core/pipes/time-ago */ 93453);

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






















































const _c0 = (a0, a1) => ({
  blockafter: a0,
  blockperiod: a1
});
const _c1 = a0 => ({
  $a: a0
});
const _c2 = a0 => ({
  numreplies: a0
});
const _c3 = a0 => ({
  "$a": a0
});
const _forTrack0 = ($index, $item) => "id" in $item ? "on_" + $item.id : "off_" + $item.timecreated;
function AddonModForumIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("click", function AddonModForumIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openSearch());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](2, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "core.search"));
  }
}
function AddonModForumIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("click", function AddonModForumIndexComponent_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](2, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](3, "core-context-menu");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModForumIndexComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("action", function AddonModForumIndexComponent_Conditional_3_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModForumIndexComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "core-group-selector", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtwoWayListener"]("selectedChange", function AddonModForumIndexComponent_Conditional_10_Template_core_group_selector_selectedChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtwoWayBindingSet"](ctx_r1.groupId, $event) || (ctx_r1.groupId = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("selectedChange", function AddonModForumIndexComponent_Conditional_10_Template_core_group_selector_selectedChange_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.groupChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("groupInfo", ctx_r1.groupInfo);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtwoWayProperty"]("selected", ctx_r1.groupId);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("courseId", ctx_r1.courseId);
  }
}
function AddonModForumIndexComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "core-alert-card", 7);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("message", ctx_r1.availabilityMessage);
  }
}
function AddonModForumIndexComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "core-alert-card", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.qandanotify"));
  }
}
function AddonModForumIndexComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "core-alert-card", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](2, "translate");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("message", ctx_r1.groupId <= 0 ? _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.cannotadddiscussionall") : _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](2, 3, "addon.mod_forum.cannotadddiscussion"));
  }
}
function AddonModForumIndexComponent_Conditional_14_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "core-alert-card", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.allowsdiscussions"));
  }
}
function AddonModForumIndexComponent_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "core-alert-card", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](2, "translate");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind2"](2, 3, "addon.mod_forum.thisforumisthrottled", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpureFunction1"](9, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpureFunction2"](6, _c0, ctx_r1.forum.blockafter, _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "core.secondstotime" + ctx_r1.forum.blockperiod)))));
  }
}
function AddonModForumIndexComponent_Conditional_14_Conditional_2_ion_select_option_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-select-option", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const order_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("value", order_r8.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](2, 2, order_r8.label), " ");
  }
}
function AddonModForumIndexComponent_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "div", 17)(1, "core-combobox", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("selectionChange", function AddonModForumIndexComponent_Conditional_14_Conditional_2_Template_core_combobox_selectionChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.setSortOrder($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtemplate"](3, AddonModForumIndexComponent_Conditional_14_Conditional_2_ion_select_option_3_Template, 3, 4, "ion-select-option", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](2, 3, "core.sort"))("selection", ctx_r1.selectedSortOrder.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("ngForOf", ctx_r1.sortOrders);
  }
}
function AddonModForumIndexComponent_Conditional_14_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "core-empty-box", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.forumnodiscussionsyet"));
  }
}
function AddonModForumIndexComponent_Conditional_14_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "core-empty-box", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 2, "addon.mod_forum.errorloadingsortingorder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](4, 4, "addon.mod_forum.errorloadingsortingorderdetails"));
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "ion-icon", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.discussionpinned"));
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "ion-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.favourites"));
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "ion-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "addon.mod_forum.discussionlocked"));
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "core-user-avatar", 33);
  }
  if (rf & 2) {
    const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("user", discussion_r10)("courseId", ctx_r1.courseId)("linkProfile", false);
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](discussion_r10.userfullname);
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "p", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](1, "ion-icon", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](3, "core-format-text", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](2, 4, "addon.mod_forum.group"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", discussion_r10.groupname)("contextInstanceId", ctx_r1.courseId)("wsNotFiltered", true);
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind2"](2, 1, discussion_r10.created * 1000, "strftimerecentfull"), " ");
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](1, "ion-icon", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](3, 1, "core.notsent"), " ");
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_16_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "coreTimeAgo");
  }
  if (rf & 2) {
    const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, discussion_r10.timemodified), " ");
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_16_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "coreTimeAgo");
  }
  if (rf & 2) {
    const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, discussion_r10.created), " ");
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_16_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-badge", 45)(1, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](3, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](discussion_r10.numunread);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind2"](5, 2, "addon.mod_forum.unreadpostsnumber", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpureFunction1"](5, _c3, discussion_r10.numunread)), " ");
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-row", 37)(1, "ion-col", 42)(2, "ion-note");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](3, "ion-icon", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](6, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_16_Conditional_6_Template, 2, 3)(7, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_16_Conditional_7_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](8, "ion-col", 43)(9, "ion-note");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](10, "ion-icon", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](13, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_16_Conditional_13_Template, 6, 7, "ion-badge", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](5, 4, "addon.mod_forum.lastpost"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](discussion_r10.timemodified > discussion_r10.created ? 6 : 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind2"](12, 6, "addon.mod_forum.numreplies", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpureFunction1"](9, _c2, discussion_r10.numreplies)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](discussion_r10.numunread ? 13 : -1);
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-button", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("click", function AddonModForumIndexComponent_Conditional_14_For_6_Conditional_17_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r11);
      const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]().$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.showOptionsMenu($event, discussion_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](2, "ion-icon", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "core.displayoptions"));
  }
}
function AddonModForumIndexComponent_Conditional_14_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "div", 20)(1, "ion-item", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("click", function AddonModForumIndexComponent_Conditional_14_For_6_Template_ion_item_click_1_listener() {
      const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r9).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.discussions == null ? null : ctx_r1.discussions.select(discussion_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](2, "ion-label")(3, "p", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](4, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_4_Template, 2, 3, "ion-icon", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](5, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_5_Template, 2, 3, "ion-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](6, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("ariaButtonClick", function AddonModForumIndexComponent_Conditional_14_For_6_Template_span_ariaButtonClick_6_listener() {
      const discussion_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r9).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.discussions == null ? null : ctx_r1.discussions.select(discussion_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](7, "core-format-text", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](8, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_8_Template, 2, 3, "ion-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](9, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](10, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_10_Template, 1, 3, "core-user-avatar", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](11, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](12, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_12_Template, 2, 1, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](13, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_13_Template, 4, 6, "p", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](14, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_14_Template, 3, 4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](15, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_15_Template, 4, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](16, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_16_Template, 14, 11, "ion-row", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](17, AddonModForumIndexComponent_Conditional_14_For_6_Conditional_17_Template, 3, 3, "ion-button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](18, "ion-ripple-effect");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const discussion_r10 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("detail", true)("lines", discussion_r10.groupname && "none");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵattribute"]("aria-current", ctx_r1.discussions == null ? null : ctx_r1.discussions.getItemAriaCurrent(discussion_r10));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"]("pinned" in discussion_r10 && discussion_r10.pinned ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"]("starred" in discussion_r10 && discussion_r10.starred ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", discussion_r10.subject)("courseId", ctx_r1.courseId)("contextInstanceId", ctx_r1.module && ctx_r1.module.id)("sanitize", ctx_r1.isOfflineDiscussion(discussion_r10));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"]("locked" in discussion_r10 && discussion_r10.locked ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"]("userfullname" in discussion_r10 && discussion_r10.userfullname ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"]("userfullname" in discussion_r10 && discussion_r10.userfullname ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"]("groupname" in discussion_r10 && discussion_r10.groupname ? 13 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r1.isOnlineDiscussion(discussion_r10) ? 14 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r1.isOfflineDiscussion(discussion_r10) ? 15 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r1.isOnlineDiscussion(discussion_r10) ? 16 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r1.canPin || "canlock" in discussion_r10 && discussion_r10.canlock || "canfavourite" in discussion_r10 && discussion_r10.canfavourite ? 17 : -1);
  }
}
function AddonModForumIndexComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](0, AddonModForumIndexComponent_Conditional_14_Conditional_0_Template, 2, 3, "core-alert-card", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](1, AddonModForumIndexComponent_Conditional_14_Conditional_1_Template, 3, 11, "core-alert-card", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](2, AddonModForumIndexComponent_Conditional_14_Conditional_2_Template, 4, 5, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](3, AddonModForumIndexComponent_Conditional_14_Conditional_3_Template, 2, 3, "core-empty-box", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](4, AddonModForumIndexComponent_Conditional_14_Conditional_4_Template, 5, 6, "core-empty-box", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵrepeaterCreate"](5, AddonModForumIndexComponent_Conditional_14_For_6_Template, 19, 17, "div", 20, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](7, "core-infinite-loading", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("action", function AddonModForumIndexComponent_Conditional_14_Template_core_infinite_loading_action_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.fetchMoreDiscussions($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r1.forum.type === "eachuser" ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r1.hasBlockingEnabled ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r1.discussions && ctx_r1.sortingAvailable && ctx_r1.selectedSortOrder ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](!ctx_r1.discussions || !ctx_r1.discussions.hasDiscussions && !ctx_r1.errorLoadingDiscussions ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r1.errorLoadingDiscussions ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵrepeater"](ctx_r1.discussionsItems);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("enabled", ctx_r1.discussions && ctx_r1.discussions.loaded && !ctx_r1.discussions.completed)("error", ctx_r1.fetchFailed);
  }
}
function AddonModForumIndexComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-fab", 10)(1, "ion-fab-button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("click", function AddonModForumIndexComponent_Conditional_16_Template_ion_fab_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r12);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openNewDiscussion());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](2, "ion-icon", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](3, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵattribute"]("aria-label", ctx_r1.addDiscussionText);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](ctx_r1.addDiscussionText);
  }
}
/**
 * Component that displays a forum entry page.
 */
class AddonModForumIndexComponent extends _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_4__.CoreCourseModuleMainActivityComponent {
  constructor() {
    super(...arguments);
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_13__.CoreSplitViewComponent);
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_3__.ActivatedRoute);
    this.component = _addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_COMPONENT_LEGACY;
    this.pluginName = 'forum';
    this.promisedDiscussions = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_22__.CorePromisedValue();
    this.discussionsItems = [];
    this.fetchFailed = false;
    this.canAddDiscussion = false;
    this.availabilityMessage = null;
    this.sortOrders = [];
    this.hasOfflineRatings = false;
    this.showQAMessage = false;
    this.isSetPinAvailable = false;
    this.showSearch = false;
    this.fetchContentDefaultError = 'addon.mod_forum.errorgetforum';
    this.syncEventName = _addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_AUTO_SYNCED;
    this.checkCompletionAfterLog = false; // Use CoreListItemsManager log system instead.
  }
  get discussions() {
    return this.promisedDiscussions.value;
  }
  get forum() {
    return this.discussions?.getSource().forum;
  }
  get selectedSortOrder() {
    return this.discussions?.getSource().selectedSortOrder ?? undefined;
  }
  get supportsChangeGroup() {
    return this.discussions?.getSource().supportsChangeGroup ?? false;
  }
  get groupId() {
    return this.discussions?.getSource().groupId ?? 0;
  }
  set groupId(value) {
    if (this.discussions) {
      this.discussions.getSource().groupId = value;
    }
  }
  get groupInfo() {
    return this.discussions?.getSource().groupInfo;
  }
  get usesGroups() {
    return !!this.discussions?.getSource().usesGroups;
  }
  get canPin() {
    return !!(this.isSetPinAvailable && this.discussions?.getSource().allPartsPermissions?.canpindiscussions);
  }
  get canAddDiscussionToGroup() {
    return !!(this.forum && this.canAddDiscussion && this.discussions?.getSource().canAddDiscussionToGroup);
  }
  get errorLoadingDiscussions() {
    return !!this.discussions?.getSource().errorLoadingDiscussions;
  }
  get hasBlockingEnabled() {
    return !!(this.forum?.blockafter && this.forum.blockperiod);
  }
  /**
   * Check whether a discussion is online.
   *
   * @param discussion Discussion
   * @returns Whether the discussion is online.
   */
  isOnlineDiscussion(discussion) {
    return !!this.discussions?.getSource().isOnlineDiscussion(discussion);
  }
  /**
   * Check whether a discussion is offline.
   *
   * @param discussion Discussion
   * @returns Whether the discussion is offline.
   */
  isOfflineDiscussion(discussion) {
    return !!this.discussions?.getSource().isOfflineDiscussion(discussion);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.addDiscussionText = _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('addon.mod_forum.addanewdiscussion');
      _this.sortingAvailable = _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.isDiscussionListSortingAvailable();
      _this.sortOrders = _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.getAvailableSortOrders();
      _this.isSetPinAvailable = _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.isSetPinStateAvailableForSite();
      yield _superprop_getNgOnInit().call(_this);
      // Initialize discussions manager.
      const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_21__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_classes_forum_discussions_source__WEBPACK_IMPORTED_MODULE_19__.AddonModForumDiscussionsSource, [_this.courseId, _this.module.id, _this.courseContentsPage ? `${_addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_PAGE_NAME}/` : '']);
      _this.sourceUnsubscribe = source.addListener({
        onItemsUpdated: function () {
          var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (discussions) {
            _this.discussionsItems = discussions.filter(discussion => source.isOnlineDiscussion(discussion) || source.isOfflineDiscussion(discussion));
            _this.hasOffline = discussions.some(discussion => source.isOfflineDiscussion(discussion));
            if (!_this.forum) {
              return;
            }
            // Check if there are replies for discussions stored in offline.
            const hasOffline = yield _addons_mod_forum_services_forum_offline__WEBPACK_IMPORTED_MODULE_6__.AddonModForumOffline.hasForumReplies(_this.forum.id);
            _this.hasOffline = _this.hasOffline || hasOffline || _this.hasOfflineRatings;
            if (hasOffline) {
              // Only update new fetched discussions.
              const promises = discussions.map(/*#__PURE__*/function () {
                var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (discussion) {
                  if (!source.isOnlineDiscussion(discussion)) {
                    return;
                  }
                  // Get offline discussions.
                  const replies = yield _addons_mod_forum_services_forum_offline__WEBPACK_IMPORTED_MODULE_6__.AddonModForumOffline.getDiscussionReplies(discussion.discussion);
                  discussion.numreplies = Number(discussion.numreplies) + replies.length;
                });
                return function (_x2) {
                  return _ref2.apply(this, arguments);
                };
              }());
              yield Promise.all(promises);
            }
          });
          return function onItemsUpdated(_x) {
            return _ref.apply(this, arguments);
          };
        }(),
        onReset: () => {
          _this.discussionsItems = [];
        }
      });
      _this.promisedDiscussions.resolve(new AddonModForumDiscussionsManager(source, _this));
      // Refresh data if this forum discussion is synchronized from discussions list.
      _this.syncManualObserver = _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.on(_addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_MANUAL_SYNCED, data => {
        _this.autoSyncEventReceived(data);
      }, _this.siteId);
      // Listen for discussions added. When a discussion is added, we reload the data.
      _this.newDiscObserver = _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.on(_addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_NEW_DISCUSSION_EVENT, data => _this.eventReceived(true, data));
      _this.replyObserver = _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.on(_addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_REPLY_DISCUSSION_EVENT, data => _this.eventReceived(false, data));
      _this.changeDiscObserver = _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.on(_addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_CHANGE_DISCUSSION_EVENT, data => {
        if (!_this.forum) {
          return;
        }
        if (_this.forum.id === data.forumId || data.cmId === _this.module.id) {
          _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.invalidateDiscussionsList(_this.forum.id).finally(() => {
            if (data.discussionId) {
              // Discussion changed, search it in the list of discussions.
              const discussion = _this.discussions?.items.find(disc => _this.discussions?.getSource().isOnlineDiscussion(disc) && data.discussionId === disc.discussion);
              if (discussion) {
                if (data.locked !== undefined) {
                  discussion.locked = data.locked;
                }
                if (data.pinned !== undefined) {
                  discussion.pinned = data.pinned;
                }
                if (data.starred !== undefined) {
                  discussion.starred = data.starred;
                }
                _this.showLoadingAndRefresh(false);
              }
            }
            if (data.deleted !== undefined && data.deleted) {
              if (data.post?.parentid == 0 && _services_screen__WEBPACK_IMPORTED_MODULE_14__.CoreScreen.isTablet && _this.discussions && !_this.discussions.empty) {
                // Discussion deleted, clear details page.
                _this.discussions.select(_this.discussions[0]);
              }
              _this.showLoadingAndRefresh(false);
            }
          });
        }
      });
      // Listen for offline ratings saved and synced.
      _this.ratingOfflineObserver = _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.on(_features_rating_services_rating__WEBPACK_IMPORTED_MODULE_16__.CoreRatingProvider.RATING_SAVED_EVENT, data => {
        if (_this.forum && data.component === 'mod_forum' && data.ratingArea === 'post' && data.contextLevel === "module" /* ContextLevel.MODULE */ && data.instanceId == _this.forum.cmid) {
          _this.hasOfflineRatings = true;
          _this.hasOffline = true;
        }
      });
      _this.ratingSyncObserver = _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.on(_features_rating_services_rating_sync__WEBPACK_IMPORTED_MODULE_17__.CoreRatingSyncProvider.SYNCED_EVENT, /*#__PURE__*/function () {
        var _ref3 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (data) {
          if (_this.forum && data.component === 'mod_forum' && data.ratingArea === 'post' && data.contextLevel === "module" /* ContextLevel.MODULE */ && data.instanceId == _this.forum.cmid) {
            _this.hasOfflineRatings = yield _features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_18__.CoreRatingOffline.hasRatings('mod_forum', 'post', "module" /* ContextLevel.MODULE */, _this.forum.cmid);
            _this.hasOffline = _this.hasOffline || _this.hasOfflineRatings;
          }
        });
        return function (_x3) {
          return _ref3.apply(this, arguments);
        };
      }());
      // Initialize search.
      _this.showSearch = yield _this.isSearchEnabled();
    })();
  }
  ngAfterViewInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.loadContent(false, true);
      const discussions = yield _this2.promisedDiscussions;
      discussions.start(_this2.splitView());
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.syncManualObserver && this.syncManualObserver.off();
    this.newDiscObserver && this.newDiscObserver.off();
    this.replyObserver && this.replyObserver.off();
    this.viewDiscObserver && this.viewDiscObserver.off();
    this.changeDiscObserver && this.changeDiscObserver.off();
    this.ratingOfflineObserver && this.ratingOfflineObserver.off();
    this.ratingSyncObserver && this.ratingSyncObserver.off();
    this.sourceUnsubscribe && this.sourceUnsubscribe();
    this.discussions?.destroy();
  }
  /**
   * Open search page.
   */
  openSearch() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.forum) {
        return;
      }
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_23__.CoreNavigator.navigateToSitePath(_addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_SEARCH_PAGE_NAME, {
        params: {
          courseId: _this3.courseId,
          forumId: _this3.forum.id
        }
      });
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false, sync = false, showErrors = false) {
      _this4.fetchFailed = false;
      try {
        yield Promise.all([_this4.fetchForum(sync, showErrors), _this4.fetchSortOrderPreference()]);
        if (!_this4.forum) {
          return;
        }
        const discussions = yield _this4.promisedDiscussions;
        yield Promise.all([refresh ? discussions.reload() : discussions.load(), _features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_18__.CoreRatingOffline.hasRatings('mod_forum', 'post', "module" /* ContextLevel.MODULE */, _this4.forum.cmid).then(hasRatings => {
          _this4.hasOfflineRatings = hasRatings;
          return;
        })]);
      } catch (error) {
        _this4.fetchFailed = true; // Set to prevent infinite calls with infinite-loading.
        throw error; // Pass the error to the parent catch.
      }
    }).apply(this, arguments);
  }
  fetchForum() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      if (!_this5.courseId || !_this5.module) {
        return;
      }
      const discussions = yield _this5.promisedDiscussions;
      yield discussions.getSource().loadForum();
      if (!_this5.forum) {
        return;
      }
      const forum = _this5.forum;
      const showDueDateMessage = !_services_sites__WEBPACK_IMPORTED_MODULE_10__.CoreSites.getCurrentSite()?.isVersionGreaterEqualThan('3.11');
      _this5.description = forum.intro || _this5.description;
      _this5.availabilityMessage = _addons_mod_forum_services_forum_helper__WEBPACK_IMPORTED_MODULE_8__.AddonModForumHelper.getAvailabilityMessage(forum, showDueDateMessage);
      _this5.dataRetrieved.emit(forum);
      switch (forum.type) {
        case "news" /* AddonModForumType.NEWS */:
        case "blog" /* AddonModForumType.BLOG */:
          _this5.addDiscussionText = _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('addon.mod_forum.addanewtopic');
          break;
        case "qanda" /* AddonModForumType.QANDA */:
          _this5.addDiscussionText = _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('addon.mod_forum.addanewquestion');
          break;
        default:
          _this5.addDiscussionText = _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('addon.mod_forum.addanewdiscussion');
      }
      if (sync) {
        // Try to synchronize the forum.
        const updated = yield _this5.syncActivity(showErrors);
        if (updated) {
          // Sync successful, send event.
          _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.trigger(_addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_MANUAL_SYNCED, {
            forumId: forum.id,
            userId: _services_sites__WEBPACK_IMPORTED_MODULE_10__.CoreSites.getCurrentSiteUserId(),
            source: 'index'
          }, _services_sites__WEBPACK_IMPORTED_MODULE_10__.CoreSites.getCurrentSiteId());
        }
      }
      const promises = [];
      // Check if the activity uses groups.
      promises.push(discussions.getSource().loadGroupInfo(forum.id));
      promises.push(_addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.getAccessInformation(forum.id, {
        cmId: _this5.module.id
      }).then(/*#__PURE__*/function () {
        var _ref4 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (accessInfo) {
          // Disallow adding discussions if cut-off date is reached and the user has not the
          // capability to override it.
          // Just in case the forum was fetched from WS when the cut-off date was not reached but it is now.
          const cutoffDateReached = _addons_mod_forum_services_forum_helper__WEBPACK_IMPORTED_MODULE_8__.AddonModForumHelper.isCutoffDateReached(forum) && !accessInfo.cancanoverridecutoff;
          _this5.canAddDiscussion = !!forum.cancreatediscussions && !cutoffDateReached;
          _this5.showQAMessage = forum.type === "qanda" /* AddonModForumType.QANDA */ && !accessInfo.canviewqandawithoutposting;
          return;
        });
        return function (_x4) {
          return _ref4.apply(this, arguments);
        };
      }()));
      yield Promise.all(promises);
    }).apply(this, arguments);
  }
  /**
   * Convenience function to load more forum discussions.
   *
   * @param complete Infinite scroll complete function. Only used from core-infinite-loading.
   * @returns Promise resolved when done.
   */
  fetchMoreDiscussions(complete) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const discussions = yield _this6.promisedDiscussions;
      try {
        _this6.fetchFailed = false;
        yield discussions.load();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('addon.mod_forum.errorgetforum')
        });
        _this6.fetchFailed = true;
      } finally {
        complete();
      }
    })();
  }
  /**
   * Convenience function to fetch the sort order preference.
   *
   * @returns Promise resolved when done.
   */
  fetchSortOrderPreference() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const discussions = yield _this7.promisedDiscussions;
      const selectedOrder = yield _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.getSelectedSortOrder();
      discussions.getSource().selectedSortOrder = selectedOrder;
    })();
  }
  /**
   * Perform the invalidate content function.
   *
   * @returns Resolved when done.
   */
  invalidateContent() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      if (_this8.discussions) {
        promises.push(_this8.discussions.getSource().invalidateCache());
      }
      if (_this8.forum) {
        promises.push(_addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.invalidateAccessInformation(_this8.forum.id));
      }
      if (_this8.sortingAvailable) {
        promises.push(_features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_11__.CoreUserPreferences.invalidatePreference(_addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_PREFERENCE_SORTORDER));
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  sync() {
    return _services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_15__.AddonModForumPrefetchHandler.sync(this.module, this.courseId);
  }
  /**
   * Compares sync event data with current data to check if refresh content is needed.
   *
   * @param syncEventData Data receiven on sync observer.
   * @returns True if refresh is needed, false otherwise.
   */
  isRefreshSyncNeeded(syncEventData) {
    return !!this.forum && (!('source' in syncEventData) || syncEventData.source !== 'index') && syncEventData.forumId == this.forum.id && syncEventData.userId == _services_sites__WEBPACK_IMPORTED_MODULE_10__.CoreSites.getCurrentSiteUserId();
  }
  /**
   * Function called when we receive an event of new discussion or reply to discussion.
   *
   * @param isNewDiscussion Whether it's a new discussion event.
   * @param data Event data.
   */
  eventReceived(isNewDiscussion, data) {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if ((!_this9.forum || _this9.forum.id !== data.forumId) && data.cmId !== _this9.module.id) {
        return; // Not current forum.
      }
      // Check completion since it could be configured to complete once the user adds a new discussion or replies.
      _this9.checkCompletion();
      try {
        if (isNewDiscussion) {
          _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_26__.CoreToasts.show({
            message: 'addon.mod_forum.postaddedsuccess',
            translateMessage: true
          });
          const newDiscGroupId = data.groupId;
          if (!newDiscGroupId || newDiscGroupId < 0 || !_this9.groupId || newDiscGroupId === _this9.groupId) {
            yield _this9.showLoadingAndRefresh(false);
          } else {
            // Discussion is in a different group than the one currently viewed, only invalidate data.
            yield _this9.discussions?.getSource().invalidateList();
          }
        } else {
          yield _this9.showLoadingAndRefresh(false);
        }
      } finally {
        // If it's a new discussion in tablet mode, try to open it.
        if (isNewDiscussion && _services_screen__WEBPACK_IMPORTED_MODULE_14__.CoreScreen.isTablet && _this9.discussions) {
          const newDiscussionData = data;
          const discussion = _this9.discussions.items.find(disc => {
            if (_this9.discussions?.getSource().isOfflineDiscussion(disc)) {
              return disc.timecreated === newDiscussionData.discTimecreated;
            }
            if (_this9.discussions?.getSource().isOnlineDiscussion(disc)) {
              return (newDiscussionData.discussionIds ?? []).includes(disc.discussion);
            }
            return false;
          });
          _this9.discussions.select(discussion ?? null);
        }
      }
    })();
  }
  /**
   * Opens the new discussion form.
   */
  openNewDiscussion() {
    this.discussions?.select(_classes_forum_discussions_source__WEBPACK_IMPORTED_MODULE_19__.AddonModForumDiscussionsSource.NEW_DISCUSSION);
  }
  /**
   * Changes the sort order.
   *
   * @param sortOrderValue Sort order new data.
   */
  setSortOrder(sortOrderValue) {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const sortOrder = _this0.sortOrders.find(sortOrder => sortOrder.value === sortOrderValue);
      if (_this0.discussions && sortOrder && sortOrder.value != _this0.discussions.getSource().selectedSortOrder?.value) {
        _this0.discussions.getSource().selectedSortOrder = sortOrder;
        _this0.discussions.getSource().setDirty(true);
        try {
          yield _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_11__.CoreUserPreferences.setPreference(_addons_mod_forum_constants__WEBPACK_IMPORTED_MODULE_24__.ADDON_MOD_FORUM_PREFERENCE_SORTORDER, sortOrder.value.toFixed(0));
          yield _this0.showLoadingAndFetch();
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.showError(error, {
            default: 'Error updating preference.'
          });
        }
      }
    })();
  }
  /**
   * Show the context menu.
   *
   * @param event Click Event.
   * @param discussion Discussion.
   */
  showOptionsMenu(event, discussion) {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this1.forum) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const {
        AddonModForumDiscussionOptionsMenuComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_forum_components_discussion-options-menu_discussion-options-menu_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../discussion-options-menu/discussion-options-menu */ 4237));
      const popoverData = yield _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_27__.CorePopovers.open({
        component: AddonModForumDiscussionOptionsMenuComponent,
        componentProps: {
          discussion,
          forumId: _this1.forum.id,
          cmId: _this1.module.id
        },
        event
      });
      if (popoverData && popoverData.action) {
        switch (popoverData.action) {
          case 'lock':
            if ('locked' in discussion) {
              discussion.locked = popoverData.value;
            }
            break;
          case 'pin':
            if ('pinned' in discussion) {
              discussion.pinned = popoverData.value;
            }
            break;
          case 'star':
            if ('starred' in discussion) {
              discussion.starred = popoverData.value;
            }
            break;
          default:
            break;
        }
      }
    })();
  }
  /**
   * Group has changed.
   */
  groupChanged() {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_28__.CoreLoadings.show();
      try {
        yield Promise.all([_this10.discussions?.getSource().loadSelectedGroupData(), _this10.discussions?.reload()]);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_29__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.errorloadingcontent')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Check if forum search is available.
   *
   * @returns Whether forum search is available.
   */
  isSearchEnabled() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_features_search_services_global_search__WEBPACK_IMPORTED_MODULE_25__.CoreSearchGlobalSearch.isEnabled()) {
        return false;
      }
      const searchAreas = yield _features_search_services_global_search__WEBPACK_IMPORTED_MODULE_25__.CoreSearchGlobalSearch.getSearchAreas();
      return !!searchAreas.find(({
        id
      }) => id === 'mod_forum-post');
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModForumIndexComponent_BaseFactory;
    return function AddonModForumIndexComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModForumIndexComponent_BaseFactory || (ɵAddonModForumIndexComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetInheritedFactory"](AddonModForumIndexComponent)))(__ngFactoryType__ || AddonModForumIndexComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵdefineComponent"]({
    type: AddonModForumIndexComponent,
    selectors: [["addon-mod-forum-index"]],
    viewQuery: function AddonModForumIndexComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_13__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵqueryAdvance"]();
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵInheritDefinitionFeature"]],
    decls: 17,
    vars: 23,
    consts: [["slot", "end"], ["fill", "clear", 3, "ariaLabel"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId", "hasDataToSync"], [3, "groupInfo", "selected", "courseId"], ["type", "info", 3, "message"], ["type", "warning", 3, "message"], ["collapsible-footer", "", 3, "hidden", "courseId", "currentModuleId"], ["slot", "fixed", "core-fab", "", "vertical", "bottom", "horizontal", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-magnifying-glass", "slot", "icon-only", "aria-hidden", "true"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], [3, "selectedChange", "groupInfo", "selected", "courseId"], [1, "ion-text-wrap"], ["icon", "far-comments", 3, "message"], ["icon", "fas-triangle-exclamation", 3, "message"], [1, "ion-activatable", "ripple-parent"], [3, "action", "enabled", "error"], [3, "selectionChange", "label", "selection"], ["class", "ion-text-wrap", 3, "value", 4, "ngFor", "ngForOf"], [1, "ion-text-wrap", 3, "value"], ["tappable", "", 1, "addon-mod-forum-discussion", 3, "click", "detail", "lines"], [1, "addon-mod-forum-discussion-title", "ion-text-wrap", "item-heading"], ["name", "fas-map-pin"], ["name", "fas-star", 1, "addon-forum-star"], [3, "ariaButtonClick"], ["contextLevel", "module", 3, "text", "courseId", "contextInstanceId", "sanitize"], ["name", "fas-lock", 1, "addon-mod-forum-locked-icon"], [1, "addon-mod-forum-discussion-info"], ["slot", "start", 3, "user", "courseId", "linkProfile"], [1, "addon-mod-forum-discussion-author"], [1, "core-discussionusername"], [1, "core-groupname"], [1, "ion-text-center", "addon-mod-forum-discussion-more-info"], ["fill", "clear", "slot", "end", 3, "ariaLabel"], ["name", "fas-users"], ["contextLevel", "course", 3, "text", "contextInstanceId", "wsNotFiltered"], ["name", "fas-clock", "aria-hidden", "true"], [1, "ion-text-start"], [1, "ion-text-end"], ["name", "fas-comments", "aria-hidden", "true"], [1, "ion-text-center"], ["aria-hidden", "true"], [1, "sr-only"], ["fill", "clear", "slot", "end", 3, "click", "ariaLabel"], ["name", "ellipsis-vertical", "slot", "icon-only", "aria-hidden", "true"], [3, "click"], ["name", "fas-plus", "aria-hidden", "true"]],
    template: function AddonModForumIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](1, AddonModForumIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](2, AddonModForumIndexComponent_Conditional_2_Template, 4, 3)(3, AddonModForumIndexComponent_Conditional_3_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](4, "core-split-view")(5, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("ionRefresh", function AddonModForumIndexComponent_Template_ion_refresher_ionRefresh_5_listener($event) {
          return ctx.doRefresh($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](6, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](8, "core-loading", 4)(9, "core-course-module-info", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("completionChanged", function AddonModForumIndexComponent_Template_core_course_module_info_completionChanged_9_listener() {
          return ctx.onCompletionChange();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](10, AddonModForumIndexComponent_Conditional_10_Template, 1, 3, "core-group-selector", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](11, AddonModForumIndexComponent_Conditional_11_Template, 1, 1, "core-alert-card", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](12, AddonModForumIndexComponent_Conditional_12_Template, 2, 3, "core-alert-card", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](13, AddonModForumIndexComponent_Conditional_13_Template, 3, 5, "core-alert-card", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](14, AddonModForumIndexComponent_Conditional_14_Template, 8, 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](15, "core-course-module-navigation", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](16, AddonModForumIndexComponent_Conditional_16_Template, 5, 2, "ion-fab", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx.showSearch ? 1 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](!ctx.courseContentsPage ? 2 : 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("disabled", ctx.showLoading || ctx.discussions && !ctx.discussions.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](7, 21, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("hideUntil", !ctx.showLoading && ctx.discussions && ctx.discussions.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("module", ctx.module)("description", ctx.forum && ctx.forum.type !== "single" && ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId)("hasDataToSync", ctx.hasOffline || ctx.hasOfflineRatings);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx.supportsChangeGroup ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx.availabilityMessage ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx.showQAMessage ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx.usesGroups && ctx.canAddDiscussion && !ctx.canAddDiscussionToGroup ? 13 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx.forum ? 14 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("hidden", ctx.showLoading)("courseId", ctx.courseId)("currentModuleId", ctx.module.id);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx.canAddDiscussionToGroup ? 16 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_30__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_34__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonFab, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonFabButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonNote, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonRippleEffect, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonSelectOption, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_36__.CoreAlertCardComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_37__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_38__.CoreContextMenuItemComponent, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_39__.CoreEmptyBoxComponent, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_40__.CoreGroupSelectorComponent, _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_41__.CoreInfiniteLoadingComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_42__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_43__.CoreNavBarButtonsComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_13__.CoreSplitViewComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_44__.CoreUserAvatarComponent, _core_components_combobox_combobox__WEBPACK_IMPORTED_MODULE_45__.CoreComboboxComponent, _core_directives_fab__WEBPACK_IMPORTED_MODULE_46__.CoreFabDirective, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_47__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_48__.CoreFormatTextDirective, _core_directives_aria_button__WEBPACK_IMPORTED_MODULE_49__.CoreAriaButtonClickDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_50__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_51__.CoreUpdateNonReactiveAttributesDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_32__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_31__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_52__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_53__.CoreFormatDatePipe, _core_pipes_time_ago__WEBPACK_IMPORTED_MODULE_54__.CoreTimeAgoPipe],
    styles: ["\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n[_nghost-%COMP%]   .addon-forum-star[_ngcontent-%COMP%] {\n  color: var(--core-star-color);\n}\n[_nghost-%COMP%]   .core-groupname[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n[_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  margin-top: 4px;\n}\n[_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%]   .item-heading[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  margin-bottom: 8px;\n  font-weight: bold;\n}\n[_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%]   .item-heading[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  margin-top: 0;\n  margin-bottom: 0;\n  margin-inline-start: 0;\n  margin-inline-end: 6px;\n}\n[_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%]   .item-heading[_ngcontent-%COMP%]   ion-icon.addon-mod-forum-locked-icon[_ngcontent-%COMP%] {\n  margin-inline-start: 4px;\n  margin-inline-end: 0px;\n  color: var(--gray-500);\n}\n[_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   core-user-avatar[_ngcontent-%COMP%] {\n  --core-avatar-size: var(--addon-forum-avatar-size);\n  margin-top: 0;\n  margin-bottom: 0;\n  margin-inline-start: 0;\n  margin-inline-end: 8px;\n}\n[_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   .addon-mod-forum-discussion-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n[_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   .addon-mod-forum-discussion-info[_ngcontent-%COMP%]   .addon-mod-forum-discussion-author[_ngcontent-%COMP%] {\n  flex-grow: 1;\n}\n[_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   .addon-mod-forum-discussion-title[_ngcontent-%COMP%] {\n  margin-inline-end: 8px;\n  line-height: 18px;\n}\n[_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   .addon-mod-forum-discussion-more-info.ios[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n[_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 4px;\n}\n@supports (inset-inline-start: 0) {\n  [_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n    inset-inline-end: 8px;\n  }\n}\n@supports not (inset-inline-start: 0) {\n  [_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n    right: 8px;\n  }\n  [dir=rtl][_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%], [dir=rtl]   [_nghost-%COMP%]   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n    left: unset;\n    right: unset;\n    left: 8px;\n  }\n  @supports selector(:dir(rtl)) {\n    [_nghost-%COMP%]:dir(rtl)   .addon-mod-forum-discussion.item[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n      left: unset;\n      right: unset;\n      left: 8px;\n    }\n  }\n}\n[_nghost-%COMP%]   .core-group-selector[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--spacer-color);\n}\n[_nghost-%COMP%]   .ripple-parent[_ngcontent-%COMP%] {\n  position: relative;\n}\n[_nghost-%COMP%]   .ripple-parent[_ngcontent-%COMP%]   ion-ripple-effect[_ngcontent-%COMP%] {\n  z-index: 1;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuc3RyaW5nLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuY29sb3Iuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmZ1bmN0aW9ucy5mb250LnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5taXhpbnMuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmNvbXBvbmVudHMubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9jdXN0b20ubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvZ2xvYmFscy5jdXN0b20uc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnZhcmlhYmxlcy5zY3NzIiwid2VicGFjazovLy4vc3JjL2FkZG9ucy9tb2QvZm9ydW0vY29tcG9uZW50cy9pbmRleC9pbmRleC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBOzs7O0VBQUE7QUNJQTs7Ozs7RUFBQTtBQ0RBOzs7OztFQUFBO0FDSEE7Ozs7O0VBQUE7QUFZQTs7Ozs7OztFQUFBO0FBWUE7Ozs7Ozs7RUFBQTtBQWVBOzs7Ozs7O0VBQUE7QUFlQTs7Ozs7Ozs7RUFBQTtBQ2xEQTs7Ozs7RUFBQTtBQU9BOzs7Ozs7Ozs7O0VBQUE7QUFpQkE7Ozs7Ozs7Ozs7RUFBQTtBQzFCQTs7Ozs7RUFBQTtBQ0dBOzs7O0VBQUE7QUF1TkE7O0VBQUE7QUM1TkE7Ozs7RUFBQTtBQ0FBOzs7O0VBQUE7QUFrRUE7Ozs7RUFBQTtBQzlESTtFQUNJLDZCQUFBO0FBOEdSO0FBM0dJO0VBQ0ksYUFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtBQTZHUjtBQXpHUTtFQUNJLGVBQUE7QUEyR1o7QUF6R1k7RUFDSSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtBQTJHaEI7QUF6R2dCO0VMZ1ZkLGFLL1VrQztFTGdWbEMsZ0JLaFYwQztFTGdVeEMsc0JLaFUyQztFTGtVM0Msc0JLbFVtQztBQWdIdkM7QUE5R29CO0VMOFRoQix3Qks3VCtDO0VMK1QvQyxzQksvVG9EO0VBQ2hDLHNCQUFBO0FBbUh4QjtBQTNHUTtFQUNJLGtEQUFBO0VMa1VWLGFLaFUwQjtFTGlVMUIsZ0JLalVrQztFTGlUaEMsc0JLalRtQztFTG1UbkMsc0JLblQyQjtBQWlIL0I7QUE5R1E7RUFDSSxhQUFBO0VBQ0EsbUJBQUE7QUFnSFo7QUE3R1E7RUFDSSxZQUFBO0FBK0daO0FBNUdRO0VMdVNKLHNCS3RTeUM7RUFDakMsaUJBQUE7QUErR1o7QUEzR1E7RUFDSSxpQkFBQTtBQTZHWjtBQTFHUTtFQUNJLGtCQUFBO0VMa1lWLFFLalk2QjtBQTRHL0I7QUxpUE07RUFDRTtJQUVFLHFCS2hXMEI7RUFnSGxDO0FBQ0Y7QUxzUE07RUFDRTtJQUdJLFVLM1d3QjtFQXFIbEM7RUx1Rlc7SUFrS0QsV0FBQTtJQUNBLFlBQUE7SUFFQSxTS2pYd0I7RUEwSGxDO0VMK0ZBO0lBY1c7TUF1SUQsV0FBQTtNQUNBLFlBQUE7TUFFQSxTS2pYd0I7SUFnSWhDO0VBQ0Y7QUFDRjtBQTdISTtFQUNJLHlDQUFBO0FBK0hSO0FBNUhJO0VBQ0ksa0JBQUE7QUE4SFI7QUE3SFE7RUFDSSxVQUFBO0FBK0haIiwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiBBcHAgR2xvYmFsIHZhcmlhYmxlcyBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBQbGFjZSBoZXJlIHRoZSBkaWZmZXJlbnQgZmlsZXMgeW91IHNob3VsZCBpbXBvcnQgdG8gdXNlIGdsb2JhbCB2YXJpYWJsZXMuXG4gKi9cblxuJGZvbnQtcGF0aDogXCIuLi9hc3NldHMvZm9udHNcIjtcbiRhc3NldHMtcGF0aDogXCIuLi9hc3NldHNcIjtcblxuQGltcG9ydCBcIi4vaGVscGVycy9oZWxwZXJzXCI7XG5AaW1wb3J0IFwiLi9nbG9iYWxzLmN1c3RvbVwiO1xuQGltcG9ydCBcIi4vZ2xvYmFscy52YXJpYWJsZXNcIjtcbiIsIkB1c2UgXCJzYXNzOmxpc3RcIjtcbkB1c2UgXCJzYXNzOnN0cmluZ1wiO1xuQHVzZSBcInNhc3M6bWV0YVwiO1xuXG4vKipcbiAqIEltcG9ydGVkIGlvbmljIHN0cmluZyBmdW5jdGlvbnMgZm9yIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEV4dHJhY3RlZCBmcm9tXG4gKiBodHRwczovL2dpdGh1Yi5jb20vaW9uaWMtdGVhbS9pb25pYy1mcmFtZXdvcmsvYmxvYi9tYWluL2NvcmUvc3JjL3RoZW1lcy9pb25pYy5mdW5jdGlvbnMuc3RyaW5nLnNjc3NcbiAqL1xuXG5cbi8vIFN0cmluZyBVdGlsaXR5IEZ1bmN0aW9uc1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuLy8gU3RyaW5nIFJlcGxhY2UgRnVuY3Rpb25cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBmdW5jdGlvbiBzdHItcmVwbGFjZSgkc3RyaW5nLCAkc2VhcmNoLCAkcmVwbGFjZTogXCJcIikge1xuICAkaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc2VhcmNoKTtcblxuICBAaWYgJGluZGV4IHtcbiAgICBAcmV0dXJuIHN0cmluZy5zbGljZSgkc3RyaW5nLCAxLCAkaW5kZXggLSAxKSArICRyZXBsYWNlICsgc3RyLXJlcGxhY2Uoc3RyaW5nLnNsaWNlKCRzdHJpbmcsICRpbmRleCArIHN0cmluZy5sZW5ndGgoJHNlYXJjaCkpLCAkc2VhcmNoLCAkcmVwbGFjZSk7XG4gIH1cblxuICBAcmV0dXJuICRzdHJpbmc7XG59XG5cbi8vIFN0cmluZyBTcGxpdCBGdW5jdGlvblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuXG5AZnVuY3Rpb24gc3RyLXNwbGl0KCRzdHJpbmcsICRzZXBhcmF0b3IpIHtcbiAgLy8gZW1wdHkgYXJyYXkvbGlzdFxuICAkc3BsaXQtYXJyOiAoKTtcbiAgLy8gZmlyc3QgaW5kZXggb2Ygc2VwYXJhdG9yIGluIHN0cmluZ1xuICAkaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc2VwYXJhdG9yKTtcbiAgLy8gbG9vcCB0aHJvdWdoIHN0cmluZ1xuICBAd2hpbGUgJGluZGV4ICE9IG51bGwge1xuICAgIC8vIGdldCB0aGUgc3Vic3RyaW5nIGZyb20gdGhlIGZpcnN0IGNoYXJhY3RlciB0byB0aGUgc2VwYXJhdG9yXG4gICAgJGl0ZW06IHN0cmluZy5zbGljZSgkc3RyaW5nLCAxLCAkaW5kZXggLSAxKTtcbiAgICAvLyBwdXNoIGl0ZW0gdG8gYXJyYXlcbiAgICAkc3BsaXQtYXJyOiBsaXN0LmFwcGVuZCgkc3BsaXQtYXJyLCAkaXRlbSk7XG4gICAgLy8gcmVtb3ZlIGl0ZW0gYW5kIHNlcGFyYXRvciBmcm9tIHN0cmluZ1xuICAgICRzdHJpbmc6IHN0cmluZy5zbGljZSgkc3RyaW5nLCAkaW5kZXggKyAxKTtcbiAgICAvLyBmaW5kIG5ldyBpbmRleCBvZiBzZXBhcmF0b3JcbiAgICAkaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc2VwYXJhdG9yKTtcbiAgfVxuICAvLyBhZGQgdGhlIHJlbWFpbmluZyBzdHJpbmcgdG8gbGlzdCAodGhlIGxhc3QgaXRlbSlcbiAgJHNwbGl0LWFycjogbGlzdC5hcHBlbmQoJHNwbGl0LWFyciwgJHN0cmluZyk7XG5cbiAgQHJldHVybiAkc3BsaXQtYXJyO1xufVxuXG5cbi8vIFN0cmluZyBFeHRyYWN0IEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AZnVuY3Rpb24gc3RyLWV4dHJhY3QoJHN0cmluZywgJHN0YXJ0LCAkZW5kKSB7XG4gICRzdGFydC1pbmRleDogc3RyaW5nLmluZGV4KCRzdHJpbmcsICRzdGFydCk7XG5cbiAgQGlmICRzdGFydC1pbmRleCB7XG4gICAgJHBvc3Q6IHN0cmluZy5zbGljZSgkc3RyaW5nLCAkc3RhcnQtaW5kZXggKyBzdHJpbmcubGVuZ3RoKCRzdGFydCkpO1xuICAgICRlbmQtaW5kZXg6IHN0cmluZy5pbmRleCgkcG9zdCwgJGVuZCk7XG5cbiAgICBAaWYgJGVuZC1pbmRleCB7XG4gICAgICBAcmV0dXJuIHN0cmluZy5zbGljZSgkcG9zdCwgMSwgJGVuZC1pbmRleCAtIDEpO1xuICAgIH1cbiAgfVxuXG4gIEByZXR1cm4gbnVsbDtcbn1cblxuXG4vLyBTdHJpbmcgQ29udGFpbnMgRnVuY3Rpb25cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBmdW5jdGlvbiBzdHItY29udGFpbnMoJHN0cmluZywgJG5lZWRsZSkge1xuICBAaWYgKG1ldGEudHlwZS1vZigkc3RyaW5nKSA9PSBzdHJpbmcpIHtcbiAgICBAcmV0dXJuIHN0cmluZy5pbmRleCgkc3RyaW5nLCAkbmVlZGxlKSAhPSBudWxsO1xuICB9XG5cbiAgQHJldHVybiBmYWxzZTtcbn1cblxuXG4vLyBVUkwgRW5jb2RlIEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AZnVuY3Rpb24gdXJsLWVuY29kZSgkdmFsKSB7XG4gICRzcGFjZXM6IHN0ci1yZXBsYWNlKCR2YWwsIFwiIFwiLCBcIiUyMFwiKTtcbiAgJGVuY29kZWQ6IHN0ci1yZXBsYWNlKCRzcGFjZXMsIFwiI1wiLCBcIiUyM1wiKTtcbiAgQHJldHVybiAkZW5jb2RlZDtcbn1cblxuXG4vLyBBZGQgUm9vdCBTZWxlY3RvclxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIEFkZHMgYSByb290IHNlbGVjdG9yIHVzaW5nIGhvc3QgYmFzZWQgb24gdGhlIHNlbGVjdG9yIHBhc3NlZFxuLy8gJHJvb3Q6IFRoZSBzZWxlY3RvciB0aGF0IG5lZWRzIHRvIGJlIHVwZGF0ZWQgdG8gaW5jbHVkZSB0aGUgJGFkZEhvc3RTZWxlY3Rvci5cbi8vIC0gRXhhbXBsZTogaW9uLWJ1dHRvblxuLy8gJGFkZEhvc3RTZWxlY3RvcjogVGhlIHNlbGVjdG9yIHRoYXQgaXMgdXNlZCB0byBhZGQgdGhlIGhvc3QgdG8gdGhlICRyb290IHNlbGVjdG9yLlxuLy8gLSBFeGFtcGxlOiBbZGlyPXJ0bF1cbi8vICR1c2VIb3N0Q29udGV4dDogV2hldGhlciB0byB1c2UgaG9zdC1jb250ZXh0IG9yIG5vdC4gRGVmYXVsdHMgdG8gdHJ1ZS5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblxuQGZ1bmN0aW9uIGFkZC1yb290LXNlbGVjdG9yKCRyb290LCAkYWRkSG9zdFNlbGVjdG9yLCAkdXNlSG9zdENvbnRleHQ6IHRydWUpIHtcbiAgJHNlbGVjdG9yczogc3RyLXNwbGl0KCRyb290LCBcIixcIik7XG5cbiAgJGxpc3Q6ICgpO1xuXG4gIEBlYWNoICRzZWxlY3RvciBpbiAkc2VsZWN0b3JzIHtcbiAgICAvLyBJZiB0aGUgc2VsZWN0b3IgY29udGFpbnMgOmhvc3QoIGl0IG1lYW5zIGl0IGlzIHRhcmdldGluZyBhIGNsYXNzIG9uIHRoZSBob3N0XG4gICAgLy8gZWxlbWVudCBzbyB3ZSBuZWVkIHRvIGNoYW5nZSBob3cgd2UgdGFyZ2V0IGl0OlxuICAgIC8vIEV4YW1wbGUgd2l0aCBgdXNlSG9zdENvbnRleHQ9dHJ1ZWBcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0KC5maXhlZClcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pOmhvc3QoLmZpeGVkKVxuICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSkuZml4ZWRcbiAgICAvLyAtLS1cbiAgICAvLyBFeGFtcGxlIHdpdGggYHVzZUhvc3RDb250ZXh0PWZhbHNlYFxuICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3QoLmZpeGVkKVwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAvLyAtLT4gOmhvc3QoLmZpeGVkOmRpcihydGwpKVxuICAgIEBpZiBzdHItY29udGFpbnMoJHNlbGVjdG9yLCBcIjpob3N0KFwiKSB7XG4gICAgICBAaWYgJHVzZUhvc3RDb250ZXh0IHtcbiAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdCguZml4ZWQpXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSk6aG9zdCguZml4ZWQpXG4gICAgICAgICRzaGFkb3ctZWxlbWVudDogc3RyLXJlcGxhY2UoJHNlbGVjdG9yLCBcIjpob3N0KFwiLCBcIjpob3N0LWNvbnRleHQoI3skYWRkSG9zdFNlbGVjdG9yfSk6aG9zdChcIik7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgJHNoYWRvdy1lbGVtZW50LCBjb21tYSk7XG4gICAgICB9XG5cbiAgICAgICRuZXctZWxlbWVudDogKCk7XG4gICAgICAkZWxlbWVudHM6IHN0ci1zcGxpdCgkc2VsZWN0b3IsIFwiIFwiKTtcblxuICAgICAgQGVhY2ggJGVsZW1lbnQgaW4gJGVsZW1lbnRzIHtcbiAgICAgICAgQGlmIHN0ci1jb250YWlucygkZWxlbWVudCwgXCI6aG9zdChcIikge1xuICAgICAgICAgICRzY29wZWQtZWxlbWVudDogJGVsZW1lbnQ7XG5cbiAgICAgICAgICAvLyBSZXBsYWNlIHRoZSA6aG9zdCggYW5kICkgc28gYWxsIHdlIGhhdmUgbGVmdCBpcyB0aGUgY2xhc3NcbiAgICAgICAgICAvLyBpbnNpZGUgb2YgaXQ6XG4gICAgICAgICAgLy8gOmhvc3QoLmZpeGVkKSAtPiAuZml4ZWRcbiAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzY29wZWQtZWxlbWVudCwgXCIpXCIsIFwiXCIpO1xuICAgICAgICAgICRzY29wZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJHNjb3BlZC1lbGVtZW50LCBcIjpob3N0KFwiLCBcIlwiKTtcblxuICAgICAgICAgIC8vIEFkZCB0aGUgY2xhc3MgYmFjayBpbnNpZGUgb2YgaG9zdCB3aXRoIHRoZSBhZGRIb3N0U2VsZWN0b3I6XG4gICAgICAgICAgQGlmICR1c2VIb3N0Q29udGV4dCB7XG4gICAgICAgICAgICAvLyAuZml4ZWQgLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pLmZpeGVkXG4gICAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzY29wZWQtZWxlbWVudCwgJHNjb3BlZC1lbGVtZW50LCBcIjpob3N0LWNvbnRleHQoI3skYWRkSG9zdFNlbGVjdG9yfSkjeyRzY29wZWQtZWxlbWVudH1cIik7XG4gICAgICAgICAgfSBAZWxzZSB7XG4gICAgICAgICAgICAvLyAuZml4ZWQgLT4gOmhvc3QoLmZpeGVkOmRpcihydGwpKVxuICAgICAgICAgICAgJHNjb3BlZC1lbGVtZW50OiBzdHItcmVwbGFjZSgkc2NvcGVkLWVsZW1lbnQsICRzY29wZWQtZWxlbWVudCwgXCI6aG9zdCgjeyRzY29wZWQtZWxlbWVudH0jeyRhZGRIb3N0U2VsZWN0b3J9KVwiKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0KC5maXhlZClcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pLmZpeGVkXG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCI6aG9zdCguZml4ZWQpXCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCguZml4ZWQ6ZGlyKHJ0bCkpXG4gICAgICAgICAgJG5ldy1lbGVtZW50OiBsaXN0LmFwcGVuZCgkbmV3LWVsZW1lbnQsICRzY29wZWQtZWxlbWVudCwgc3BhY2UpO1xuICAgICAgICB9IEBlbHNlIHtcbiAgICAgICAgICAvLyBBZGQgYmFjayBhbnkgc2VsZWN0b3JzIHRoYXQgZm9sbG93ZWQgdGhlIGhvc3RcbiAgICAgICAgICAvLyBhZnRlciB0cmFuc2Zvcm1pbmcgdGhlIGZpcnN0IHNlbGVjdG9yOlxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3QoLmZpeGVkKSA6OnNsb3R0ZWQoaW9uLWljb24pXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKTpob3N0KC5maXhlZCkgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSkuZml4ZWQgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3QoLmZpeGVkKSA6OnNsb3R0ZWQoaW9uLWljb24pXCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCguZml4ZWQ6ZGlyKHJ0bCkpIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAkbmV3LWVsZW1lbnQ6IGxpc3QuYXBwZW5kKCRuZXctZWxlbWVudCwgJGVsZW1lbnQsIHNwYWNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsICRuZXctZWxlbWVudCwgY29tbWEpO1xuICAgIC8vIElmIHRoZSBzZWxlY3RvciBjb250YWlucyA6aG9zdCB3aXRob3V0IGEgcGFyYW50aGVzZXNcbiAgICAvLyBpdCBtZWFucyBpdCBpcyB0YXJnZXRpbmcganVzdCB0aGUgaG9zdFxuICAgIC8vIGVsZW1lbnQgc28gd2UgY2FuIGNoYW5nZSBpdCB0byBsb29rIGZvciBob3N0LWNvbnRleHRcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0XCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKVxuICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3RcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgLy8gLS0+IDpob3N0KDpkaXIocnRsKSlcbiAgICB9IEBlbHNlIGlmIHN0ci1jb250YWlucygkc2VsZWN0b3IsIFwiOmhvc3RcIikge1xuICAgICAgJG5ldy1lbGVtZW50OiAoKTtcbiAgICAgICRlbGVtZW50czogc3RyLXNwbGl0KCRzZWxlY3RvciwgXCIgXCIpO1xuXG4gICAgICBAZWFjaCAkZWxlbWVudCBpbiAkZWxlbWVudHMge1xuICAgICAgICBAaWYgc3RyLWNvbnRhaW5zKCRlbGVtZW50LCBcIjpob3N0XCIpIHtcbiAgICAgICAgICAkdXBkYXRlZC1lbGVtZW50OiAnJztcblxuICAgICAgICAgIC8vIFJlcGxhY2UgdGhlIDpob3N0IHdpdGggdGhlIGFkZEhvc3RTZWxlY3RvcjpcbiAgICAgICAgICBAaWYgJHVzZUhvc3RDb250ZXh0IHtcbiAgICAgICAgICAgIC8vIDpob3N0IC0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKVxuICAgICAgICAgICAgJHVwZGF0ZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJGVsZW1lbnQsIFwiOmhvc3RcIiwgXCI6aG9zdC1jb250ZXh0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pXCIpO1xuICAgICAgICAgIH0gQGVsc2Uge1xuICAgICAgICAgICAgLy8gOmhvc3QgLT4gOmhvc3QoOmRpcihydGwpKVxuICAgICAgICAgICAgJHVwZGF0ZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJGVsZW1lbnQsIFwiOmhvc3RcIiwgXCI6aG9zdCgjeyRhZGRIb3N0U2VsZWN0b3J9KVwiKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBBZGQgdGhlIGZpbmFsIHNlbGVjdG9yIGFmdGVyIGFsbCB0cmFuc2Zvcm1hdGlvbnM6XG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdFwiLCBcIltkaXI9cnRsXVwiKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSlcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0XCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCg6ZGlyKHJ0bCkpXG4gICAgICAgICAgJG5ldy1lbGVtZW50OiBsaXN0LmFwcGVuZCgkbmV3LWVsZW1lbnQsICR1cGRhdGVkLWVsZW1lbnQsIHNwYWNlKTtcbiAgICAgICAgfSBAZWxzZSB7XG4gICAgICAgICAgLy8gQWRkIGJhY2sgYW55IHNlbGVjdG9ycyB0aGF0IGZvbGxvd2VkIHRoZSBob3N0XG4gICAgICAgICAgLy8gYWZ0ZXIgdHJhbnNmb3JtaW5nIHRoZSBmaXJzdCBzZWxlY3RvcjpcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0IDo6c2xvdHRlZChpb24taWNvbilcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0IDo6c2xvdHRlZChpb24taWNvbilcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgICAgICAgLy8gLS0+IDpob3N0KDpkaXIocnRsKSkgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgICRuZXctZWxlbWVudDogbGlzdC5hcHBlbmQoJG5ldy1lbGVtZW50LCAkZWxlbWVudCwgc3BhY2UpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgJG5ldy1lbGVtZW50LCBjb21tYSk7XG4gICAgLy8gSWYgdGhlIHNlbGVjdG9yIGRvZXMgbm90IGNvbnRhaW4gaG9zdCBhdCBhbGwgaXQgaXMgZWl0aGVyIGEgc2hhZG93XG4gICAgLy8gb3Igbm9ybWFsIGVsZW1lbnQgc28gbGlzdC5hcHBlbmQgYm90aCB0aGUgYWRkSG9zdFNlbGVjdG9yIGFuZCBob3N0LWNvbnRleHRcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcImlvbi1jb21wb25lbnRcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pIGlvbi1jb21wb25lbnRcbiAgICAvLyAtLT4gW2Rpcj1ydGxdIGlvbi1jb21wb25lbnRcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcImlvbi1jb21wb25lbnRcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgLy8gLS0+IGlvbi1jb21wb25lbnQ6ZGlyKHJ0bClcbiAgICB9IEBlbHNlIHtcbiAgICAgIEBpZiAoJHVzZUhvc3RDb250ZXh0KSB7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgXCI6aG9zdC1jb250ZXh0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pICN7JHNlbGVjdG9yfVwiLCBjb21tYSk7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgXCIjeyRhZGRIb3N0U2VsZWN0b3J9ICN7JHNlbGVjdG9yfVwiLCBjb21tYSk7XG4gICAgICB9IEBlbHNlIHtcbiAgICAgICAgJGxpc3Q6IGxpc3QuYXBwZW5kKCRsaXN0LCBcIiN7JHNlbGVjdG9yfSN7JGFkZEhvc3RTZWxlY3Rvcn1cIiwgY29tbWEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIEByZXR1cm4gJGxpc3Q7XG59XG4iLCJAdXNlIFwic2Fzczpjb2xvclwiO1xuQHVzZSBcInNhc3M6bWFwXCI7XG5cbi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgY29sb3IgZnVuY3Rpb25zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy90aGVtZXMvaW9uaWMuZnVuY3Rpb25zLmNvbG9yLnNjc3NcbiAqL1xuXG4vLyBHZXRzIHRoZSBhY3RpdmUgY29sb3IncyBjc3MgdmFyaWFibGUgZnJvbSBhIHZhcmlhdGlvbi4gQWxwaGEgaXMgb3B0aW9uYWwuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuLy8gRXhhbXBsZSB1c2FnZTpcbi8vIGN1cnJlbnQtY29sb3IoYmFzZSkgPT4gdmFyKC0taW9uLWNvbG9yLWJhc2UpXG4vLyBjdXJyZW50LWNvbG9yKGNvbnRyYXN0LCAwLjEpID0+IHJnYmEodmFyKC0taW9uLWNvbG9yLWNvbnRyYXN0LXJnYiksIDAuMSlcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gY3VycmVudC1jb2xvcigkdmFyaWF0aW9uLCAkYWxwaGE6IG51bGwpIHtcbiAgQGlmICRhbHBoYSA9PSBudWxsIHtcbiAgICBAcmV0dXJuIHZhcigtLWlvbi1jb2xvci0jeyR2YXJpYXRpb259KTtcbiAgfSBAZWxzZSB7XG4gICAgQHJldHVybiByZ2JhKHZhcigtLWlvbi1jb2xvci0jeyR2YXJpYXRpb259LXJnYiksICN7JGFscGhhfSk7XG4gIH1cbn1cblxuLy8gR2V0cyB0aGUgc3BlY2lmaWMgY29sb3IncyBjc3MgdmFyaWFibGUgZnJvbSB0aGUgbmFtZSBhbmQgdmFyaWF0aW9uLiBBbHBoYS9yZ2IgYXJlIG9wdGlvbmFsLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIEV4YW1wbGUgdXNhZ2U6XG4vLyBpb24tY29sb3IocHJpbWFyeSwgYmFzZSkgPT4gdmFyKC0taW9uLWNvbG9yLXByaW1hcnksICMzODgwZmYpXG4vLyBpb24tY29sb3Ioc2Vjb25kYXJ5LCBjb250cmFzdCkgPT4gdmFyKC0taW9uLWNvbG9yLXNlY29uZGFyeS1jb250cmFzdClcbi8vIGlvbi1jb2xvcihwcmltYXJ5LCBiYXNlLCAwLjUpID0+IHJnYmEodmFyKC0taW9uLWNvbG9yLXByaW1hcnktcmdiLCA1NiwgMTI4LCAyNTUpLCAwLjUpXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGlvbi1jb2xvcigkbmFtZSwgJHZhcmlhdGlvbiwgJGFscGhhOiBudWxsLCAkcmdiOiBudWxsKSB7XG4gICR2YWx1ZXM6IG1hcC5nZXQoJGNvbG9ycywgJG5hbWUpO1xuICAkdmFsdWU6IG1hcC5nZXQoJHZhbHVlcywgJHZhcmlhdGlvbik7XG4gICR2YXJpYWJsZTogLS1pb24tY29sb3ItI3skbmFtZX0tI3skdmFyaWF0aW9ufTtcblxuICBAaWYgKCR2YXJpYXRpb24gPT0gYmFzZSkge1xuICAgICR2YXJpYWJsZTogLS1pb24tY29sb3ItI3skbmFtZX07XG4gIH1cblxuICBAaWYgKCRhbHBoYSkge1xuICAgICR2YWx1ZTogY29sb3ItdG8tcmdiLWxpc3QoJHZhbHVlKTtcbiAgICBAcmV0dXJuIHJnYmEodmFyKCN7JHZhcmlhYmxlfS1yZ2IsICR2YWx1ZSksICRhbHBoYSk7XG4gIH1cbiAgQGlmICgkcmdiKSB7XG4gICAgJHZhbHVlOiBjb2xvci10by1yZ2ItbGlzdCgkdmFsdWUpO1xuICAgICR2YXJpYWJsZTogI3skdmFyaWFibGV9LXJnYjtcbiAgfVxuXG4gIEByZXR1cm4gdmFyKCN7JHZhcmlhYmxlfSwgJHZhbHVlKTtcbn1cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIGJsYWNrIHRvIGNyZWF0ZSBpdHMgc2hhZGUuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGdldC1jb2xvci1zaGFkZSgkY29sb3IpIHtcbiAgQHJldHVybiBjb2xvci5taXgoIzAwMCwgJGNvbG9yLCAxMiUpO1xufVxuXG4vLyBNaXhlcyBhIGNvbG9yIHdpdGggd2hpdGUgdG8gY3JlYXRlIGl0cyB0aW50LlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBnZXQtY29sb3ItdGludCgkY29sb3IpIHtcbiAgQHJldHVybiBjb2xvci5taXgoI2ZmZiwgJGNvbG9yLCAxMCUpO1xufVxuXG4vLyBDb252ZXJ0cyBhIGNvbG9yIHRvIGEgY29tbWEgc2VwYXJhdGVkIHJnYi5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gY29sb3ItdG8tcmdiLWxpc3QoJGNvbG9yKSB7XG4gICRyOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJyZWRcIik7XG4gICRnOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJncmVlblwiKTtcbiAgJGI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImJsdWVcIik7XG4gIEByZXR1cm4gI3skcn0sI3skZ30sI3skYn07XG59XG4iLCIvKipcbiAqIEltcG9ydGVkIGlvbmljIGNvbG9yIGZ1bmN0aW9ucyBmb3IgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogRXh0cmFjdGVkIGZyb21cbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9pb25pYy10ZWFtL2lvbmljLWZyYW1ld29yay9ibG9iL21haW4vY29yZS9zcmMvdGhlbWVzL2lvbmljLmZ1bmN0aW9ucy5mb250LnNjc3NcbiAqL1xuXG5AdXNlIFwic2FzczptYXRoXCI7XG5cbiRiYXNlbGluZVNpemU6IDE2cHggIWRlZmF1bHQ7XG4kYmFzZWxpbmVVbml0OiAxcmVtICFkZWZhdWx0O1xuXG4vKipcbiAqIENvbnZlcnQgYSBmb250IHNpemUgdG8gYSBkeW5hbWljIGZvbnQgc2l6ZS5cbiAqIEZvbnRzIHRoYXQgcGFydGljaXBhdGUgaW4gRHluYW1pYyBUeXBlIHNob3VsZCB1c2VcbiAqIGR5bmFtaWMgZm9udCBzaXplcy5cbiAqIEBwYXJhbSBzaXplIC0gVGhlIGluaXRpYWwgZm9udCBzaXplIGluY2x1ZGluZyB0aGUgdW5pdCAoaS5lLiBweCBvciBwdClcbiAqIEBwYXJhbSB1bml0IChvcHRpb25hbCkgLSBUaGUgdW5pdCB0byBjb252ZXJ0IHRvLiBVc2UgdGhpcyBpZiB5b3Ugd2FudCB0b1xuICogY29udmVydCB0byBhIHVuaXQgb3RoZXIgdGhhbiAkYmFzZWxpbmVVbml0LlxuICovXG5AZnVuY3Rpb24gZHluYW1pYy1mb250KCRzaXplLCAkdW5pdDogJGJhc2VsaW5lVW5pdCkge1xuICBAcmV0dXJuIChtYXRoLmRpdigkc2l6ZSwgJGJhc2VsaW5lU2l6ZSkpICogJHVuaXQ7XG59XG5cbi8qKlxuICogQ29udmVydCBhIGZvbnQgc2l6ZSB0byBhIGR5bmFtaWMgZm9udCBzaXplIGJ1dCBpbXBvc2VcbiAqIGEgbWF4aW11bSBmb250IHNpemUuXG4gKiBAcGFyYW0gc2l6ZSAtIFRoZSBpbml0aWFsIGZvbnQgc2l6ZSBpbmNsdWRpbmcgdGhlIHVuaXQgKGkuZS4gcHggb3IgcHQpXG4gKiBAcGFyYW0gbWF4U2NhbGUgLSBUaGUgbWF4aW11bSBzY2FsZSBvZiB0aGUgZm9udCAoaS5lLiAyLjUgZm9yIGEgbWF4aW11bSAyNTAlIHNjYWxlKS5cbiAqIEBwYXJhbSB1bml0IChvcHRpb25hbCkgLSBUaGUgdW5pdCB0byBjb252ZXJ0IHRoZSBpbml0aWFsIGZvbnQgc2l6ZSB0by4gVXNlIHRoaXMgaWYgeW91IHdhbnQgdG9cbiAqIGNvbnZlcnQgdG8gYSB1bml0IG90aGVyIHRoYW4gJGJhc2VsaW5lVW5pdC5cbiAqL1xuQGZ1bmN0aW9uIGR5bmFtaWMtZm9udC1tYXgoJHNpemUsICRtYXhTY2FsZSwgJHVuaXQ6ICRiYXNlbGluZVVuaXQpIHtcbiAgJGJhc2VTY2FsZTogZHluYW1pYy1mb250KCRzaXplLCAkdW5pdCk7XG4gICRtYXhTY2FsZTogJHNpemUgKiAkbWF4U2NhbGU7XG5cbiAgQHJldHVybiBtaW4oJGJhc2VTY2FsZSwgJG1heFNjYWxlKTtcbn1cblxuLyoqXG4gKiBDb252ZXJ0IGEgZm9udCBzaXplIHRvIGEgZHluYW1pYyBmb250IHNpemUgYnV0IGltcG9zZVxuICogYSBtaW5pbXVtIGZvbnQgc2l6ZS5cbiAqIEBwYXJhbSBzaXplIC0gVGhlIGluaXRpYWwgZm9udCBzaXplIGluY2x1ZGluZyB0aGUgdW5pdCAoaS5lLiBweCBvciBwdClcbiAqIEBwYXJhbSBtaW5TY2FsZSAtIFRoZSBtaW5pbXVtIHNjYWxlIG9mIHRoZSBmb250IChpLmUuIDAuOCBmb3IgYSBtaW5pbXVtIDgwJSBzY2FsZSkuXG4gKiBAcGFyYW0gdW5pdCAob3B0aW9uYWwpIC0gVGhlIHVuaXQgdG8gY29udmVydCB0aGUgaW5pdGlhbCBmb250IHNpemUgdG8uIFVzZSB0aGlzIGlmIHlvdSB3YW50IHRvXG4gKiBjb252ZXJ0IHRvIGEgdW5pdCBvdGhlciB0aGFuICRiYXNlbGluZVVuaXQuXG4gKi9cbkBmdW5jdGlvbiBkeW5hbWljLWZvbnQtbWluKCRtaW5TY2FsZSwgJHNpemUsICR1bml0OiAkYmFzZWxpbmVVbml0KSB7XG4gICRiYXNlU2NhbGU6IGR5bmFtaWMtZm9udCgkc2l6ZSwgJHVuaXQpO1xuICAkbWluU2NhbGU6ICRzaXplICogJG1pblNjYWxlO1xuXG4gIEByZXR1cm4gbWF4KCRtaW5TY2FsZSwgJGJhc2VTY2FsZSk7XG59XG5cbi8qKlxuICogQ29udmVydCBhIGZvbnQgc2l6ZSB0byBhIGR5bmFtaWMgZm9udCBzaXplIGJ1dCBpbXBvc2VcbiAqIG1heGltdW0gYW5kIG1pbmltdW0gZm9udCBzaXplcy5cbiAqIEBwYXJhbSBzaXplIC0gVGhlIGluaXRpYWwgZm9udCBzaXplIGluY2x1ZGluZyB0aGUgdW5pdCAoaS5lLiBweCBvciBwdClcbiAqIEBwYXJhbSBtaW5TY2FsZSAtIFRoZSBtaW5pbXVtIHNjYWxlIG9mIHRoZSBmb250IChpLmUuIDAuOCBmb3IgYSBtaW5pbXVtIDgwJSBzY2FsZSkuXG4gKiBAcGFyYW0gbWF4U2NhbGUgLSBUaGUgbWF4aW11bSBzY2FsZSBvZiB0aGUgZm9udCAoaS5lLiAyLjUgZm9yIGEgbWF4aW11bSAyNTAlIHNjYWxlKS5cbiAqIEBwYXJhbSB1bml0IChvcHRpb25hbCkgLSBUaGUgdW5pdCB0byBjb252ZXJ0IHRoZSBpbml0aWFsIGZvbnQgc2l6ZSB0by4gVXNlIHRoaXMgaWYgeW91IHdhbnQgdG9cbiAqIGNvbnZlcnQgdG8gYSB1bml0IG90aGVyIHRoYW4gJGJhc2VsaW5lVW5pdC5cbiAqL1xuQGZ1bmN0aW9uIGR5bmFtaWMtZm9udC1jbGFtcCgkbWluU2NhbGUsICRiYXNlU2l6ZSwgJG1heFNjYWxlLCAkdW5pdDogJGJhc2VsaW5lVW5pdCkge1xuICAkYmFzZVNjYWxlOiBkeW5hbWljLWZvbnQoJGJhc2VTaXplLCAkdW5pdCk7XG4gICRtYXhTY2FsZTogJGJhc2VTaXplICogJG1heFNjYWxlO1xuICAkbWluU2NhbGU6ICRiYXNlU2l6ZSAqICRtaW5TY2FsZTtcblxuICBAcmV0dXJuIGNsYW1wKCRtaW5TY2FsZSwgJGJhc2VTY2FsZSwgJG1heFNjYWxlKTtcbn1cbiIsIkB1c2UgXCJzYXNzOmxpc3RcIjtcbkB1c2UgXCJzYXNzOm1hcFwiO1xuQHVzZSBcInNhc3M6c3RyaW5nXCI7XG5cbi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgbWl4aW5zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy90aGVtZXMvaW9uaWMubWl4aW5zLnNjc3NcbiAqL1xuXG4vKipcbiAqIEEgaGV1cmlzdGljIHRoYXQgYXBwbGllcyBDU1MgdG8gdGFibGV0XG4gKiB2aWV3cG9ydHMuXG4gKlxuICogVXNhZ2U6XG4gKiBAaW5jbHVkZSB0YWJsZXQtdmlld3BvcnQoKSB7XG4gKiAgIDpob3N0IHtcbiAqICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBncmVlbjtcbiAqICAgfVxuICogfVxuICovXG4gQG1peGluIHRhYmxldC12aWV3cG9ydCgpIHtcbiAgQG1lZGlhIHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY4cHgpIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG4vKipcbiAqIEEgaGV1cmlzdGljIHRoYXQgYXBwbGllcyBDU1MgdG8gbW9iaWxlXG4gKiB2aWV3cG9ydHMgKGkuZS4gcGhvbmVzLCBub3QgdGFibGV0cykuXG4gKlxuICogVXNhZ2U6XG4gKiBAaW5jbHVkZSBtb2JpbGUtdmlld3BvcnQoKSB7XG4gKiAgIDpob3N0IHtcbiAqICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBibHVlO1xuICogICB9XG4gKiB9XG4gKi9cbkBtaXhpbiBtb2JpbGUtdmlld3BvcnQoKSB7XG4gIEBtZWRpYSBzY3JlZW4gYW5kIChtYXgtd2lkdGg6IDc2N3B4KSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuQG1peGluIGlucHV0LWNvdmVyKCkge1xuICBAaW5jbHVkZSBwb3NpdGlvbigwLCBudWxsLCBudWxsLCAwKTtcbiAgQGluY2x1ZGUgbWFyZ2luKDApO1xuXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcblxuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xuXG4gIGJvcmRlcjogMDtcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gIGN1cnNvcjogcG9pbnRlcjtcblxuICBhcHBlYXJhbmNlOiBub25lO1xuICBvdXRsaW5lOiBub25lO1xuXG4gICY6Oi1tb3otZm9jdXMtaW5uZXIge1xuICAgIGJvcmRlcjogMDtcbiAgfVxufVxuXG5AbWl4aW4gdmlzdWFsbHktaGlkZGVuKCkge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG5cbiAgdG9wOiAwO1xuICBsZWZ0OiAwO1xuICByaWdodDogMDtcbiAgYm90dG9tOiAwO1xuXG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG5cbiAgbWFyZ2luOiAwO1xuICBwYWRkaW5nOiAwO1xuXG4gIGJvcmRlcjogMDtcbiAgb3V0bGluZTogMDtcbiAgY2xpcDogcmVjdCgwIDAgMCAwKTtcblxuICBvcGFjaXR5OiAwO1xuICBvdmVyZmxvdzogaGlkZGVuO1xuXG4gIC13ZWJraXQtYXBwZWFyYW5jZTogbm9uZTtcbiAgLW1vei1hcHBlYXJhbmNlOiBub25lO1xufVxuXG5AbWl4aW4gdGV4dC1pbmhlcml0KCkge1xuICBmb250LWZhbWlseTogaW5oZXJpdDtcbiAgZm9udC1zaXplOiBpbmhlcml0O1xuICBmb250LXN0eWxlOiBpbmhlcml0O1xuICBmb250LXdlaWdodDogaW5oZXJpdDtcbiAgbGV0dGVyLXNwYWNpbmc6IGluaGVyaXQ7XG4gIHRleHQtZGVjb3JhdGlvbjogaW5oZXJpdDtcbiAgdGV4dC1pbmRlbnQ6IGluaGVyaXQ7XG4gIHRleHQtb3ZlcmZsb3c6IGluaGVyaXQ7XG4gIHRleHQtdHJhbnNmb3JtOiBpbmhlcml0O1xuICB0ZXh0LWFsaWduOiBpbmhlcml0O1xuICB3aGl0ZS1zcGFjZTogaW5oZXJpdDtcbiAgY29sb3I6IGluaGVyaXQ7XG59XG5cbkBtaXhpbiBidXR0b24tc3RhdGUoKSB7XG4gIEBpbmNsdWRlIHBvc2l0aW9uKDAsIDAsIDAsIDApO1xuXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcblxuICBjb250ZW50OiBcIlwiO1xuXG4gIG9wYWNpdHk6IDA7XG59XG5cbi8vIEZvbnQgc21vb3RoaW5nXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AbWl4aW4gZm9udC1zbW9vdGhpbmcoKSB7XG4gIC1tb3otb3N4LWZvbnQtc21vb3RoaW5nOiBncmF5c2NhbGU7XG4gIC13ZWJraXQtZm9udC1zbW9vdGhpbmc6IGFudGlhbGlhc2VkO1xufVxuXG4vLyBHZXQgdGhlIGtleSBmcm9tIGEgbWFwIGJhc2VkIG9uIHRoZSBpbmRleFxuQGZ1bmN0aW9uIGluZGV4LXRvLWtleSgkbWFwLCAkaW5kZXgpIHtcbiAgJGtleXM6IG1hcC5rZXlzKCRtYXApO1xuXG4gIEByZXR1cm4gbGlzdC5udGgoJGtleXMsICRpbmRleCk7XG59XG5cblxuLy8gQnJlYWtwb2ludCBNaXhpbnNcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4vLyBCcmVha3BvaW50IHZpZXdwb3J0IHNpemVzIGFuZCBtZWRpYSBxdWVyaWVzLlxuLy9cbi8vIEJyZWFrcG9pbnRzIGFyZSBkZWZpbmVkIGFzIGEgbWFwIG9mIChuYW1lOiBtaW5pbXVtIHdpZHRoKSwgb3JkZXIgZnJvbSBzbWFsbCB0byBsYXJnZTpcbi8vXG4vLyAgICAoeHM6IDAsIHNtOiA1NzZweCwgbWQ6IDc2OHB4LCBsZzogOTkycHgsIHhsOiAxMjAwcHgpXG4vL1xuLy8gVGhlIG1hcCBkZWZpbmVkIGluIHRoZSBgJHNjcmVlbi1icmVha3BvaW50c2AgZ2xvYmFsIHZhcmlhYmxlIGlzIHVzZWQgYXMgdGhlIGAkYnJlYWtwb2ludHNgIGFyZ3VtZW50IGJ5IGRlZmF1bHQuXG5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4vLyBNaW5pbXVtIGJyZWFrcG9pbnQgd2lkdGguIE51bGwgZm9yIHRoZSBzbWFsbGVzdCAoZmlyc3QpIGJyZWFrcG9pbnQuXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1taW4oc20sICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICA1NzZweFxuQGZ1bmN0aW9uIGJyZWFrcG9pbnQtbWluKCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgJG1pbjogbWFwLmdldCgkYnJlYWtwb2ludHMsICRuYW1lKTtcblxuICBAcmV0dXJuIGlmKCRuYW1lICE9IGluZGV4LXRvLWtleSgkYnJlYWtwb2ludHMsIDEpLCAkbWluLCBudWxsKTtcbn1cblxuLy8gUmV0dXJucyBhIGJsYW5rIHN0cmluZyBpZiBzbWFsbGVzdCBicmVha3BvaW50LCBvdGhlcndpc2UgcmV0dXJucyB0aGUgbmFtZSB3aXRoIGEgZGFzaCBpbmZyb250LlxuLy8gVXNlZnVsIGZvciBtYWtpbmcgcmVzcG9uc2l2ZSB1dGlsaXRpZXMuXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1pbmZpeCh4cywgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIFwiXCIgIChSZXR1cm5zIGEgYmxhbmsgc3RyaW5nKVxuLy8gICAgPj4gYnJlYWtwb2ludC1pbmZpeChzbSwgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIFwiLXNtXCJcbkBmdW5jdGlvbiBicmVha3BvaW50LWluZml4KCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgQHJldHVybiBpZihicmVha3BvaW50LW1pbigkbmFtZSwgJGJyZWFrcG9pbnRzKSA9PSBudWxsLCBcIlwiLCBcIi0jeyRuYW1lfVwiKTtcbn1cblxuLy8gTWVkaWEgb2YgYXQgbGVhc3QgdGhlIG1pbmltdW0gYnJlYWtwb2ludCB3aWR0aC4gTm8gcXVlcnkgZm9yIHRoZSBzbWFsbGVzdCBicmVha3BvaW50LlxuLy8gTWFrZXMgdGhlIEBjb250ZW50IGFwcGx5IHRvIHRoZSBnaXZlbiBicmVha3BvaW50IGFuZCB3aWRlci5cbkBtaXhpbiBtZWRpYS1icmVha3BvaW50LXVwKCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgJG1pbjogYnJlYWtwb2ludC1taW4oJG5hbWUsICRicmVha3BvaW50cyk7XG4gIEBpZiAkbWluIHtcbiAgICBAbWVkaWEgKG1pbi13aWR0aDogJG1pbikge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG4vLyBOYW1lIG9mIHRoZSBuZXh0IGJyZWFrcG9pbnQsIG9yIG51bGwgZm9yIHRoZSBsYXN0IGJyZWFrcG9pbnQuXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1uZXh0KHNtKVxuLy8gICAgbWRcbi8vICAgID4+IGJyZWFrcG9pbnQtbmV4dChzbSwgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIG1kXG4vLyAgICA+PiBicmVha3BvaW50LW5leHQoc20sICRicmVha3BvaW50LW5hbWVzOiAoeHMgc20gbWQgbGcgeGwpKVxuLy8gICAgbWRcbkBmdW5jdGlvbiBicmVha3BvaW50LW5leHQoJG5hbWUsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cywgJGJyZWFrcG9pbnQtbmFtZXM6IG1hcC5rZXlzKCRicmVha3BvaW50cykpIHtcbiAgJG46IGluZGV4KCRicmVha3BvaW50LW5hbWVzLCAkbmFtZSk7XG4gIEByZXR1cm4gaWYoJG4gPCBsaXN0Lmxlbmd0aCgkYnJlYWtwb2ludC1uYW1lcyksIGxpc3QubnRoKCRicmVha3BvaW50LW5hbWVzLCAkbiArIDEpLCBudWxsKTtcbn1cblxuLy8gTWF4aW11bSBicmVha3BvaW50IHdpZHRoLiBOdWxsIGZvciB0aGUgc21hbGxlc3QgKGZpcnN0KSBicmVha3BvaW50LlxuLy8gVGhlIG1heGltdW0gdmFsdWUgaXMgcmVkdWNlZCBieSAwLjAycHggdG8gd29yayBhcm91bmQgdGhlIGxpbWl0YXRpb25zIG9mXG4vLyBgbWluLWAgYW5kIGBtYXgtYCBwcmVmaXhlcyBhbmQgdmlld3BvcnRzIHdpdGggZnJhY3Rpb25hbCB3aWR0aHMuXG4vL1xuLy8gU2VlIGh0dHBzOi8vd3d3LnczLm9yZy9UUi9tZWRpYXF1ZXJpZXMtNC8jbXEtbWluLW1heFxuLy8gVXNlcyAwLjAycHggcmF0aGVyIHRoYW4gMC4wMXB4IHRvIHdvcmsgYXJvdW5kIGEgY3VycmVudCByb3VuZGluZyBidWcgaW4gU2FmYXJpLlx0Ly8gVXNlcyAwLjAycHggcmF0aGVyIHRoYW4gMC4wMXB4IHRvIHdvcmsgYXJvdW5kIGEgY3VycmVudCByb3VuZGluZyBidWcgaW4gU2FmYXJpLlxuLy8gU2VlIGh0dHBzOi8vYnVncy53ZWJraXQub3JnL3Nob3dfYnVnLmNnaT9pZD0xNzgyNjFcdC8vIFNlZSBodHRwczovL2J1Z3Mud2Via2l0Lm9yZy9zaG93X2J1Zy5jZ2k/aWQ9MTc4MjYxXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1tYXgobWQsICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICA3NjcuOThweFxuQGZ1bmN0aW9uIGJyZWFrcG9pbnQtbWF4KCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgJG1heDogbWFwLmdldCgkYnJlYWtwb2ludHMsICRuYW1lKTtcbiAgQHJldHVybiBpZigkbWF4IGFuZCAkbWF4ID4gMCwgJG1heCAtIC4wMiwgbnVsbCk7XG59XG5cbi8vIE1lZGlhIG9mIGF0IG1vc3QgdGhlIG1heGltdW0gYnJlYWtwb2ludCB3aWR0aC4gTm8gcXVlcnkgZm9yIHRoZSBsYXJnZXN0IGJyZWFrcG9pbnQuXG4vLyBNYWtlcyB0aGUgQGNvbnRlbnQgYXBwbHkgdG8gdGhlIGdpdmVuIGJyZWFrcG9pbnQgYW5kIG5hcnJvd2VyLlxuQG1peGluIG1lZGlhLWJyZWFrcG9pbnQtZG93bigkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gICRtYXg6IGJyZWFrcG9pbnQtbWF4KCRuYW1lLCAkYnJlYWtwb2ludHMpO1xuICBAaWYgJG1heCB7XG4gICAgQG1lZGlhIChtYXgtd2lkdGg6ICRtYXgpIHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuXG4vLyBUZXh0IERpcmVjdGlvbiAtIGx0ciAvIHJ0bFxuLy9cbi8vIENTUyBkZWZhdWx0cyB0byB1c2UgdGhlIGx0ciBjc3MsIGFuZCBhZGRzIFtkaXI9cnRsXSBzZWxlY3RvcnNcbi8vIHRvIG92ZXJyaWRlIGx0ciBkZWZhdWx0cy5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQG1peGluIG11bHRpLWRpcigpIHtcbiAgQGNvbnRlbnQ7XG5cbiAgLy8gJHJvb3Q6ICN7Jn07XG4gIC8vIEBhdC1yb290IFtkaXJdIHtcbiAgLy8gICAjeyRyb290fSB7XG4gIC8vICAgICBAY29udGVudDtcbiAgLy8gICB9XG4gIC8vIH1cbn1cblxuQG1peGluIHJ0bCgpIHtcbiAgJHJvb3Q6ICN7Jn07XG5cbiAgJHJvb3RTcGxpdDogc3RyLXNwbGl0KCRyb290LCBcIixcIik7XG4gICRzZWxlY3RvcnM6ICN7YWRkLXJvb3Qtc2VsZWN0b3IoJHJvb3QsIFwiW2Rpcj1ydGxdXCIpfTtcbiAgJHNlbGVjdG9yc1NwbGl0OiBzdHItc3BsaXQoJHNlbGVjdG9ycywgXCIsXCIpO1xuXG4gICRob3N0Q29udGV4dFNlbGVjdG9yczogKCk7XG4gICRyZXN0U2VsZWN0b3JzOiAoKTtcbiAgJGRpclNlbGVjdG9yczogKCk7XG5cbiAgLy8gU2VsZWN0b3JzIG11c3QgYmUgc3BsaXQgaW50byBpbmRpdmlkdWFsIHNlbGVjdG9ycyBpbiBjYXNlIHRoZSBicm93c2VyXG4gIC8vIGRvZXNuJ3Qgc3VwcG9ydCBhIHNwZWNpZmljIHNlbGVjdG9yLlxuICAvLyBGb3IgZXhhbXBsZSwgRmlyZWZveCBhbmQgU2FmYXJpIGRvZXNuJ3Qgc3VwcG9ydCBgOmhvc3QtY29udGV4dCgpYC5cbiAgLy8gSWYgYW4gaW52YWxpZCBzZWxlY3RvciBpcyB1c2VkLCB0aGVuIHRoZSBlbnRpcmUgZ3JvdXAgb2Ygc2VsZWN0b3JzXG4gIC8vIHdpbGwgYmUgaWdub3JlZC5cbiAgLy8gQGxpbmsgaHR0cHM6Ly93d3cudzMub3JnL1RSL3NlbGVjdG9ycy0zLyNncm91cGluZ1xuICBAZWFjaCAkc2VsZWN0b3IgaW4gJHNlbGVjdG9yc1NwbGl0IHtcbiAgICAvLyBHcm91cCB0aGUgc2VsZWN0b3JzIGJhY2sgaW50byBhIHNpbmdsZSBzZWxlY3RvciB0byBvcHRpbWl6ZSB0aGUgb3V0cHV0LlxuICAgIEBpZiBzdHJpbmcuaW5kZXgoJHNlbGVjdG9yLCBcIjpob3N0LWNvbnRleHRcIikge1xuICAgICAgJGhvc3RDb250ZXh0U2VsZWN0b3JzOiBsaXN0LmFwcGVuZCgkaG9zdENvbnRleHRTZWxlY3RvcnMsICRzZWxlY3RvciwgY29tbWEpO1xuICAgIH0gQGVsc2Uge1xuICAgICAgLy8gR3JvdXAgdGhlIHNlbGVjdG9ycyBiYWNrIGludG8gYSBzaW5nbGUgc2VsZWN0b3IgdG8gb3B0aW1pemUgdGhlIG91dHB1dC5cbiAgICAgICRyZXN0U2VsZWN0b3JzOiBsaXN0LmFwcGVuZCgkcmVzdFNlbGVjdG9ycywgJHNlbGVjdG9yLCBjb21tYSk7XG4gICAgfVxuICB9XG5cbiAgLy8gU3VwcG9ydGVkIGJ5IENocm9tZS5cbiAgQGlmIGxpc3QubGVuZ3RoKCRob3N0Q29udGV4dFNlbGVjdG9ycykgPiAwIHtcbiAgICBAYXQtcm9vdCAjeyRob3N0Q29udGV4dFNlbGVjdG9yc30ge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9XG5cbiAgLy8gU3VwcG9ydGVkIGJ5IGFsbCBicm93c2Vycy5cbiAgQGlmIGxpc3QubGVuZ3RoKCRyZXN0U2VsZWN0b3JzKSA+IDAge1xuICAgIEBhdC1yb290ICN7JHJlc3RTZWxlY3RvcnN9IHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfVxuXG4gIC8vIElmIGJyb3dzZXIgY2FuIHN1cHBvcnQgYDpkaXIoKWAsIHRoZW4gYWRkIHRoZSBgOmRpcigpYCBzZWxlY3RvcnMuXG4gIEBzdXBwb3J0cyBzZWxlY3Rvcig6ZGlyKHJ0bCkpIHtcbiAgICAvLyBBZGRpbmcgOmRpcigpIGluIGNhc2UgdGhlIGJyb3dzZXIgZG9lc24ndCBzdXBwb3J0IGA6aG9zdC1jb250ZXh0KClgIGFuZCBkb2VzIHN1cHBvcnQgYDpkaXIoKWAuXG4gICAgLy8gYDpob3N0LWNvbnRleHQoKWAgaXMgYWRkZWQ6XG4gICAgLy8gLSB0aHJvdWdoIHRoZSBgYWRkLXJvb3Qtc2VsZWN0b3IoKWAgZnVuY3Rpb24uXG4gICAgLy8gLSBmaXJzdCBzbyB0aGF0IGl0IHRha2VzIHByZWNlZGVuY2Ugb3ZlciBgOmRpcigpYC5cbiAgICAvLyBGb3IgZXhhbXBsZSxcbiAgICAvLyAtIEZpcmVmb3ggZG9lc24ndCBzdXBwb3J0IGA6aG9zdC1jb250ZXh0KClgLCBidXQgZG9lcyBzdXBwb3J0IGA6ZGlyKClgLlxuICAgIC8vIC0gU2FmYXJpIGRvZXNuJ3Qgc3VwcG9ydCBgOmhvc3QtY29udGV4dCgpYCwgYnV0IFNhZmFyaSAxNi40KyBzdXBwb3J0cyBgOmRpcigpYFxuICAgIC8vIEBsaW5rIGh0dHBzOi8vd2Via2l0Lm9yZy9ibG9nLzEzOTY2L3dlYmtpdC1mZWF0dXJlcy1pbi1zYWZhcmktMTYtNC9cbiAgICAvLyAtLSBIb3dldmVyLCB0aGVyZSBpcyBhIFdlYmtpdCBidWcgb24gdjE2IHRoYXQgcHJldmVudHMgYDpkaXIoKWAgZnJvbSB3b3JraW5nIHdoZW5cbiAgICAvLyAtLSB0aGUgYXBwIGRpcmVjdGlvbiBpcyBjaGFuZ2VkIGR5bmFtaWNhbGx5LiB2MTcrIHdvcmtzIGZpbmUuXG4gICAgLy8gLS0gQGxpbmsgaHR0cHM6Ly9idWdzLndlYmtpdC5vcmcvc2hvd19idWcuY2dpP2lkPTI1NzEzM1xuXG4gICAgLy8gU3VwcG9ydGVkIGJ5IEZpcmVmb3guXG4gICAgQGF0LXJvb3QgI3thZGQtcm9vdC1zZWxlY3Rvcigkcm9vdCwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpfSB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIGx0cigpIHtcbiAgQGNvbnRlbnQ7XG59XG5cblxuLy8gU1ZHIEJhY2tncm91bmQgSW1hZ2UgTWl4aW5cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3ZnXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gc3ZnLWJhY2tncm91bmQtaW1hZ2UoJHN2ZywgJGZsaXAtcnRsOiBmYWxzZSkge1xuICAkdXJsOiB1cmwtZW5jb2RlKCRzdmcpO1xuICAkdmlld0JveDogc3RyLXNwbGl0KHN0ci1leHRyYWN0KCRzdmcsIFwidmlld0JveD0nXCIsIFwiJ1wiKSwgXCIgXCIpO1xuXG4gIEBpZiAkZmxpcC1ydGwgIT0gdHJ1ZSBvciAkdmlld0JveCA9PSBudWxsIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoXCJkYXRhOmltYWdlL3N2Zyt4bWw7Y2hhcnNldD11dGYtOCwjeyR1cmx9XCIpO1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgJHRyYW5zZm9ybTogXCJ0cmFuc2Zvcm09J3RyYW5zbGF0ZSgje2xpc3QubnRoKCR2aWV3Qm94LCAzKX0sIDApIHNjYWxlKC0xLCAxKSdcIjtcbiAgICAkZmxpcHBlZC11cmw6ICRzdmc7XG4gICAgJGZsaXBwZWQtdXJsOiBzdHItcmVwbGFjZSgkZmxpcHBlZC11cmwsIFwiPHBhdGhcIiwgXCI8cGF0aCAjeyR0cmFuc2Zvcm19XCIpO1xuICAgICRmbGlwcGVkLXVybDogc3RyLXJlcGxhY2UoJGZsaXBwZWQtdXJsLCBcIjxsaW5lXCIsIFwiPGxpbmUgI3skdHJhbnNmb3JtfVwiKTtcbiAgICAkZmxpcHBlZC11cmw6IHN0ci1yZXBsYWNlKCRmbGlwcGVkLXVybCwgXCI8cG9seWdvblwiLCBcIjxwb2x5Z29uICN7JHRyYW5zZm9ybX1cIik7XG4gICAgJGZsaXBwZWQtdXJsOiB1cmwtZW5jb2RlKCRmbGlwcGVkLXVybCk7XG5cbiAgICBAaW5jbHVkZSBsdHIgKCkge1xuICAgICAgYmFja2dyb3VuZC1pbWFnZTogdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sO2NoYXJzZXQ9dXRmLTgsI3skdXJsfVwiKTtcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgYmFja2dyb3VuZC1pbWFnZTogdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sO2NoYXJzZXQ9dXRmLTgsI3skZmxpcHBlZC11cmx9XCIpO1xuICAgIH1cbiAgfVxufVxuXG4vLyBBZGQgcHJvcGVydHkgaG9yaXpvbnRhbFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwcm9wZXJ0eS1ob3Jpem9udGFsKCRwcm9wLCAkc3RhcnQsICRlbmQ6ICRzdGFydCkge1xuICBAaWYgJHN0YXJ0ID09IDAgYW5kICRlbmQgPT0gMCB7XG4gICAgI3skcHJvcH0tbGVmdDogJHN0YXJ0O1xuICAgICN7JHByb3B9LXJpZ2h0OiAkZW5kO1xuXG4gIH0gQGVsc2Uge1xuICAgIC13ZWJraXQtI3skcHJvcH0tc3RhcnQ6ICRzdGFydDtcbiAgICAjeyRwcm9wfS1pbmxpbmUtc3RhcnQ6ICRzdGFydDtcbiAgICAtd2Via2l0LSN7JHByb3B9LWVuZDogJGVuZDtcbiAgICAjeyRwcm9wfS1pbmxpbmUtZW5kOiAkZW5kO1xuICB9XG59XG5cbi8vIEFkZCBwcm9wZXJ0eSBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkcHJvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbVxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtib29sZWFufSAkY29udGVudCBpbmNsdWRlIGNvbnRlbnQgb3IgdXNlIGRlZmF1bHRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwcm9wZXJ0eSgkcHJvcCwgJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gICN7JHByb3B9LXRvcDogJHRvcDtcbiAgI3skcHJvcH0tYm90dG9tOiAkYm90dG9tO1xuICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKCRwcm9wLCAkc3RhcnQsICRlbmQpO1xufVxuXG4vLyBBZGQgcGFkZGluZyBob3Jpem9udGFsXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHBhZGRpbmctaG9yaXpvbnRhbCgkc3RhcnQsICRlbmQ6ICRzdGFydCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKHBhZGRpbmcsICRzdGFydCwgJGVuZCk7XG59XG5cbi8vIEFkZCBwYWRkaW5nIGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbVxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHBhZGRpbmcoJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5KHBhZGRpbmcsICR0b3AsICRlbmQsICRib3R0b20sICRzdGFydCk7XG59XG5cbi8vIEFkZCBtYXJnaW4gaG9yaXpvbnRhbFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBtYXJnaW4taG9yaXpvbnRhbCgkc3RhcnQsICRlbmQ6ICRzdGFydCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKG1hcmdpbiwgJHN0YXJ0LCAkZW5kKTtcbn1cblxuLy8gQWRkIG1hcmdpbiBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBtYXJnaW4oJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5KG1hcmdpbiwgJHRvcCwgJGVuZCwgJGJvdHRvbSwgJHN0YXJ0KTtcbn1cblxuLy8gQWRkIHBvc2l0aW9uIGhvcml6b250YWxcbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnQgLSBhbW91bnQgdG8gcG9zaXRpb24gc3RhcnRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kIC0gYW1vdW50IHRvIGxlZnQ6IDA7IGVuZFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHBvc2l0aW9uLWhvcml6b250YWwoJHN0YXJ0OiBudWxsLCAkZW5kOiBudWxsKSB7XG4gIEBpZiAkc3RhcnQgPT0gJGVuZCB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgbGVmdDogJHN0YXJ0O1xuICAgICAgcmlnaHQ6ICRlbmQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAYXQtcm9vdCB7XG4gICAgICBAc3VwcG9ydHMgKGluc2V0LWlubGluZS1zdGFydDogMCkge1xuICAgICAgICAmIHtcbiAgICAgICAgICBpbnNldC1pbmxpbmUtc3RhcnQ6ICRzdGFydDtcbiAgICAgICAgICBpbnNldC1pbmxpbmUtZW5kOiAkZW5kO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVE9ETyBGVy0zNzY2XG4gICAgQGF0LXJvb3Qge1xuICAgICAgQHN1cHBvcnRzIG5vdCAoaW5zZXQtaW5saW5lLXN0YXJ0OiAwKSB7XG4gICAgICAgICYge1xuICAgICAgICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgICAgICAgIGxlZnQ6ICRzdGFydDtcbiAgICAgICAgICAgIHJpZ2h0OiAkZW5kO1xuICAgICAgICAgIH1cbiAgICAgICAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICAgICAgICBsZWZ0OiB1bnNldDtcbiAgICAgICAgICAgIHJpZ2h0OiB1bnNldDtcblxuICAgICAgICAgICAgbGVmdDogJGVuZDtcbiAgICAgICAgICAgIHJpZ2h0OiAkc3RhcnQ7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbi8vIEFkZCBwb3NpdGlvbiBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwb3NpdGlvbigkdG9wOiBudWxsLCAkZW5kOiBudWxsLCAkYm90dG9tOiBudWxsLCAkc3RhcnQ6IG51bGwpIHtcbiAgdG9wOiAkdG9wO1xuICBib3R0b206ICRib3R0b207XG4gIEBpbmNsdWRlIHBvc2l0aW9uLWhvcml6b250YWwoJHN0YXJ0LCAkZW5kKTtcbn1cblxuLy8gQWRkIGJvcmRlciBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBib3JkZXIoJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5KGJvcmRlciwgJHRvcCwgJGVuZCwgJGJvdHRvbSwgJHN0YXJ0KTtcbn1cblxuLy8gQWRkIGJvcmRlciByYWRpdXMgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcC1zdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3AtZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbS1lbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tLXN0YXJ0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gYm9yZGVyLXJhZGl1cygkdG9wLXN0YXJ0LCAkdG9wLWVuZDogJHRvcC1zdGFydCwgJGJvdHRvbS1lbmQ6ICR0b3Atc3RhcnQsICRib3R0b20tc3RhcnQ6ICR0b3AtZW5kKSB7XG4gIEBpZiAkdG9wLXN0YXJ0ID09ICR0b3AtZW5kIGFuZCAkdG9wLXN0YXJ0ID09ICRib3R0b20tZW5kIGFuZCAkdG9wLXN0YXJ0ID09ICRib3R0b20tc3RhcnQge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIGJvcmRlci1yYWRpdXM6ICR0b3Atc3RhcnQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICBib3JkZXItdG9wLWxlZnQtcmFkaXVzOiAkdG9wLXN0YXJ0O1xuICAgICAgYm9yZGVyLXRvcC1yaWdodC1yYWRpdXM6ICR0b3AtZW5kO1xuICAgICAgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6ICRib3R0b20tZW5kO1xuICAgICAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogJGJvdHRvbS1zdGFydDtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICBib3JkZXItdG9wLWxlZnQtcmFkaXVzOiAkdG9wLWVuZDtcbiAgICAgIGJvcmRlci10b3AtcmlnaHQtcmFkaXVzOiAkdG9wLXN0YXJ0O1xuICAgICAgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6ICRib3R0b20tc3RhcnQ7XG4gICAgICBib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOiAkYm90dG9tLWVuZDtcbiAgICB9XG4gIH1cbn1cblxuLy8gQWRkIGRpcmVjdGlvbiBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZGlyIC0gRGlyZWN0aW9uIG9uIExUUlxuQG1peGluIGRpcmVjdGlvbigkZGlyKSB7XG4gICRvdGhlci1kaXI6IG51bGw7XG5cbiAgQGlmICRkaXIgPT0gbHRyIHtcbiAgICAkb3RoZXItZGlyOiBydGw7XG4gIH0gQGVsc2Uge1xuICAgICRvdGhlci1kaXI6IGx0cjtcbiAgfVxuXG4gIEBpbmNsdWRlIGx0cigpIHtcbiAgICBkaXJlY3Rpb246ICRkaXI7XG4gIH1cbiAgQGluY2x1ZGUgcnRsKCkge1xuICAgIGRpcmVjdGlvbjogJG90aGVyLWRpcjtcbiAgfVxufVxuXG4vLyBBZGQgZmxvYXQgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHNpZGVcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZGVjb3JhdG9yIC0gIWltcG9ydGFudFxuQG1peGluIGZsb2F0KCRzaWRlLCAkZGVjb3JhdG9yOiBudWxsKSB7XG4gIEBpZiAkc2lkZSA9PSBzdGFydCB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgZmxvYXQ6IGxlZnQgJGRlY29yYXRvcjtcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgZmxvYXQ6IHJpZ2h0ICRkZWNvcmF0b3I7XG4gICAgfVxuICB9IEBlbHNlIGlmICRzaWRlID09IGVuZCB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgZmxvYXQ6IHJpZ2h0ICRkZWNvcmF0b3I7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGZsb2F0OiBsZWZ0ICRkZWNvcmF0b3I7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBmbG9hdDogJHNpZGUgJGRlY29yYXRvcjtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIGJhY2tncm91bmQtcG9zaXRpb24oJGhvcml6b250YWwsICRob3Jpem9udGFsLWFtb3VudDogbnVsbCwgJHZlcnRpY2FsOiBudWxsLCAkdmVydGljYWwtYW1vdW50OiBudWxsKSB7XG4gIEBpZiAkaG9yaXpvbnRhbCA9PSBzdGFydCBvciAkaG9yaXpvbnRhbCA9PSBlbmQge1xuICAgICRob3Jpem9udGFsLWx0cjogbnVsbDtcbiAgICAkaG9yaXpvbnRhbC1ydGw6IG51bGw7XG4gICAgQGlmICRob3Jpem9udGFsID09IHN0YXJ0IHtcbiAgICAgICRob3Jpem9udGFsLWx0cjogbGVmdDtcbiAgICAgICRob3Jpem9udGFsLXJ0bDogcmlnaHQ7XG4gICAgfSBAZWxzZSB7XG4gICAgICAkaG9yaXpvbnRhbC1sdHI6IHJpZ2h0O1xuICAgICAgJGhvcml6b250YWwtcnRsOiBsZWZ0O1xuICAgIH1cblxuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIGJhY2tncm91bmQtcG9zaXRpb246ICRob3Jpem9udGFsLWx0ciAkaG9yaXpvbnRhbC1hbW91bnQgJHZlcnRpY2FsICR2ZXJ0aWNhbC1hbW91bnQ7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGJhY2tncm91bmQtcG9zaXRpb246ICRob3Jpem9udGFsLXJ0bCAkaG9yaXpvbnRhbC1hbW91bnQgJHZlcnRpY2FsICR2ZXJ0aWNhbC1hbW91bnQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAkaG9yaXpvbnRhbCAkaG9yaXpvbnRhbC1hbW91bnQgJHZlcnRpY2FsICR2ZXJ0aWNhbC1hbW91bnQ7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiB0cmFuc2Zvcm0tb3JpZ2luKCR4LWF4aXMsICR5LWF4aXM6IG51bGwpIHtcbiAgQGlmICR4LWF4aXMgPT0gc3RhcnQge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IGxlZnQgJHktYXhpcztcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogcmlnaHQgJHktYXhpcztcbiAgICB9XG4gIH0gQGVsc2UgaWYgJHgtYXhpcyA9PSBlbmQge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IHJpZ2h0ICR5LWF4aXM7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IGxlZnQgJHktYXhpcztcbiAgICB9XG4gIH0gQGVsc2UgaWYgJHgtYXhpcyA9PSBsZWZ0IG9yICR4LWF4aXMgPT0gcmlnaHQge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46ICR4LWF4aXMgJHktYXhpcztcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46ICR4LWF4aXMgJHktYXhpcztcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogY2FsYygxMDAlIC0gI3skeC1heGlzfSkgJHktYXhpcztcbiAgICB9XG4gIH1cbn1cblxuLy8gQWRkIHRyYW5zZm9ybSBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdHJhbnNmb3JtcyAtIGNvbW1hIHNlcGFyYXRlZCBsaXN0IG9mIHRyYW5zZm9ybXNcbkBtaXhpbiB0cmFuc2Zvcm0oJHRyYW5zZm9ybXMuLi4pIHtcbiAgJGV4dHJhOiBudWxsO1xuXG4gICR4OiBudWxsO1xuICAkbHRyLXRyYW5zbGF0ZTogbnVsbDtcbiAgJHJ0bC10cmFuc2xhdGU6IG51bGw7XG5cbiAgQGVhY2ggJHRyYW5zZm9ybSBpbiAkdHJhbnNmb3JtcyB7XG4gICAgQGlmIChzdHJpbmcuaW5kZXgoJHRyYW5zZm9ybSwgdHJhbnNsYXRlM2QpKSB7XG4gICAgICAkdHJhbnNmb3JtOiBzdHItcmVwbGFjZSgkdHJhbnNmb3JtLCAndHJhbnNsYXRlM2QoJyk7XG4gICAgICAkdHJhbnNmb3JtOiBzdHItcmVwbGFjZSgkdHJhbnNmb3JtLCAnKScpO1xuXG4gICAgICAkY29vcmRpbmF0ZXM6IHN0ci1zcGxpdCgkdHJhbnNmb3JtLCAnLCcpO1xuXG4gICAgICAkeDogbGlzdC5udGgoJGNvb3JkaW5hdGVzLCAxKTtcbiAgICAgICR5OiBsaXN0Lm50aCgkY29vcmRpbmF0ZXMsIDIpO1xuICAgICAgJHo6IGxpc3QubnRoKCRjb29yZGluYXRlcywgMyk7XG5cbiAgICAgICRsdHItdHJhbnNsYXRlOiB0cmFuc2xhdGUzZCgkeCwgJHksICR6KTtcbiAgICAgICRydGwtdHJhbnNsYXRlOiB0cmFuc2xhdGUzZChjYWxjKC0xICogI3skeH0pLCAkeSwgJHopO1xuICAgIH0gQGVsc2Uge1xuICAgICAgQGlmICRleHRyYSA9PSBudWxsIHtcbiAgICAgICAgJGV4dHJhOiAkdHJhbnNmb3JtO1xuICAgICAgfSBAZWxzZSB7XG4gICAgICAgICRleHRyYTogJGV4dHJhICR0cmFuc2Zvcm07XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgQGlmICR4ID09ICcwJyBvciAkeCA9PSBudWxsIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICB0cmFuc2Zvcm06ICRsdHItdHJhbnNsYXRlICRleHRyYTtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybTogJGx0ci10cmFuc2xhdGUgJGV4dHJhO1xuICAgIH1cblxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIHRyYW5zZm9ybTogJHJ0bC10cmFuc2xhdGUgJGV4dHJhO1xuICAgIH1cbiAgfVxufVxuIiwiQHVzZSBcInNhc3M6bWFwXCI7XG5cbi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgbWl4aW5zIGZvciBTQ1NTIGZyb20gZGlmZmVyZW50IGNvbXBvbmVudHNcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEV4dHJhY3RlZCBmcm9tXG4gKiBodHRwczovL2dpdGh1Yi5jb20vaW9uaWMtdGVhbS9pb25pYy1mcmFtZXdvcmsvYmxvYi9tYWluL2NvcmUvc3JjL2NvbXBvbmVudHMvZ3JpZC9ncmlkLm1peGlucy5zY3NzXG4gKi9cblxuLy8gUmVzcG9uc2l2ZSBNaXhpbnNcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblxuLy8gQ3JlYXRlcyBhIGZpeGVkIHdpZHRoIGZvciB0aGUgZ3JpZCBiYXNlZCBvbiB0aGUgc2NyZWVuIHNpemVcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AbWl4aW4gbWFrZS1ncmlkLXdpZHRocygkd2lkdGhzOiAkZ3JpZC13aWR0aHMsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cykge1xuICBAZWFjaCAkYnJlYWtwb2ludCwgJHdpZHRoIGluICR3aWR0aHMge1xuICAgIEBpbmNsdWRlIG1lZGlhLWJyZWFrcG9pbnQtdXAoJGJyZWFrcG9pbnQsICRicmVha3BvaW50cykge1xuICAgICAgd2lkdGg6ICR3aWR0aDtcbiAgICB9XG4gIH1cblxuICBtYXgtd2lkdGg6IDEwMCU7XG59XG5cblxuLy8gQWRkcyBwYWRkaW5nIHRvIHRoZSBlbGVtZW50IGJhc2VkIG9uIGJyZWFrcG9pbnRzXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQG1peGluIG1ha2UtYnJlYWtwb2ludC1wYWRkaW5nKCRwYWRkaW5ncykge1xuICBAZWFjaCAkYnJlYWtwb2ludCBpbiBtYXAua2V5cygkcGFkZGluZ3MpIHtcbiAgICBAaW5jbHVkZSBtZWRpYS1icmVha3BvaW50LXVwKCRicmVha3BvaW50KSB7XG4gICAgICAkcGFkZGluZzogbWFwLmdldCgkcGFkZGluZ3MsICRicmVha3BvaW50KTtcblxuICAgICAgQGluY2x1ZGUgcGFkZGluZygkcGFkZGluZyk7XG4gICAgfVxuICB9XG59XG4iLCJAdXNlIFwic2FzczptYXRoXCI7XG5AdXNlIFwic2Fzczpjb2xvclwiO1xuQHVzZSBcInNhc3M6bWFwXCI7XG5AdXNlIFwic2FzczpsaXN0XCI7XG5cbi8qKlxuICogQXBwIGN1c3RvbSBtaXhpbnMgZm9yIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIFBsYWNlIGhlcmUgb3VyIGN1c3RvbSBtaXhpbnMuXG4gKi9cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIGJsYWNrIHRvIGNyZWF0ZSBpdHMgc2hhZGUuXG4vLyBEZWZhdWx0IHRvIGJvb3RzdHJhcCBsZXZlbCA2LlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBnZXQtY29sb3Itc2hhZGUtcGVyY2VudCgkY29sb3IsICRwZXJjZW50OiA0OCUpIHtcbiAgICBAcmV0dXJuIGNvbG9yLm1peCgjMDAwLCAkY29sb3IsICRwZXJjZW50KTtcbn1cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIHdoaXRlIHRvIGNyZWF0ZSBpdHMgdGludC5cbi8vIERlZmF1bHQgdG8gYm9vdHN0cmFwIGxldmVsIC0xMC5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gZ2V0LWNvbG9yLXRpbnQtcGVyY2VudCgkY29sb3IsICRwZXJjZW50OiA4MCUpIHtcbiAgICBAcmV0dXJuIGNvbG9yLm1peCgjZmZmLCAkY29sb3IsICRwZXJjZW50KTtcbn1cblxuLy8gSW9uaWMgQ29sb3JzXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuLy8gR2VuZXJhdGVzIHRoZSBjb2xvciBjbGFzc2VzIGFuZCB2YXJpYWJsZXMgYmFzZWQgb24gdGhlXG4vLyBjb2xvcnMgbWFwXG5cbkBtaXhpbiBnZW5lcmF0ZS1jb2xvcigkY29sb3ItbmFtZSwgJGNvbG9ycywgJHRoZW1lKSB7XG4gICAgJGNvbG9yLXRoZW1lczogbWFwLmdldCgkY29sb3JzLCAkY29sb3ItbmFtZSk7XG4gICAgJGJhc2U6IG1hcC5nZXQoJGNvbG9yLXRoZW1lcywgJHRoZW1lKTtcblxuICAgIEBpZiAkdGhlbWUgPT0gJ2RhcmsnIHtcbiAgICAgICAgJGJhc2U6IGNvbG9yLm1peChtYXAuZ2V0KCRjb2xvci10aGVtZXMsICdsaWdodCcpLCB3aGl0ZSwgODAlKSAhZGVmYXVsdDtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSBnZW5lcmF0ZS1jb2xvci12YXJpYW50cygkY29sb3ItbmFtZSwgJGJhc2UpO1xufVxuXG5AbWl4aW4gZ2VuZXJhdGUtY29sb3ItdmFyaWFudHMoJGNvbG9yLW5hbWUsICRiYXNlKSB7XG4gICAgJGNvbnRyYXN0OiBnZXRfY29udHJhc3RfY29sb3IoJGJhc2UpO1xuICAgICRzaGFkZTogZ2V0LWNvbG9yLXNoYWRlLXBlcmNlbnQoJGJhc2UpO1xuICAgICR0aW50OiBnZXQtY29sb3ItdGludC1wZXJjZW50KCRiYXNlKTtcblxuICAgIC0tI3skY29sb3ItbmFtZX06ICN7JGJhc2V9O1xuICAgIC0tI3skY29sb3ItbmFtZX0tc2hhZGU6ICN7JHNoYWRlfTtcbiAgICAtLSN7JGNvbG9yLW5hbWV9LXRpbnQ6ICN7JHRpbnR9O1xuICAgIC0tI3skY29sb3ItbmFtZX0tY29udHJhc3Q6ICN7JGNvbnRyYXN0fTtcblxuICAgIC8vIEludGVybmFsIGlvbmljIHVzZSBvbmx5LlxuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9OiB2YXIoLS0jeyRjb2xvci1uYW1lfSk7XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tYmFzZTogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9KTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1yZ2I6ICN7Y29sb3ItdG8tcmdiLWxpc3QoJGJhc2UpfTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1jb250cmFzdDogI3skY29udHJhc3R9O1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWNvbnRyYXN0LXJnYjogI3tjb2xvci10by1yZ2ItbGlzdCgkY29udHJhc3QpfTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1zaGFkZTogI3skc2hhZGV9O1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXRpbnQ6ICN7JHRpbnR9O1xuXG4gICAgLmlvbi1jb2xvci0jeyRjb2xvci1uYW1lfSB7XG4gICAgICAgIC0taW9uLWNvbG9yOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0pO1xuICAgICAgICAtLWlvbi1jb2xvci1iYXNlOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tYmFzZSk7XG4gICAgICAgIC0taW9uLWNvbG9yLXJnYjogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXJnYik7XG4gICAgICAgIC0taW9uLWNvbG9yLWNvbnRyYXN0OiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tY29udHJhc3QpO1xuICAgICAgICAtLWlvbi1jb2xvci1jb250cmFzdC1yZ2I6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1jb250cmFzdC1yZ2IpO1xuICAgICAgICAtLWlvbi1jb2xvci1zaGFkZTogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXNoYWRlKTtcbiAgICAgICAgLS1pb24tY29sb3ItdGludDogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXRpbnQpO1xuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtb3ZlcigpIHtcbiAgICAmOmZvY3VzLXZpc2libGUge1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW92ZXItaW50ZXJuYWwoKTtcbiAgICB9XG5cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3Zlci1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1vdXRsaW5lKCkge1xuICAgICY6Zm9jdXMtdmlzaWJsZSB7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgIH1cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1pbnNldC1vdXRsaW5lKCkge1xuICAgICY6Zm9jdXMtdmlzaWJsZSB7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtaW5zZXQtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgIH1cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtaW5zZXQtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1iYWNrZ3JvdW5kKCkge1xuICAgICY6Zm9jdXMtdmlzaWJsZSB7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtYmFja2dyb3VuZC1pbnRlcm5hbCgpO1xuICAgIH1cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtYmFja2dyb3VuZC1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5cbkBtaXhpbiBjb3JlLWZvY3VzLW92ZXItaW50ZXJuYWwoKSB7XG4gICAgb3V0bGluZTogbm9uZTtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG5cbiAgICAmOjphZnRlciB7XG4gICAgICAgIEBpbmNsdWRlIHBvc2l0aW9uKDBweCwgMHB4LCAwcHgsIDBweCk7XG4gICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgY29udGVudDogXCJcIjtcbiAgICAgICAgei1pbmRleDogMTtcbiAgICAgICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gICAgICAgIHVzZXItc2VsZWN0OiBub25lO1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWJhY2tncm91bmQtaW50ZXJuYWwoKTtcbiAgICB9XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLW91dGxpbmUtaW50ZXJuYWwoKSB7XG4gICAgb3V0bGluZTogdmFyKC0tYTExeS1zaGFkb3ctZm9jdXMtb3V0bGluZSk7XG4gICAgLy8gVXNlIHByaW1hcnkgZm9yIHRleHQgaW5wdXQgY29udHJvbHMuXG4gICAgJjppcyhcbiAgICAgICAgaW5wdXQ6bm90KFt0eXBlXSksXG4gICAgICAgIGlucHV0W3R5cGVePWRhdGVdLFxuICAgICAgICBpbnB1dFt0eXBlPWVtYWlsXSxcbiAgICAgICAgaW5wdXRbdHlwZT1tb250aF0sXG4gICAgICAgIGlucHV0W3R5cGU9bnVtYmVyXSxcbiAgICAgICAgaW5wdXRbdHlwZT1wYXNzd29yZF0sXG4gICAgICAgIGlucHV0W3R5cGU9c2VhcmNoXSxcbiAgICAgICAgaW5wdXRbdHlwZT10ZWxdLFxuICAgICAgICBpbnB1dFt0eXBlPXRleHRdLFxuICAgICAgICBpbnB1dFt0eXBlPXRpbWVdLFxuICAgICAgICBpbnB1dFt0eXBlPXVybF0sXG4gICAgICAgIGlucHV0W3R5cGU9d2Vla11cbiAgICApIHtcbiAgICAgICAgb3V0bGluZS1jb2xvcjogdmFyKC0tcHJpbWFyeSk7XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1pbnNldC1vdXRsaW5lLWludGVybmFsKCkge1xuICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgIG91dGxpbmUtb2Zmc2V0OiBjYWxjKHZhcigtLWExMXktc2hhZG93LWZvY3VzLWJvcmRlcldpZHRoKSAqIC0xKTtcbn1cblxuQG1peGluIGNvcmUtZm9jdXMtYmFja2dyb3VuZC1pbnRlcm5hbCgpIHtcbiAgICAtLWJhY2tncm91bmQtZm9jdXNlZDogdmFyKC0tYmFja2dyb3VuZC1mb2N1c2VkLCB2YXIoLS1hMTF5LWJhY2tncm91bmQtZm9jdXMtYmFja2dyb3VuZCkpO1xuICAgIC0tYmFja2dyb3VuZC1mb2N1c2VkLW9wYWNpdHk6IHZhcigtLWExMXktYmFja2dyb3VuZC1mb2N1cy1vcGFjaXR5KTtcbiAgICAtLWJhY2tncm91bmQ6IHZhcigtLWExMXktYmFja2dyb3VuZC1mb2N1cy1iYWNrZ3JvdW5kLXJnYik7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tYmFja2dyb3VuZCk7XG4gICAgb3V0bGluZTogbm9uZTtcbn1cblxuQG1peGluIGNvcmUtdHJhbnNpdGlvbigkcHJvcGVydGllczogYWxsLCAkZHVyYXRpb246IDUwMG1zLCAkdGltaW5nLWZ1bmN0aW9uOiBlYXNlLWluLW91dCkge1xuICAgICR0cmFuc2l0aW9uczogKCk7XG4gICAgQGVhY2ggJHByb3BlcnR5IGluICRwcm9wZXJ0aWVzIHtcbiAgICAgICR0cmFuc2l0aW9uczogbGlzdC5hcHBlbmQoJHRyYW5zaXRpb25zLCAkcHJvcGVydHkgJGR1cmF0aW9uICR0aW1pbmctZnVuY3Rpb24sIGNvbW1hKTtcbiAgICB9XG5cbiAgICAtd2Via2l0LXRyYW5zaXRpb246ICR0cmFuc2l0aW9ucztcbiAgICB0cmFuc2l0aW9uOiAkdHJhbnNpdGlvbnM7XG59XG5cbkBtaXhpbiBzci1vbmx5KCkge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB3aWR0aDogMXB4O1xuICAgIGhlaWdodDogMXB4O1xuICAgIHBhZGRpbmc6IDA7XG4gICAgbWFyZ2luOiAtMXB4O1xuICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgY2xpcDogcmVjdCgwLCAwLCAwLCAwKTtcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgIGJvcmRlcjogMDtcbn1cblxuQG1peGluIGVsbGlwc2lzKCRsaW5lczogMSkge1xuICAgIEBpZiAoJGxpbmVzID09IDEpIHtcbiAgICAgICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICAgICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gICAgfSBAZWxzZSB7XG4gICAgICAgIC8vIE9ubHkgc3VwcG9ydGVkIG9uIEFuZHJvaWQgMTI0KywgaU9zIDExKy4gaHR0cHM6Ly9jYW5pdXNlLmNvbS9jc3MtbGluZS1jbGFtcFxuICAgICAgICBAc3VwcG9ydHMgKC13ZWJraXQtbGluZS1jbGFtcDogMikge1xuICAgICAgICAgICAgLXdlYmtpdC1saW5lLWNsYW1wOiAkbGluZXM7XG4gICAgICAgICAgICAtd2Via2l0LWJveC1vcmllbnQ6IHZlcnRpY2FsO1xuICAgICAgICAgICAgZGlzcGxheTogLXdlYmtpdC1ib3g7XG4gICAgICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgICAgICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gICAgICAgICAgICB3aGl0ZS1zcGFjZTogbm9ybWFsO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gcG9pbnRlci1ldmVudHMtb24tYnV0dG9ucygpIHtcbiAgICBhLFxuICAgIGlvbi1idXR0b24sXG4gICAgYnV0dG9uLFxuICAgIGF1ZGlvLFxuICAgIHZpZGVvLFxuICAgIHNlbGVjdCxcbiAgICBpbnB1dCxcbiAgICBpZnJhbWUsXG4gICAgW3JvbGU9XCJidXR0b25cIl0ge1xuICAgICAgICBwb2ludGVyLWV2ZW50czogdmlzaWJsZTtcbiAgICB9XG59XG5cbi8qKlxuICogU2FtZSBhcyBpdGVtLXB1c2gtc3ZnLXVybCBidXQgYWRtaXRzIGZsaXAtcnRsXG4gKi9cbkBtaXhpbiBwdXNoLWFycm93LWNvbG9yKCRmaWxsOiA2MjYyNjIsICRmbGlwLXJ0bDogZmFsc2UpIHtcbiAgICAkaXRlbS1kZXRhaWwtcHVzaC1zdmc6IFwiPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAxMiAyMCc+PHBhdGggZD0nTTIsMjBsLTItMmw4LThMMCwybDItMmwxMCwxMEwyLDIweicgZmlsbD0nI3skZmlsbH0nLz48L3N2Zz5cIjtcblxuICAgIEBpbmNsdWRlIHN2Zy1iYWNrZ3JvdW5kLWltYWdlKCRpdGVtLWRldGFpbC1wdXNoLXN2ZywgJGZsaXAtcnRsKTtcbn1cblxuQG1peGluIGJvcmRlci1zdGFydCgkcHgsICR0eXBlOiBudWxsLCAkY29sb3I6IG51bGwpIHtcbiAgICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKGJvcmRlciwgJHB4ICR0eXBlICRjb2xvciwgbnVsbCk7XG59XG5cbkBtaXhpbiBib3JkZXItZW5kKCRweCwgJHR5cGU6IG51bGwsICRjb2xvcjogbnVsbCkge1xuICAgIEBpbmNsdWRlIHByb3BlcnR5LWhvcml6b250YWwoYm9yZGVyLCBudWxsLCAkcHggJHR5cGUgJGNvbG9yKTtcbn1cblxuQG1peGluIHNhZmUtYXJlYS1wYWRkaW5nLXN0YXJ0KCkge1xuICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1sZWZ0KTtcbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICAgIHBhZGRpbmctbGVmdDogMHB4O1xuICAgICAgICBwYWRkaW5nLXJpZ2h0OiB2YXIoLS1pb24tc2FmZS1hcmVhLXJpZ2h0KTtcbiAgICB9XG59XG5cbkBtaXhpbiBzYWZlLWFyZWEtcGFkZGluZy1lbmQoKSB7XG4gICAgcGFkZGluZy1yaWdodDogdmFyKC0taW9uLXNhZmUtYXJlYS1yaWdodCk7XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgICBwYWRkaW5nLXJpZ2h0OiAwcHg7XG4gICAgICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1sZWZ0KTtcbiAgICB9XG59XG5cbkBtaXhpbiBzYWZlLWFyZWEtcGFkZGluZy1ob3Jpem9udGFsKCkge1xuICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1sZWZ0KTtcbiAgICBwYWRkaW5nLXJpZ2h0OiB2YXIoLS1pb24tc2FmZS1hcmVhLXJpZ2h0KTtcbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1yaWdodCk7XG4gICAgICAgIHBhZGRpbmctcmlnaHQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtbGVmdCk7XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1oZWFkaW5ncygpIHtcbiAgICBoMSB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmcxLWZvbnQpO1xuICAgIH1cbiAgICBoMiwgLml0ZW0taGVhZGluZyB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmcyLWZvbnQpO1xuICAgIH1cbiAgICBoMyB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmczLWZvbnQpO1xuICAgIH1cbiAgICBoNCB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmc0LWZvbnQpO1xuICAgIH1cbiAgICBoNSB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmc1LWZvbnQpO1xuICAgIH1cbiAgICBoNiB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmc2LWZvbnQpO1xuICAgIH1cbn1cblxuQG1peGluIGRhcmttb2RlKCkge1xuICAgIEBhdC1yb290IDpyb290LmRhcmsgJiB7XG4gICAgICAgIEBjb250ZW50O1xuICAgIH1cbn1cblxuQG1peGluIGhvcml6b250YWxfc2Nyb2xsX2l0ZW0oJHdpZHRoLCAkbWluLXdpZHRoLCAkbWF4LXdpZHRoKSB7XG4gICAgZmxleDogMCAwICR3aWR0aDtcbiAgICBtaW4td2lkdGg6ICRtaW4td2lkdGg7XG4gICAgbWF4LXdpZHRoOiAkbWF4LXdpZHRoO1xuICAgIGFsaWduLXNlbGY6IHN0cmV0Y2g7XG4gICAgZGlzcGxheTogYmxvY2s7XG5cbiAgICBpb24tY2FyZCB7XG4gICAgICAgIC0tdmVydGljYWwtc3BhY2luZzogMTBweDtcbiAgICAgICAgLS1ob3Jpem9udGFsLXNwYWNpbmc6IDEwcHg7XG5cbiAgICAgICAgd2lkdGg6IGNhbGMoMTAwJSAtIHZhcigtLWhvcml6b250YWwtc3BhY2luZykgLSB2YXIoLS1ob3Jpem9udGFsLXNwYWNpbmcpKTtcbiAgICAgICAgaGVpZ2h0OiBjYWxjKDEwMCUgLSB2YXIoLS12ZXJ0aWNhbC1zcGFjaW5nKSAtIHZhcigtLXZlcnRpY2FsLXNwYWNpbmcpKTtcbiAgICAgICAgbWFyZ2luOiB2YXIoLS12ZXJ0aWNhbC1zcGFjaW5nKSB2YXIoLS1ob3Jpem9udGFsLXNwYWNpbmcpO1xuXG4gICAgICAgIEBtZWRpYSAobWF4LXdpZHRoOiAzNjBweCkge1xuICAgICAgICAgICAgLS1ob3Jpem9udGFsLXNwYWNpbmc6IDZweDtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuLy8gQ29sb3IgbWl4aW5zLlxuQGZ1bmN0aW9uIGdldF9icmlnaHRuZXNzKCRjb2xvcikge1xuICAgIEByZXR1cm4gbWF0aC5kaXYocmVkKCRjb2xvcikgKyBncmVlbigkY29sb3IpICsgYmx1ZSgkY29sb3IpLCAzKTtcbn1cblxuLy8gR2V0IHRoZSBiZXR0ZXIgY29sb3IgY29udHJhc3QgdXNpbmcgV0NBRyBhbGdvcnl0aG0uXG5AZnVuY3Rpb24gZ2V0X2NvbnRyYXN0X2NvbG9yKCRjb2xvcikge1xuICAgICRsdW1pYW5jZTogbHVtaW5hbmNlKCRjb2xvcik7XG5cbiAgICAvLyBXaGl0ZSBsdW1pYW5jZSBpcyAxLlxuICAgICR3aGl0ZUNvbnRyYXN0OiBtYXRoLmRpdigkbHVtaWFuY2UgKyAwLjA1LCAxICsgMC4wNSk7XG4gICAgLy8gV2hpdGUgbHVtaWFuY2UgaXMgMC5cbiAgICAkYmxhY2tDb250cmFzdDogbWF0aC5kaXYoMC4wNSwgJGx1bWlhbmNlICsgMC4wNSk7XG5cbiAgICBAcmV0dXJuIGlmKCR3aGl0ZUNvbnRyYXN0IDwgJGJsYWNrQ29udHJhc3QsIHdoaXRlLCBibGFjayk7XG59XG5cbi8vIENvbG9yIGNvbnRyYXN0IHVzaW5nIHlpcSBhcHJveGltYXRpb24gd2l0aCAxNTAgdGhyZXNob2xkLlxuQGZ1bmN0aW9uIGdldF9jb250cmFzdF9jb2xvcl95aXEoJGNvbG9yLCAkZGFyazogYmxhY2ssICRsaWdodDogd2hpdGUpIHtcbiAgICAkcjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwicmVkXCIpO1xuICAgICRnOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJncmVlblwiKTtcbiAgICAkYjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiYmx1ZVwiKTtcblxuICAgICR5aXE6IG1hdGguZGl2KCgkciAqIDI5OSkgKyAoJGcgKiA1ODcpICsgKCRiICogMTE0KSwgMTAwMCk7XG5cbiAgICBAcmV0dXJuIGlmKCR5aXEgPj0gMTI4LCAkZGFyaywgJGxpZ2h0KTtcbn1cblxuLy8gV0NBRyBjb250cmFzdCBhbGdvcml0aG1cbkBmdW5jdGlvbiBjaGVjay1jb250cmFzdCgkZm9yZWdyb3VuZCwgJGJhY2tncm91bmQpIHtcbiAgICAkZm9yZWdyb3VuZEx1bWlhbmNlOiBsdW1pbmFuY2UoJGZvcmVncm91bmQpO1xuICAgICRiYWNrZ3JvdW5kTHVtaW5hbmNlOiBsdW1pbmFuY2UoJGJhY2tncm91bmQpO1xuXG4gICAgQGlmICgkYmFja2dyb3VuZEx1bWluYW5jZSA8ICRmb3JlZ3JvdW5kTHVtaWFuY2UpIHtcbiAgICAgICAgQHJldHVybiBtYXRoLmRpdigkYmFja2dyb3VuZEx1bWluYW5jZSArIDAuMDUsICRmb3JlZ3JvdW5kTHVtaWFuY2UgKyAwLjA1KTtcbiAgICB9IEBlbHNlIHtcbiAgICAgICAgQHJldHVybiBtYXRoLmRpdigkZm9yZWdyb3VuZEx1bWlhbmNlICsgMC4wNSwgJGJhY2tncm91bmRMdW1pbmFuY2UgKyAwLjA1KTtcbiAgICB9XG59XG5cbkBmdW5jdGlvbiBsdW1pbmFuY2UoJGNvbG9yKSB7XG4gICAgJHI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcInJlZFwiKTtcbiAgICAkZzogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiZ3JlZW5cIik7XG4gICAgJGI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImJsdWVcIik7XG5cbiAgICAkcjogY29tcG9uZW50LWx1bWluYW5jZSgkcik7XG4gICAgJGc6IGNvbXBvbmVudC1sdW1pbmFuY2UoJGcpO1xuICAgICRiOiBjb21wb25lbnQtbHVtaW5hbmNlKCRiKTtcblxuICAgIEByZXR1cm4gJHIgKiAwLjIxMjYgKyAkZyAqIDAuNzE1MiArICRiICogMC4wNzIyO1xufVxuXG5AZnVuY3Rpb24gY29tcG9uZW50LWx1bWluYW5jZSgkdmFsdWUpIHtcbiAgICAkdmFsdWU6IG1hdGguZGl2KCR2YWx1ZSwgMjU1KTtcblxuICAgIEBpZiAoJHZhbHVlIDw9IDAuMDM5MjgpIHtcbiAgICAgICAgQHJldHVybiBtYXRoLmRpdigkdmFsdWUsIDEyLjkyKTtcbiAgICB9IEBlbHNlIHtcbiAgICAgICAgQHJldHVybiBtYXRoLnBvdyhtYXRoLmRpdigkdmFsdWUgKyAwLjA1NSwgMS4wNTUpLCAyLjQpO1xuICAgIH1cbn1cbiIsIi8qXG4gKiBBcHAgQ3VzdG9tIEFwcCB2YXJpYWJsZXMgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogUGxhY2UgaGVyZSBhbGwgY3VzdG9tIGFwcCB2YXJpYWJsZXMuXG4gKi9cbiIsIi8qXG4gKiBBcHAgR2xvYmFsIHZhcmlhYmxlcyBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBQbGFjZSBoZXJlIGFsbCBnbG9iYWwgdmFyaWFibGVzLlxuICovXG5cbkB1c2UgXCJzYXNzOmNvbG9yXCI7XG5cbiR3aGl0ZTogICAgICAgI2ZmZmZmZiAhZGVmYXVsdDtcbiRncmF5LTEwMDogICAgI2Y4ZjlmYSAhZGVmYXVsdDtcbiRncmF5LTIwMDogICAgI2U5ZWNlZiAhZGVmYXVsdDtcbiRncmF5LTMwMDogICAgI2RlZTJlNiAhZGVmYXVsdDsgLy8gU3Ryb2tlXG4kZ3JheS00MDA6ICAgICNjZWQ0ZGEgIWRlZmF1bHQ7XG4kZ3JheS01MDA6ICAgICM4Zjk1OWUgIWRlZmF1bHQ7IC8vIFN0cm9rZSBvbiBpbnB1dHNcbiRncmF5LTYwMDogICAgIzZhNzM3YiAhZGVmYXVsdDtcbiRncmF5LTcwMDogICAgIzQ5NTA1NyAhZGVmYXVsdDtcbiRncmF5LTgwMDogICAgIzM0M2E0MCAhZGVmYXVsdDtcbiRncmF5LTkwMDogICAgIzI4MjgyOCAhZGVmYXVsdDsgLy8gQ29weSB0ZXh0XG4kYmxhY2s6ICAgICAgICMwMDAwMDAgIWRlZmF1bHQ7IC8vIEF2b2lkIHVzYWdlXG5cbiRibHVlOiAgICAgICAgIzBmNmNiZiAhZGVmYXVsdDtcbiRjeWFuOiAgICAgICAgIzAwODE5NiAhZGVmYXVsdDsgLy8gTm90IHVzZWQuXG4kZ3JlZW46ICAgICAgICMzNTdhMzIgIWRlZmF1bHQ7XG4kcmVkOiAgICAgICAgICNjYTMxMjAgIWRlZmF1bHQ7XG4keWVsbG93OiAgICAgICNmMGFkNGUgIWRlZmF1bHQ7XG5cbiRicmFuZC1jb2xvcjogI2Y5ODAxMiAhZGVmYXVsdDtcblxuJHRleHQtY29sb3I6ICAgICAgICAgICAgICAgJGdyYXktOTAwICFkZWZhdWx0O1xuJHRleHQtY29sb3ItcmdiOiAgICAgICAgICAgY29sb3ItdG8tcmdiLWxpc3QoJHRleHQtY29sb3IpICFkZWZhdWx0O1xuJHRleHQtY29sb3ItZGFyazogICAgICAgICAgJHdoaXRlICFkZWZhdWx0O1xuJHRleHQtY29sb3ItZGFyay1yZ2I6ICAgICAgY29sb3ItdG8tcmdiLWxpc3QoJHRleHQtY29sb3ItZGFyaykgIWRlZmF1bHQ7XG5cbiRiYWNrZ3JvdW5kLWNvbG9yOiAgICAgICAgICAkd2hpdGUgIWRlZmF1bHQ7XG4kYmFja2dyb3VuZC1jb2xvci1yZ2I6ICAgICAgY29sb3ItdG8tcmdiLWxpc3QoJGJhY2tncm91bmQtY29sb3IpICFkZWZhdWx0O1xuJGJhY2tncm91bmQtY29sb3ItZGFyazogICAgICRncmF5LTkwMCAhZGVmYXVsdDsgLy8gIzFhMWExYVxuJGJhY2tncm91bmQtY29sb3ItZGFyay1yZ2I6IGNvbG9yLXRvLXJnYi1saXN0KCRiYWNrZ3JvdW5kLWNvbG9yLWRhcmspICFkZWZhdWx0O1xuXG4kaW9uLWl0ZW0tYmFja2dyb3VuZDogICAgICAkd2hpdGUgIWRlZmF1bHQ7XG4kaW9uLWl0ZW0tYmFja2dyb3VuZC1yZ2I6ICBjb2xvci10by1yZ2ItbGlzdCgkaW9uLWl0ZW0tYmFja2dyb3VuZCkgIWRlZmF1bHQ7XG4kaW9uLWl0ZW0tYmFja2dyb3VuZC1kYXJrOiAkZ3JheS05MDAgIWRlZmF1bHQ7XG4kaW9uLWl0ZW0tYmFja2dyb3VuZC1kYXJrLXJnYjogY29sb3ItdG8tcmdiLWxpc3QoJGlvbi1pdGVtLWJhY2tncm91bmQtZGFyaykgIWRlZmF1bHQ7XG5cbiRwcmltYXJ5OiAgICAgICRicmFuZC1jb2xvciAhZGVmYXVsdDtcbiRwcmltYXJ5LWRhcms6ICRicmFuZC1jb2xvciAhZGVmYXVsdDtcbiRzZWNvbmRhcnk6ICAgICRncmF5LTMwMCAhZGVmYXVsdDtcbiRkYW5nZXI6ICAgICAgICRyZWQgIWRlZmF1bHQ7XG4kd2FybmluZzogICAgICAkeWVsbG93ICFkZWZhdWx0O1xuJHN1Y2Nlc3M6ICAgICAgJGdyZWVuICFkZWZhdWx0O1xuJGluZm86ICAgICAgICAgJGJsdWUgIWRlZmF1bHQ7XG4kbGlnaHQ6ICAgICAgICAkZ3JheS0xMDAgIWRlZmF1bHQ7XG4kbWVkaXVtOiAgICAgICAkZ3JheS03MDAgIWRlZmF1bHQ7XG4kZGFyazogICAgICAgICAkZ3JheS05MDAgIWRlZmF1bHQ7XG5cbiRjb2xvcnM6ICAoXG4gICAgcHJpbWFyeTogKGxpZ2h0OiAkcHJpbWFyeSwgZGFyazogJHByaW1hcnktZGFyayksXG4gICAgc2Vjb25kYXJ5OiAobGlnaHQ6ICRzZWNvbmRhcnksIGRhcms6ICRncmF5LTcwMCksXG4gICAgc3VjY2VzczogKGxpZ2h0OiAkc3VjY2VzcyksXG4gICAgd2FybmluZzogKGxpZ2h0OiAkd2FybmluZyksXG4gICAgZGFuZ2VyOiAgKGxpZ2h0OiAkZGFuZ2VyKSxcbiAgICBpbmZvOiAobGlnaHQ6ICRpbmZvKSxcbiAgICBsaWdodDogKGxpZ2h0OiAkbGlnaHQsIGRhcms6ICRkYXJrKSxcbiAgICBtZWRpdW06IChsaWdodDogJG1lZGl1bSwgZGFyazogJGdyYXktMjAwKSxcbiAgICBkYXJrOiAobGlnaHQ6ICRkYXJrLCBkYXJrOiAkbGlnaHQpLFxuKSAhZGVmYXVsdDtcblxuLyoqXG4gKiBMYXlvdXQgQnJlYWtwb2ludHNcbiAqXG4gKiBodHRwczovL2lvbmljZnJhbWV3b3JrLmNvbS9kb2NzL2xheW91dC9ncmlkI2RlZmF1bHQtYnJlYWtwb2ludHNcbiAqL1xuXG4vLyBUaGUgbWluaW11bSBkaW1lbnNpb25zIGF0IHdoaWNoIHlvdXIgbGF5b3V0IHdpbGwgY2hhbmdlLFxuLy8gYWRhcHRpbmcgdG8gZGlmZmVyZW50IHNjcmVlbiBzaXplcywgZm9yIHVzZSBpbiBtZWRpYSBxdWVyaWVzXG4kc2NyZWVuLWJyZWFrcG9pbnRzOiAoXG4gICAgeHM6IDBweCxcbiAgICBzbTogNTc2cHgsXG4gICAgbWQ6IDc2OHB4LFxuICAgIGxnOiA5OTJweCxcbiAgICB0YWJsZXQ6IDk5MnB4LFxuICAgIHhsOiAxMjAwcHhcbikgIWRlZmF1bHQ7XG5cbiRjb3JlLWNvdXJzZS1pbWFnZS1iYWNrZ3JvdW5kOiAjODFlY2VjLCAjNzRiOWZmLCAjYTI5YmZlLCAjZGZlNmU5LCAjMDBiODk0LCAjMDk4NGUzLCAjYjJiZWMzLCAjZmRjYjZlLCAjZmQ3OWE4LCAjNmM1Y2U3ICFkZWZhdWx0O1xuJGNvcmUtZGQtcXVlc3Rpb24tY29sb3JzOiAjRkZGRkZGLCAjQjBDNERFLCAjRENEQ0RDLCAjRDhCRkQ4LCAjODdDRUZBLCAjREFBNTIwLCAjRkZENzAwLCAjRjBFNjhDICFkZWZhdWx0O1xuJGNvcmUtdGV4dC1oaWdodGxpZ2h0LWJhY2tncm91bmQtY29sb3I6IGNvbG9yLmFkanVzdCgkYmx1ZSwgJGxpZ2h0bmVzczogNDAlKSAhZGVmYXVsdDtcblxuJGNvcmUtZml4ZWQtdXJsOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWFsd2F5cy1zaG93LW1haW4tbWVudTogZmFsc2UgIWRlZmF1bHQ7XG4vLyBEZXByZWNhdGVkIGluIDUuMywgdXNlIHRoZSBuZXcgcGVyLXNpdGUgZGlzYWJsZWQgZmVhdHVyZSBpbnN0ZWFkLlxuJGNvcmUtZm9ybWF0LXRleHQtbmV2ZXItc2hvcnRlbjogZmFsc2UgIWRlZmF1bHQ7XG5cbiRjb3JlLWhpZGUtY291cnNlaW1hZ2Utb24tY291cnNlOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWhpZGUtcHJvZ3Jlc3Mtb24tY291cnNlOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWhpZGUtcHJvZ3Jlc3Mtb24tc2VjdGlvbi1zZWxlY3RvcjogZmFsc2UgIWRlZmF1bHQ7XG5cbiRjb3JlLWNvdXJzZS1oaWRlLXByb2dyZXNzLW9uLWxpc3QtaXRlbXM6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtY291cnNlLWhpZGUtdGh1bWItb24tY2FyZHM6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtY291cnNlLXRodW1iLW9uLWNhcmRzLWJhY2tncm91bmQ6IG51bGwgIWRlZmF1bHQ7XG4kY29yZS1jb3Vyc2UtaGlkZS1wcm9ncmVzcy1vbi1jYXJkczogZmFsc2UgIWRlZmF1bHQ7XG5cbi8vIENvbmZpZ3VyYXRpb24gb3B0aW9ucyBmb3IgbG9naW4gcGFnZS5cbiRjb3JlLWxvZ2luLWJ1dHRvbi1vdXRsaW5lOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWxvZ2luLWJ1dHRvbi1vdXRsaW5lLWRhcms6ICRjb3JlLWxvZ2luLWJ1dHRvbi1vdXRsaW5lICFkZWZhdWx0O1xuJGNvcmUtbG9naW4tbG9hZGluZy1jb2xvcjogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1sb2FkaW5nLWNvbG9yLWRhcms6ICR0ZXh0LWNvbG9yLWRhcmsgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1oaWRlLWZvcmdvdC1wYXNzd29yZDogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1oaWRlLW5lZWQtaGVscDogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1oaWRlLXFyY29kZTogZmFsc2UgIWRlZmF1bHQ7XG5cbi8vIENvbmZpZ3VyYXRpb24gb3B0aW9ucyBmb3IgbW9yZSBwYWdlLiAoZGVwcmVjYXRlZCBvbiA0LjApXG4kY29yZS1tb3JlLWhpZGUtc2l0ZWluZm86IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbW9yZS1oaWRlLXNpdGVuYW1lOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLW1vcmUtaGlkZS1zaXRldXJsOiBmYWxzZSAhZGVmYXVsdDtcblxuLy8gQ29uZmlndXJhdGlvbiBvcHRpb25zIGZvciB1c2VyIHBhZ2UuXG4kY29yZS11c2VyLWhpZGUtc2l0ZWluZm86ICRjb3JlLW1vcmUtaGlkZS1zaXRlaW5mbyAhZGVmYXVsdDtcbiRjb3JlLXVzZXItaGlkZS1zaXRlbmFtZTogJGNvcmUtbW9yZS1oaWRlLXNpdGVuYW1lICFkZWZhdWx0O1xuJGNvcmUtdXNlci1oaWRlLXNpdGV1cmw6ICRjb3JlLW1vcmUtaGlkZS1zaXRldXJsICFkZWZhdWx0O1xuXG4vLyBBY3Rpdml0eSBpY29uIGJhY2tncm91bmQgY29sb3JzLiBPbmx5IHVzZWQgb24gNC4wLTQuMy4gQGRlcHJlY2F0ZWRvbm1vb2RsZSBzaW5jZSA0LjQuXG4kYWN0aXZpdHktaWNvbi1iYWNrZ3JvdW5kLWNvbG9yczogKFxuICAgIGFkbWluaXN0cmF0aW9uOiAjNWQ2M2Y2LFxuICAgIGFzc2Vzc21lbnQ6ICNlYjY2YTIsXG4gICAgY29sbGFib3JhdGlvbjogI2Y3NjM0ZCxcbiAgICBjb21tdW5pY2F0aW9uOiAjMTFhNjc2LFxuICAgIGNvbnRlbnQ6ICMzOTliZTIsXG4gICAgaW50ZXJmYWNlOiAjYTM3OGZmXG4pICFkZWZhdWx0O1xuXG4vLyBNb29kbGUgNC40IG9ud2FyZHMuXG4kYWN0aXZpdHktaWNvbi1jb2xvcnM6IChcbiAgICBhZG1pbmlzdHJhdGlvbjogI2RhNThlZixcbiAgICBhc3Nlc3NtZW50OiAjZjkwMDg2LFxuICAgIGNvbGxhYm9yYXRpb246ICM1YjQwZmYsXG4gICAgY29tbXVuaWNhdGlvbjogI2ViNjIwMCxcbiAgICBjb250ZW50OiAjMDA5OWFkLFxuICAgIGludGVyYWN0aXZlY29udGVudDogIzhkM2QxYlxuKSAhZGVmYXVsdDtcblxuJGFjdGl2aXR5LWljb24tY29sb3ItZmlsdGVyczogKFxuICAgIGFkbWluaXN0cmF0aW9uOiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoNDUlKSBzZXBpYSg0NiUpIHNhdHVyYXRlKDM4MTklKSBodWUtcm90YXRlKDI2MGRlZykgYnJpZ2h0bmVzcygxMDElKSBjb250cmFzdCg4NyUpLFxuICAgIGFzc2Vzc21lbnQ6IGJyaWdodG5lc3MoMCUpIGludmVydCgzNiUpIHNlcGlhKDk4JSkgc2F0dXJhdGUoNjk2OSUpIGh1ZS1yb3RhdGUoMzE1ZGVnKSBicmlnaHRuZXNzKDkwJSkgY29udHJhc3QoMTE5JSksXG4gICAgY29sbGFib3JhdGlvbjogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDI1JSkgc2VwaWEoNTQlKSBzYXR1cmF0ZSg2MjI2JSkgaHVlLXJvdGF0ZSgyNDVkZWcpIGJyaWdodG5lc3MoMTAwJSkgY29udHJhc3QoMTAyJSksXG4gICAgY29tbXVuaWNhdGlvbjogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDQ4JSkgc2VwaWEoNzQlKSBzYXR1cmF0ZSg0ODg3JSkgaHVlLXJvdGF0ZSgxMWRlZykgYnJpZ2h0bmVzcygxMDIlKSBjb250cmFzdCgxMDElKSxcbiAgICBjb250ZW50OiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoNDklKSBzZXBpYSg1MiUpIHNhdHVyYXRlKDQ2NzUlKSBodWUtcm90YXRlKDE1NmRlZykgYnJpZ2h0bmVzcyg4OSUpIGNvbnRyYXN0KDEwMiUpLFxuICAgIGludGVyYWN0aXZlY29udGVudDogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDI1JSkgc2VwaWEoNjMlKSBzYXR1cmF0ZSgxMTUyJSkgaHVlLXJvdGF0ZSgzNDRkZWcpIGJyaWdodG5lc3MoOTQlKSBjb250cmFzdCg5MSUpXG4pICFkZWZhdWx0O1xuXG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY2F0ZWdvcnk6ICM4ZTI0YWEgIWRlZmF1bHQ7XG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY291cnNlOiAkcmVkICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWdyb3VwOiAkeWVsbG93ICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LXVzZXI6ICRibHVlICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LXNpdGU6ICRncmVlbiAhZGVmYXVsdDtcblxuLy8gQ2FsZW5kYXIgZXZlbnQgY2F0ZWdvcnkgYmFja2dyb3VuZCBjb2xvcnMuXG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY29sb3JzOiAoXG4gICAgY2F0ZWdvcnk6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1jYXRlZ29yeSxcbiAgICBjb3Vyc2U6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1jb3Vyc2UsXG4gICAgZ3JvdXA6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1ncm91cCxcbiAgICB1c2VyOiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktdXNlcixcbiAgICBzaXRlOiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktc2l0ZSxcbikgIWRlZmF1bHQ7XG4iLCJAdXNlIFwic3JjL3RoZW1lL2dsb2JhbHNcIiBhcyAqO1xuXG46aG9zdCB7XG5cbiAgICAuYWRkb24tZm9ydW0tc3RhciB7XG4gICAgICAgIGNvbG9yOiB2YXIoLS1jb3JlLXN0YXItY29sb3IpO1xuICAgIH1cblxuICAgIC5jb3JlLWdyb3VwbmFtZSB7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgIGdhcDogNHB4O1xuICAgIH1cblxuICAgIC5hZGRvbi1tb2QtZm9ydW0tZGlzY3Vzc2lvbi5pdGVtIHtcbiAgICAgICAgaW9uLWxhYmVsIHtcbiAgICAgICAgICAgIG1hcmdpbi10b3A6IDRweDtcblxuICAgICAgICAgICAgLml0ZW0taGVhZGluZyB7XG4gICAgICAgICAgICAgICAgbWFyZ2luLXRvcDogOHB4O1xuICAgICAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDhweDtcbiAgICAgICAgICAgICAgICBmb250LXdlaWdodDogYm9sZDtcblxuICAgICAgICAgICAgICAgIGlvbi1pY29uIHtcbiAgICAgICAgICAgICAgICAgICAgQGluY2x1ZGUgbWFyZ2luKDAsIDZweCwgMCwgMCk7XG5cbiAgICAgICAgICAgICAgICAgICAgJi5hZGRvbi1tb2QtZm9ydW0tbG9ja2VkLWljb24ge1xuICAgICAgICAgICAgICAgICAgICAgICAgQGluY2x1ZGUgbWFyZ2luLWhvcml6b250YWwoNHB4LCAwcHgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I6IHZhcigtLWdyYXktNTAwKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBjb3JlLXVzZXItYXZhdGFyIHtcbiAgICAgICAgICAgIC0tY29yZS1hdmF0YXItc2l6ZTogdmFyKC0tYWRkb24tZm9ydW0tYXZhdGFyLXNpemUpO1xuXG4gICAgICAgICAgICBAaW5jbHVkZSBtYXJnaW4oMCwgOHB4LCAwLCAwKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5hZGRvbi1tb2QtZm9ydW0tZGlzY3Vzc2lvbi1pbmZvIHtcbiAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICB9XG5cbiAgICAgICAgLmFkZG9uLW1vZC1mb3J1bS1kaXNjdXNzaW9uLWluZm8gLmFkZG9uLW1vZC1mb3J1bS1kaXNjdXNzaW9uLWF1dGhvciB7XG4gICAgICAgICAgICBmbGV4LWdyb3c6IDE7XG4gICAgICAgIH1cblxuICAgICAgICAuYWRkb24tbW9kLWZvcnVtLWRpc2N1c3Npb24tdGl0bGUge1xuICAgICAgICAgICAgQGluY2x1ZGUgbWFyZ2luLWhvcml6b250YWwobnVsbCwgOHB4KTtcbiAgICAgICAgICAgIGxpbmUtaGVpZ2h0OiAxOHB4O1xuICAgICAgICB9XG5cblxuICAgICAgICAuYWRkb24tbW9kLWZvcnVtLWRpc2N1c3Npb24tbW9yZS1pbmZvLmlvcyB7XG4gICAgICAgICAgICBmb250LXNpemU6IDAuOXJlbTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlvbi1idXR0b24ge1xuICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgQGluY2x1ZGUgcG9zaXRpb24gKDRweCwgOHB4LCBudWxsLCBudWxsKTtcbiAgICAgICAgfVxuXG4gICAgfVxuXG4gICAgLmNvcmUtZ3JvdXAtc2VsZWN0b3Ige1xuICAgICAgICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tc3BhY2VyLWNvbG9yKTtcbiAgICB9XG5cbiAgICAucmlwcGxlLXBhcmVudCB7XG4gICAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICAgICAgaW9uLXJpcHBsZS1lZmZlY3Qge1xuICAgICAgICAgICAgei1pbmRleDogMTtcbiAgICAgICAgfVxuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
/**
 * Discussions manager.
 */
_staticBlock();
class AddonModForumDiscussionsManager extends _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_20__.CoreListItemsManager {
  constructor(source, page) {
    super(source, page.route.component);
    this.page = page;
  }
  /**
   * @inheritdoc
   */
  getDefaultItem() {
    const source = this.getSource();
    return this.items.find(discussion => !source.isNewDiscussionForm(discussion)) || null;
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this11 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const forum = _this11.getSource().forum;
      if (!forum) {
        return;
      }
      try {
        yield _addons_mod_forum_services_forum__WEBPACK_IMPORTED_MODULE_5__.AddonModForum.logView(forum.id);
        _features_course_services_course__WEBPACK_IMPORTED_MODULE_12__.CoreCourse.checkModuleCompletion(_this11.page.courseId, _this11.page.module.completiondata);
      } catch {
        // Ignore errors.
      }
      _this11.page.analyticsLogEvent('mod_forum_view_forum');
    })();
  }
  /**
   * Check whether there is any discussion in the items.
   *
   * @returns Whether there is a discussion.
   */
  get hasDiscussions() {
    const source = this.getSource();
    const items = source.getItems();
    return items !== null && items.some(item => !source.isNewDiscussionForm(item));
  }
}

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
//# sourceMappingURL=default-src_addons_mod_forum_components_index_index_ts.js.map