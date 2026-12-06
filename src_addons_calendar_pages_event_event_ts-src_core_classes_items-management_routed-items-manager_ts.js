"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_calendar_pages_event_event_ts-src_core_classes_items-management_routed-items-manager_ts"],{

/***/ 30759
/*!**************************************************!*\
  !*** ./src/addons/calendar/pages/event/event.ts ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonCalendarEventPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _services_calendar__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/calendar */ 8224);
/* harmony import */ var _services_calendar_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/calendar-helper */ 68581);
/* harmony import */ var _services_calendar_offline__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/calendar-offline */ 57186);
/* harmony import */ var _services_calendar_sync__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/calendar-sync */ 13462);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/course/services/course-module-helper */ 95384);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _addons_calendar_classes_events_source__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @addons/calendar/classes/events-source */ 90137);
/* harmony import */ var _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @classes/items-management/swipe-navigation-items-manager */ 52266);
/* harmony import */ var _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @features/reminders/services/reminders */ 21604);
/* harmony import */ var _services_local_notifications__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/local-notifications */ 51099);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _services_config__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/config */ 98755);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @services/overlays/popovers */ 24813);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @addons/calendar/constants */ 99234);
/* harmony import */ var _features_reminders_constants__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @features/reminders/constants */ 43959);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @features/user/services/user-preferences */ 11549);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../core/components/mod-icon/mod-icon */ 32572);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_link__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ../../../../core/directives/link */ 23007);
/* harmony import */ var _core_directives_collapsible_header__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ../../../../core/directives/collapsible-header */ 68273);
/* harmony import */ var _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ../../../../core/directives/swipe-navigation */ 28988);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! ../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_no_period__WEBPACK_IMPORTED_MODULE_49__ = __webpack_require__(/*! ../../../../core/pipes/no-period */ 32885);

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

















































const _c0 = a0 => ["ion-text-wrap", "addon-calendar-event", a0];
const _c1 = a0 => ({
  $a: a0
});
function AddonCalendarEventPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](1, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", ctx_r0.event.name)("contextLevel", ctx_r0.event.contextLevel)("contextInstanceId", ctx_r0.event.contextInstanceId)("sanitize", ctx_r0.event.offline);
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "core-mod-icon", 13);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("modicon", ctx_r0.event.moduleIcon)("showAlt", false)("modname", ctx_r0.event.modulename)("componentId", ctx_r0.event.instance)("purpose", ctx_r0.event.purpose)("isBranded", ctx_r0.event.branded);
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "ion-icon", 14);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("name", ctx_r0.event.eventIcon);
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "span", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](ctx_r0.event.iconTitle);
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](0, "core-alert-card", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](2, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind2"](2, 3, "core.hasdatatosync", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpureFunction1"](6, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 1, "addon.calendar.calendarevent"))));
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-note", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](1, "ion-icon", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](3, 1, "core.deletedoffline"), " ");
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-item", 20)(1, "ion-label")(2, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](6, "core-format-text", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("href", ctx_r0.courseUrl)("capture", true)("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](4, 6, "core.course"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", ctx_r0.courseName)("contextInstanceId", ctx_r0.courseId);
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-item", 21)(1, "ion-label")(2, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](6, "core-format-text", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](4, 3, "core.group"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", ctx_r0.groupName)("contextInstanceId", ctx_r0.event.courseid);
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-item", 17)(1, "ion-label")(2, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](6, "core-format-text", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](4, 3, "core.category"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", ctx_r0.categoryPath)("contextInstanceId", ctx_r0.event.categoryid);
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-item", 17)(1, "ion-label")(2, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](6, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](4, 5, "core.description"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", ctx_r0.event.description)("contextLevel", ctx_r0.event.contextLevel)("contextInstanceId", ctx_r0.event.contextInstanceId)("sanitize", ctx_r0.event.offline);
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-item", 17)(1, "ion-label")(2, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](5, "p")(6, "a", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](7, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](4, 7, "core.location"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("href", ctx_r0.event.encodedLocation, _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵsanitizeUrl"])("autoLogin", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", ctx_r0.event.location)("contextLevel", ctx_r0.event.contextLevel)("contextInstanceId", ctx_r0.event.contextInstanceId)("sanitize", ctx_r0.event.offline);
  }
}
function AddonCalendarEventPage_Conditional_22_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "ion-button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("href", ctx_r0.moduleUrl)("capture", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](4, 3, "addon.calendar.gotoactivity"), " ");
  }
}
function AddonCalendarEventPage_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-list")(1, "ion-item", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](2, AddonCalendarEventPage_Conditional_22_Conditional_2_Template, 1, 6, "core-mod-icon", 13)(3, AddonCalendarEventPage_Conditional_22_Conditional_3_Template, 1, 1, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](4, "ion-label")(5, "span", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](8, AddonCalendarEventPage_Conditional_22_Conditional_8_Template, 2, 1, "span", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](9, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](10, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](11, AddonCalendarEventPage_Conditional_22_Conditional_11_Template, 3, 8, "core-alert-card", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](12, "ion-item", 17)(13, "ion-label")(14, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](16, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](17, "core-format-text", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](18, AddonCalendarEventPage_Conditional_22_Conditional_18_Template, 4, 3, "ion-note", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](19, "ion-item")(20, "ion-label")(21, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](23, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](24, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](26, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](27, AddonCalendarEventPage_Conditional_22_Conditional_27_Template, 7, 8, "ion-item", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](28, AddonCalendarEventPage_Conditional_22_Conditional_28_Template, 7, 5, "ion-item", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](29, AddonCalendarEventPage_Conditional_22_Conditional_29_Template, 7, 5, "ion-item", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](30, AddonCalendarEventPage_Conditional_22_Conditional_30_Template, 7, 7, "ion-item", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](31, AddonCalendarEventPage_Conditional_22_Conditional_31_Template, 8, 9, "ion-item", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](32, AddonCalendarEventPage_Conditional_22_Conditional_32_Template, 5, 5, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpureFunction1"](30, _c0, "addon-calendar-eventtype-" + ctx_r0.event.eventtype));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.event.moduleIcon ? 2 : ctx_r0.event.eventIcon ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](7, 22, "addon.calendar.type" + ctx_r0.event.formattedType), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.event.moduleIcon && ctx_r0.event.iconTitle ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", ctx_r0.event.name)("contextLevel", ctx_r0.event.contextLevel)("contextInstanceId", ctx_r0.event.contextInstanceId)("sanitize", ctx_r0.event.offline);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.hasOffline || ctx_r0.event.deleted ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](16, 24, "addon.calendar.when"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", ctx_r0.event.formattedtime)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.event.deleted ? 18 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](23, 26, "addon.calendar.eventtype"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](26, 28, "addon.calendar.type" + ctx_r0.event.formattedType));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.courseName ? 27 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.groupName ? 28 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.categoryPath ? 29 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.event.description ? 30 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.event.location ? 31 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.moduleUrl ? 32 : -1);
  }
}
function AddonCalendarEventPage_Conditional_23_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "core-alert-card", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](3, "div", 29)(4, "ion-button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("click", function AddonCalendarEventPage_Conditional_23_Conditional_0_Template_ion_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.hideAlarmWarning());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](7, "coreNoPeriod");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](8, "ion-button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("click", function AddonCalendarEventPage_Conditional_23_Conditional_0_Template_ion_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.openAlarmSettings());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](1, 4, "core.exactalarmsturnedoff"))("message", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](2, 6, "core.exactalarmsturnedoffmessage"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](7, 10, _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](6, 8, "core.dontshowagain")), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](10, 12, "core.turnon"));
  }
}
function AddonCalendarEventPage_Conditional_23_ng_container_7_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const reminder_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](reminder_r4.sublabel);
  }
}
function AddonCalendarEventPage_Conditional_23_ng_container_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-item", 17)(1, "ion-label")(2, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](4, AddonCalendarEventPage_Conditional_23_ng_container_7_Conditional_1_Conditional_4_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](5, "ion-button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("click", function AddonCalendarEventPage_Conditional_23_ng_container_7_Conditional_1_Template_ion_button_click_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r3);
      const reminder_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]().$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.deleteReminder(reminder_r4.id, $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](7, "ion-icon", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const reminder_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵclassProp"]("item-dimmed", reminder_r4.timestamp <= ctx_r0.currentTime);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](reminder_r4.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](reminder_r4.sublabel ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](6, 5, "core.delete"));
  }
}
function AddonCalendarEventPage_Conditional_23_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](1, AddonCalendarEventPage_Conditional_23_ng_container_7_Conditional_1_Template, 8, 7, "ion-item", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const reminder_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](reminder_r4.timestamp > 0 ? 1 : -1);
  }
}
function AddonCalendarEventPage_Conditional_23_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "ion-button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("click", function AddonCalendarEventPage_Conditional_23_Conditional_8_Template_ion_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.addReminder());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](4, 1, "addon.calendar.setnewreminder"), " ");
  }
}
function AddonCalendarEventPage_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](0, AddonCalendarEventPage_Conditional_23_Conditional_0_Template, 11, 14, "core-alert-card", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](1, "ion-card")(2, "ion-item")(3, "ion-label")(4, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtemplate"](7, AddonCalendarEventPage_Conditional_23_ng_container_7_Template, 2, 1, "ng-container", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](8, AddonCalendarEventPage_Conditional_23_Conditional_8_Template, 5, 3, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](!ctx_r0.canScheduleExactAlarms && !ctx_r0.scheduleExactWarningHidden ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](6, 4, "addon.calendar.reminders"));
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("ngForOf", ctx_r0.reminders);
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx_r0.event.timestart > ctx_r0.currentTime ? 8 : -1);
  }
}
/**
 * Page that displays a single calendar event.
 */
class AddonCalendarEventPage {
  constructor() {
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_15__.ActivatedRoute);
    this.eventLoaded = false;
    this.courseName = '';
    this.courseUrl = '';
    this.remindersEnabled = false;
    this.moduleUrl = '';
    this.categoryPath = '';
    this.currentTime = -1;
    this.reminders = [];
    this.canEdit = false;
    this.hasOffline = false;
    this.isOnline = _services_network__WEBPACK_IMPORTED_MODULE_6__.CoreNetwork.onlineSignal;
    this.syncIcon = "spinner" /* CoreSyncIcon.LOADING */; // Sync icon.
    this.canScheduleExactAlarms = true;
    this.scheduleExactWarningHidden = false;
    this.remindersEnabled = _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_20__.CoreReminders.isEnabled();
    this.siteHomeId = _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteHomeId();
    this.currentSiteId = _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteId();
    // Check if site supports editing. No need to check allowed types, event.canedit already does it.
    this.canEdit = _services_calendar__WEBPACK_IMPORTED_MODULE_2__.AddonCalendar.canEditEventsInSite();
    // Listen for event edited. If current event is edited, reload the data.
    this.editEventObserver = _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.on(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_28__.ADDON_CALENDAR_EDIT_EVENT_EVENT, data => {
      if (data && data.eventId === this.eventId) {
        this.eventLoaded = false;
        this.refreshEvent(true, false);
      }
    }, this.currentSiteId);
    // Listen for event created. If user edits the data of a new offline event or it's sent to server, this event is triggered.
    this.newEventObserver = _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.on(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_28__.ADDON_CALENDAR_NEW_EVENT_EVENT, data => {
      if (this.eventId < 0 && data && (data.eventId === this.eventId || data.oldEventId === this.eventId)) {
        this.eventId = data.eventId;
        this.eventLoaded = false;
        this.refreshEvent(true, false);
      }
    }, this.currentSiteId);
    // Refresh data if this calendar event is synchronized automatically.
    this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.on(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_28__.ADDON_CALENDAR_AUTO_SYNCED, data => this.checkSyncResult(false, data), this.currentSiteId);
    // Refresh data if calendar events are synchronized manually but not by this page.
    this.manualSyncObserver = _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.on(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_28__.ADDON_CALENDAR_MANUAL_SYNCED, data => this.checkSyncResult(true, data), this.currentSiteId);
    // Reload reminders if default notification time changes.
    this.defaultTimeChangedObserver = _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.on(_features_reminders_constants__WEBPACK_IMPORTED_MODULE_29__.REMINDERS_DEFAULT_NOTIFICATION_TIME_CHANGED, () => {
      this.loadReminders();
    }, this.currentSiteId);
    // Set and update current time. Use a 5 seconds error margin.
    this.currentTime = _static_time__WEBPACK_IMPORTED_MODULE_11__.CoreTime.timestamp();
    this.updateCurrentTime = window.setInterval(() => {
      this.currentTime = _static_time__WEBPACK_IMPORTED_MODULE_11__.CoreTime.timestamp();
    }, 5000);
    this.checkExactAlarms();
    this.appResumeSubscription = _services_platform__WEBPACK_IMPORTED_MODULE_22__.CorePlatform.resume.subscribe(() => {
      this.checkExactAlarms();
    });
  }
  /**
   * Load reminders.
   *
   * @returns Promise resolved when done.
   */
  loadReminders() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.remindersEnabled || !_this.event) {
        return;
      }
      _this.reminders = yield _services_calendar_helper__WEBPACK_IMPORTED_MODULE_3__.AddonCalendarHelper.getEventReminders(_this.eventId, _this.event.timestart, _this.currentSiteId);
    })();
  }
  /**
   * Check if the app can schedule exact alarms.
   */
  checkExactAlarms() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.scheduleExactWarningHidden = !!(yield _services_config__WEBPACK_IMPORTED_MODULE_23__.CoreConfig.get(_core_constants__WEBPACK_IMPORTED_MODULE_16__.CoreConfigSettingKey.DONT_SHOW_EXACT_ALARMS_WARNING, 0));
      _this2.canScheduleExactAlarms = yield _services_local_notifications__WEBPACK_IMPORTED_MODULE_21__.CoreLocalNotifications.canScheduleExactAlarms();
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this3.eventId = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRequiredRouteNumberParam('id');
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.back();
        return;
      }
      _this3.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
      yield _this3.initializeSwipeManager();
      yield _this3.fetchEvent();
    })();
  }
  /**
   * Fetches the event and updates the view.
   *
   * @param sync Whether it should try to synchronize offline events.
   * @param showErrors Whether to show sync errors to the user.
   * @returns Promise resolved when done.
   */
  fetchEvent() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      if (sync) {
        const deleted = yield _this4.syncEvents(showErrors);
        if (deleted) {
          return;
        }
      }
      try {
        // Get the event data.
        if (_this4.eventId >= 0) {
          const event = yield _services_calendar__WEBPACK_IMPORTED_MODULE_2__.AddonCalendar.getEventById(_this4.eventId);
          _this4.event = yield _services_calendar_helper__WEBPACK_IMPORTED_MODULE_3__.AddonCalendarHelper.formatEventData(event);
        }
        try {
          const offlineEvent = _services_calendar_helper__WEBPACK_IMPORTED_MODULE_3__.AddonCalendarHelper.formatOfflineEventData(yield _services_calendar_offline__WEBPACK_IMPORTED_MODULE_4__.AddonCalendarOffline.getEvent(_this4.eventId));
          // There is offline data, apply it.
          _this4.hasOffline = true;
          _this4.event = Object.assign(_this4.event || {}, offlineEvent);
        } catch {
          // No offline data.
          _this4.hasOffline = false;
          if (_this4.eventId < 0) {
            // It's an offline event, but it wasn't found. Shouldn't happen.
            _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__.CoreAlerts.showError('Event not found.');
            _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.back();
            return;
          }
        }
        if (!_this4.event) {
          return; // At this point we should always have the event, adding this check to avoid TS errors.
        }
        // Load reminders.
        _this4.loadReminders();
        // Reset some of the calculated data.
        _this4.categoryPath = '';
        _this4.courseName = '';
        _this4.courseUrl = '';
        _this4.moduleUrl = '';
        if (_this4.event.moduleIcon) {
          // It's a module event, translate the module name to the current language.
          const name = _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.translateModuleName(_this4.event.modulename || '');
          if (!name.includes('core.mod_')) {
            _this4.event.modulename = name;
          }
          // Get the module URL.
          _this4.moduleUrl = _this4.event.url || '';
        }
        const promises = [];
        const event = _this4.event;
        const courseId = _this4.event.courseid;
        if (courseId != _this4.siteHomeId) {
          // If the event belongs to a course, get the course name and the URL to view it.
          if (_this4.event.course) {
            _this4.courseId = _this4.event.course.id;
            _this4.courseName = _this4.event.course.fullname;
            _this4.courseUrl = _this4.event.course.viewurl;
          }
        }
        // If it's a group event, get the name of the group.
        if (courseId && _this4.event.groupid) {
          _this4.groupName = event.groupname;
        }
        if (_this4.event.iscategoryevent && _this4.event.category) {
          _this4.categoryPath = _this4.event.category.nestedname;
        }
        if (_this4.event.location) {
          // Build a link to open the address in maps.
          _this4.event.location = _static_text__WEBPACK_IMPORTED_MODULE_8__.CoreText.decodeHTML(_this4.event.location);
          _this4.event.encodedLocation = _singletons__WEBPACK_IMPORTED_MODULE_12__.DomSanitizer.bypassSecurityTrustUrl(_static_url__WEBPACK_IMPORTED_MODULE_27__.CoreUrl.buildMapsURL({
            query: _this4.event.location
          }));
        }
        // Check if event was deleted in offine.
        promises.push(_services_calendar_offline__WEBPACK_IMPORTED_MODULE_4__.AddonCalendarOffline.isEventDeleted(_this4.eventId).then(deleted => {
          event.deleted = deleted;
          return;
        }));
        // Re-calculate the formatted time so it uses the device date.
        promises.push(_features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_32__.CoreUserPreferences.getTimeFormat().then(/*#__PURE__*/function () {
          var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (timeFormat) {
            event.formattedtime = yield _services_calendar__WEBPACK_IMPORTED_MODULE_2__.AddonCalendar.formatEventTime(event, timeFormat);
            return;
          });
          return function (_x) {
            return _ref.apply(this, arguments);
          };
        }()));
        yield Promise.all(promises);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.calendar.errorloadevent')
        });
      }
      _this4.eventLoaded = true;
      _this4.syncIcon = "fas-rotate" /* CoreSyncIcon.SYNC */;
    }).apply(this, arguments);
  }
  /**
   * Initialize swipe manager if enabled.
   */
  initializeSwipeManager() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const date = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteParam('date');
      const source = date && _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_17__.CoreRoutedItemsManagerSourcesTracker.getSource(_addons_calendar_classes_events_source__WEBPACK_IMPORTED_MODULE_18__.AddonCalendarEventsSource, [date]);
      if (!source) {
        return;
      }
      _this5.events = new AddonCalendarEventsSwipeItemsManager(source);
      yield _this5.events.start();
    })();
  }
  /**
   * Sync offline events.
   *
   * @param showErrors Whether to show sync errors to the user.
   * @returns Promise resolved with boolean: whether event was deleted on sync.
   */
  syncEvents() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (showErrors = false) {
      let deleted = false;
      // Try to synchronize offline events.
      try {
        const result = yield _services_calendar_sync__WEBPACK_IMPORTED_MODULE_5__.AddonCalendarSync.syncEvents();
        if (result.warnings && result.warnings.length) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__.CoreAlerts.show({
            message: result.warnings[0]
          });
        }
        if (result.deleted && result.deleted.includes(_this6.eventId)) {
          // This event was deleted during the sync.
          deleted = true;
        } else if (_this6.eventId < 0 && result.offlineIdMap[_this6.eventId]) {
          // Event was created, use the online ID.
          _this6.eventId = result.offlineIdMap[_this6.eventId];
        }
        if (result.updated) {
          // Trigger a manual sync event.
          result.source = 'event';
          _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.trigger(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_28__.ADDON_CALENDAR_MANUAL_SYNCED, result, _this6.currentSiteId);
        }
      } catch (error) {
        if (showErrors) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.errorsync')
          });
        }
      }
      return deleted;
    }).apply(this, arguments);
  }
  /**
   * Add a reminder for this event.
   */
  addReminder() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.event || !_this7.event.id) {
        return;
      }
      const {
        CoreRemindersSetReminderMenuComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_reminders_components_set-reminder-menu_set-reminder-menu_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/reminders/components/set-reminder-menu/set-reminder-menu */ 64260));
      const reminderTime = yield _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_25__.CorePopovers.open({
        component: CoreRemindersSetReminderMenuComponent,
        componentProps: {
          eventTime: _this7.event.timestart
        }
        // TODO: Add event to open the popover in place.
      });
      if (reminderTime === undefined) {
        // User canceled.
        return;
      }
      yield _services_calendar__WEBPACK_IMPORTED_MODULE_2__.AddonCalendar.addEventReminder(_this7.event, reminderTime.timeBefore, _this7.currentSiteId);
      yield _this7.loadReminders();
    })();
  }
  /**
   * Delete the selected reminder.
   *
   * @param id Reminder ID.
   * @param e Click event.
   */
  deleteReminder(id, e) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      e.preventDefault();
      e.stopPropagation();
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.areyousure'));
        const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_26__.CoreLoadings.show('core.deleting', true);
        try {
          yield _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_20__.CoreReminders.removeReminder(id);
          yield _this8.loadReminders();
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__.CoreAlerts.showError(error, {
            default: 'Error deleting reminder'
          });
        } finally {
          modal.dismiss();
        }
      } catch {
        // Ignore errors.
      }
    })();
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   * @param done Function to call when done.
   * @param showErrors Whether to show sync errors to the user.
   * @returns Promise resolved when done.
   */
  doRefresh(_x2, _x3) {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresher, done, showErrors = false) {
      if (!_this9.eventLoaded) {
        return;
      }
      yield _this9.refreshEvent(true, showErrors).finally(() => {
        refresher?.complete();
        done && done();
      });
    }).apply(this, arguments);
  }
  /**
   * Refresh the event.
   *
   * @param sync Whether it should try to synchronize offline events.
   * @param showErrors Whether to show sync errors to the user.
   * @returns Promise resolved when done.
   */
  refreshEvent() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      _this0.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
      const promises = [];
      if (_this0.eventId > 0) {
        promises.push(_services_calendar__WEBPACK_IMPORTED_MODULE_2__.AddonCalendar.invalidateEvent(_this0.eventId));
      }
      promises.push(_services_calendar__WEBPACK_IMPORTED_MODULE_2__.AddonCalendar.invalidateTimeFormat());
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.allPromisesIgnoringErrors(promises);
      yield _this0.fetchEvent(sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Open the page to edit the event.
   */
  openEdit() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.navigateToSitePath(`/calendar/edit/${this.eventId}`);
  }
  /**
   * Delete the event.
   */
  deleteEvent() {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this1.event) {
        return;
      }
      let message;
      const options = {
        header: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.calendar.deleteevent')
      };
      if (_this1.event.eventcount > 1) {
        // It's a repeated event.
        message = _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.calendar.confirmeventseriesdelete', {
          $a: {
            name: _this1.event.name,
            count: _this1.event.eventcount
          }
        });
        options.inputs = [{
          type: 'radio',
          name: 'deleteall',
          checked: true,
          value: false,
          label: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.calendar.deleteoneevent')
        }, {
          type: 'radio',
          name: 'deleteall',
          checked: false,
          value: true,
          label: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.calendar.deleteallevents')
        }];
      } else {
        // Not repeated, display a simple confirm.
        message = _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.calendar.confirmeventdelete', {
          $a: _this1.event.name
        });
      }
      let deleteAll = false;
      try {
        deleteAll = yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__.CoreAlerts.confirm(message, options);
      } catch {
        // User canceled.
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_26__.CoreLoadings.show('core.sending', true);
      try {
        let onlineEventDeleted = false;
        if (_this1.event.id < 0) {
          yield _services_calendar_offline__WEBPACK_IMPORTED_MODULE_4__.AddonCalendarOffline.deleteEvent(_this1.event.id);
        } else {
          onlineEventDeleted = yield _services_calendar__WEBPACK_IMPORTED_MODULE_2__.AddonCalendar.deleteEvent(_this1.event.id, _this1.event.name, deleteAll);
        }
        if (onlineEventDeleted) {
          // Event deleted, invalidate right days & months.
          try {
            yield _services_calendar_helper__WEBPACK_IMPORTED_MODULE_3__.AddonCalendarHelper.refreshAfterChangeEvent(_this1.event, deleteAll ? _this1.event.eventcount : 1);
          } catch {
            // Ignore errors.
          }
        }
        // Trigger an event.
        if (_this1.event.id < 0) {
          _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.trigger(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_28__.ADDON_CALENDAR_NEW_EVENT_DISCARDED_EVENT, {}, _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteId());
        } else {
          _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.trigger(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_28__.ADDON_CALENDAR_DELETED_EVENT_EVENT, {
            eventId: _this1.eventId,
            sent: onlineEventDeleted
          }, _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteId());
        }
        if (onlineEventDeleted || _this1.event.id < 0) {
          _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_24__.CoreToasts.show({
            message: 'addon.calendar.eventcalendareventdeleted',
            translateMessage: true,
            duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_24__.ToastDuration.LONG
          });
          // Event deleted, close the view.
          _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.back();
        } else {
          // Event deleted in offline, just mark it as deleted.
          _this1.event.deleted = true;
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__.CoreAlerts.showError(error, {
          default: 'Error deleting event.'
        });
      }
      modal.dismiss();
    })();
  }
  /**
   * Undo delete the event.
   */
  undoDelete() {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this10.event) {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_26__.CoreLoadings.show('core.sending', true);
      try {
        yield _services_calendar_offline__WEBPACK_IMPORTED_MODULE_4__.AddonCalendarOffline.unmarkDeleted(_this10.event.id);
        // Trigger an event.
        _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.trigger(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_28__.ADDON_CALENDAR_UNDELETED_EVENT_EVENT, {
          eventId: _this10.eventId
        }, _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteId());
        _this10.event.deleted = false;
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_30__.CoreAlerts.showError(error, {
          default: 'Error undeleting event.'
        });
      }
      modal.dismiss();
    })();
  }
  /**
   * Check the result of an automatic sync or a manual sync not done by this page.
   *
   * @param isManual Whether it's a manual sync.
   * @param data Sync result.
   */
  checkSyncResult(isManual, data) {
    if (!data) {
      return;
    }
    if (data.deleted && data.deleted.includes(this.eventId)) {
      _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_24__.CoreToasts.show({
        message: 'addon.calendar.eventcalendareventdeleted',
        translateMessage: true,
        duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_24__.ToastDuration.LONG
      });
      // Event was deleted, close the view.
      _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.back();
    } else if (data.events && (!isManual || data.source !== 'event')) {
      if (this.eventId < 0) {
        if (data.offlineIdMap[this.eventId]) {
          // Event was created, use the online ID.
          this.eventId = data.offlineIdMap[this.eventId];
          this.eventLoaded = false;
          this.refreshEvent();
        }
      } else {
        const found = data.events.some(ev => ev.id === this.eventId);
        if (found) {
          this.eventLoaded = false;
          this.refreshEvent();
        }
      }
    }
  }
  /**
   * Open alarm settings.
   */
  openAlarmSettings() {
    _services_local_notifications__WEBPACK_IMPORTED_MODULE_21__.CoreLocalNotifications.openAlarmSettings();
  }
  /**
   * Hide alarm warning.
   */
  hideAlarmWarning() {
    _services_config__WEBPACK_IMPORTED_MODULE_23__.CoreConfig.set(_core_constants__WEBPACK_IMPORTED_MODULE_16__.CoreConfigSettingKey.DONT_SHOW_EXACT_ALARMS_WARNING, 1);
    this.scheduleExactWarningHidden = true;
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.editEventObserver.off();
    this.syncObserver.off();
    this.manualSyncObserver.off();
    this.newEventObserver.off();
    this.events?.destroy();
    this.appResumeSubscription.unsubscribe();
    clearInterval(this.updateCurrentTime);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCalendarEventPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCalendarEventPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵdefineComponent"]({
    type: AddonCalendarEventPage,
    selectors: [["page-addon-calendar-event"]],
    decls: 24,
    vars: 35,
    consts: [["collapsible", ""], ["slot", "start"], [3, "text"], ["slot", "end"], [3, "action", "hidden", "priority", "content", "iconAction", "closeOnClick"], ["iconAction", "fas-pen", 3, "action", "hidden", "priority", "content"], ["iconAction", "fas-trash", 3, "action", "hidden", "priority", "content"], ["iconAction", "fas-rotate-left", 3, "action", "hidden", "priority", "content"], [3, "core-swipe-navigation"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [3, "text", "contextLevel", "contextInstanceId", "sanitize"], ["slot", "start", 3, "modicon", "showAlt", "modname", "componentId", "purpose", "isBranded"], ["aria-hidden", "true", "slot", "start", 3, "name"], [1, "sr-only"], ["type", "warning", 3, "message"], [1, "ion-text-wrap"], [1, "item-heading"], [3, "text", "filter"], ["core-link", "", 1, "ion-text-wrap", 3, "href", "capture", "detail"], [1, "ion-text-wrap", "core-groupname"], ["name", "fas-trash", "aria-hidden", "true"], ["contextLevel", "course", 3, "text", "contextInstanceId"], ["contextLevel", "coursecat", 3, "text", "contextInstanceId"], ["core-link", "", 3, "href", "autoLogin"], ["expand", "block", "core-link", "", 3, "href", "capture"], ["type", "warning", 3, "title", "message"], [4, "ngFor", "ngForOf"], ["buttons", ""], ["fill", "clear", 3, "click"], ["fill", "outline", 3, "click"], [1, "ion-text-wrap", 3, "item-dimmed"], ["fill", "clear", "slot", "end", 3, "click", "ariaLabel"], ["name", "fas-trash", "color", "danger", "slot", "icon-only", "aria-hidden", "true"], ["expand", "block", 3, "click"]],
    template: function AddonCalendarEventPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](6, AddonCalendarEventPage_Conditional_6_Template, 2, 4, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](7, "ion-buttons", 3)(8, "core-context-menu")(9, "core-context-menu-item", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](10, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("action", function AddonCalendarEventPage_Template_core_context_menu_item_action_9_listener($event) {
          return ctx.doRefresh(undefined, $event, true);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](11, "core-context-menu-item", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("action", function AddonCalendarEventPage_Template_core_context_menu_item_action_11_listener() {
          return ctx.openEdit();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](13, "core-context-menu-item", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("action", function AddonCalendarEventPage_Template_core_context_menu_item_action_13_listener() {
          return ctx.deleteEvent();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](15, "core-context-menu-item", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("action", function AddonCalendarEventPage_Template_core_context_menu_item_action_15_listener() {
          return ctx.undoDelete();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](17, "ion-content", 8)(18, "ion-refresher", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵlistener"]("ionRefresh", function AddonCalendarEventPage_Template_ion_refresher_ionRefresh_18_listener($event) {
          return ctx.doRefresh($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelement"](19, "ion-refresher-content", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipe"](20, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementStart"](21, "core-loading", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](22, AddonCalendarEventPage_Conditional_22_Template, 33, 32, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditionalCreate"](23, AddonCalendarEventPage_Conditional_23_Template, 9, 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](4, 23, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx.event ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("hidden", !ctx.eventLoaded || !ctx.hasOffline && ctx.event && !ctx.event.deleted || !ctx.isOnline())("priority", 400)("content", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](10, 25, "core.settings.synchronizenow"))("iconAction", ctx.syncIcon)("closeOnClick", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("hidden", !ctx.event || !ctx.event.canedit || ctx.event.deleted || !ctx.canEdit && ctx.event.id > 0 || !ctx.isOnline())("priority", 300)("content", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](12, 27, "core.edit"));
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("hidden", !ctx.event || !ctx.event.candelete || ctx.event.deleted)("priority", 200)("content", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](14, 29, "core.delete"));
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("hidden", !ctx.event || !ctx.event.deleted)("priority", 200)("content", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](16, 31, "core.restore"));
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("core-swipe-navigation", ctx.events);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("disabled", !ctx.eventLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵpipeBind1"](20, 33, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵproperty"]("hideUntil", ctx.eventLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx.event ? 22 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_33__["ɵɵconditional"](ctx.remindersEnabled && ctx.event ? 23 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_31__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_34__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonNote, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonBackButton, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_36__.CoreAlertCardComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_37__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_38__.CoreContextMenuItemComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_39__.CoreLoadingComponent, _core_components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_40__.CoreModIconComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_41__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_42__.CoreFormatTextDirective, _core_directives_link__WEBPACK_IMPORTED_MODULE_43__.CoreLinkDirective, _core_directives_collapsible_header__WEBPACK_IMPORTED_MODULE_44__.CoreCollapsibleHeaderDirective, _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_45__.CoreSwipeNavigationDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_46__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_47__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_48__.TranslatePipe, _core_pipes_no_period__WEBPACK_IMPORTED_MODULE_49__.CoreNoPeriodPipe],
    styles: ["\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n[_nghost-%COMP%] {\n  --addon-calendar-blank-day-background-color: var(--light);\n}\n[_nghost-%COMP%]   .item.addon-calendar-event[_ngcontent-%COMP%]    > ion-icon[_ngcontent-%COMP%] {\n  color: white;\n  border-radius: 50%;\n  padding: 0.7rem;\n  --margin-vertical: 12px;\n  --margin-end: 12px;\n  margin-top: var(--margin-vertical);\n  margin-bottom: var(--margin-vertical);\n  margin-inline-end: var(--margin-end);\n}\n[_nghost-%COMP%]   .item.addon-calendar-event.addon-calendar-eventtype-category[_ngcontent-%COMP%]    > ion-icon[_ngcontent-%COMP%] {\n  background-color: #8e24aa;\n}\n[_nghost-%COMP%]   .item.addon-calendar-event.addon-calendar-eventtype-course[_ngcontent-%COMP%]    > ion-icon[_ngcontent-%COMP%] {\n  background-color: #ca3120;\n}\n[_nghost-%COMP%]   .item.addon-calendar-event.addon-calendar-eventtype-group[_ngcontent-%COMP%]    > ion-icon[_ngcontent-%COMP%] {\n  background-color: #f0ad4e;\n}\n[_nghost-%COMP%]   .item.addon-calendar-event.addon-calendar-eventtype-user[_ngcontent-%COMP%]    > ion-icon[_ngcontent-%COMP%] {\n  background-color: #0f6cbf;\n}\n[_nghost-%COMP%]   .item.addon-calendar-event.addon-calendar-eventtype-site[_ngcontent-%COMP%]    > ion-icon[_ngcontent-%COMP%] {\n  background-color: #357a32;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuc3RyaW5nLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuY29sb3Iuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmZ1bmN0aW9ucy5mb250LnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5taXhpbnMuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmNvbXBvbmVudHMubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9jdXN0b20ubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvZ2xvYmFscy5jdXN0b20uc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnZhcmlhYmxlcy5zY3NzIiwid2VicGFjazovLy4vc3JjL2FkZG9ucy9jYWxlbmRhci9jYWxlbmRhci1jb21tb24uc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTs7OztFQUFBO0FDSUE7Ozs7O0VBQUE7QUNEQTs7Ozs7RUFBQTtBQ0hBOzs7OztFQUFBO0FBWUE7Ozs7Ozs7RUFBQTtBQVlBOzs7Ozs7O0VBQUE7QUFlQTs7Ozs7OztFQUFBO0FBZUE7Ozs7Ozs7O0VBQUE7QUNsREE7Ozs7O0VBQUE7QUFPQTs7Ozs7Ozs7OztFQUFBO0FBaUJBOzs7Ozs7Ozs7O0VBQUE7QUMxQkE7Ozs7O0VBQUE7QUNHQTs7OztFQUFBO0FBdU5BOztFQUFBO0FDNU5BOzs7O0VBQUE7QUNBQTs7OztFQUFBO0FBa0VBOzs7O0VBQUE7QUNoRUE7RUFFSSx5REFBQTtBQStHSjtBQTVHUTtFQUNJLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7RUFDQSx1QkFBQTtFQUNBLGtCQUFBO0VBQ0Esa0NBQUE7RUFDQSxxQ0FBQTtFTDRVUixvQ0szVXlDO0FBK0c3QztBQTFHWTtFQUNJLHlCRHVJaUI7QUMzQmpDO0FBN0dZO0VBQ0kseUJEdUlpQjtBQ3hCakM7QUFoSFk7RUFDSSx5QkR1SWlCO0FDckJqQztBQW5IWTtFQUNJLHlCRHVJaUI7QUNsQmpDO0FBdEhZO0VBQ0kseUJEdUlpQjtBQ2ZqQyIsInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogQXBwIEdsb2JhbCB2YXJpYWJsZXMgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogUGxhY2UgaGVyZSB0aGUgZGlmZmVyZW50IGZpbGVzIHlvdSBzaG91bGQgaW1wb3J0IHRvIHVzZSBnbG9iYWwgdmFyaWFibGVzLlxuICovXG5cbiRmb250LXBhdGg6IFwiLi4vYXNzZXRzL2ZvbnRzXCI7XG4kYXNzZXRzLXBhdGg6IFwiLi4vYXNzZXRzXCI7XG5cbkBpbXBvcnQgXCIuL2hlbHBlcnMvaGVscGVyc1wiO1xuQGltcG9ydCBcIi4vZ2xvYmFscy5jdXN0b21cIjtcbkBpbXBvcnQgXCIuL2dsb2JhbHMudmFyaWFibGVzXCI7XG4iLCJAdXNlIFwic2FzczpsaXN0XCI7XG5AdXNlIFwic2FzczpzdHJpbmdcIjtcbkB1c2UgXCJzYXNzOm1ldGFcIjtcblxuLyoqXG4gKiBJbXBvcnRlZCBpb25pYyBzdHJpbmcgZnVuY3Rpb25zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy90aGVtZXMvaW9uaWMuZnVuY3Rpb25zLnN0cmluZy5zY3NzXG4gKi9cblxuXG4vLyBTdHJpbmcgVXRpbGl0eSBGdW5jdGlvbnNcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbi8vIFN0cmluZyBSZXBsYWNlIEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AZnVuY3Rpb24gc3RyLXJlcGxhY2UoJHN0cmluZywgJHNlYXJjaCwgJHJlcGxhY2U6IFwiXCIpIHtcbiAgJGluZGV4OiBzdHJpbmcuaW5kZXgoJHN0cmluZywgJHNlYXJjaCk7XG5cbiAgQGlmICRpbmRleCB7XG4gICAgQHJldHVybiBzdHJpbmcuc2xpY2UoJHN0cmluZywgMSwgJGluZGV4IC0gMSkgKyAkcmVwbGFjZSArIHN0ci1yZXBsYWNlKHN0cmluZy5zbGljZSgkc3RyaW5nLCAkaW5kZXggKyBzdHJpbmcubGVuZ3RoKCRzZWFyY2gpKSwgJHNlYXJjaCwgJHJlcGxhY2UpO1xuICB9XG5cbiAgQHJldHVybiAkc3RyaW5nO1xufVxuXG4vLyBTdHJpbmcgU3BsaXQgRnVuY3Rpb25cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblxuQGZ1bmN0aW9uIHN0ci1zcGxpdCgkc3RyaW5nLCAkc2VwYXJhdG9yKSB7XG4gIC8vIGVtcHR5IGFycmF5L2xpc3RcbiAgJHNwbGl0LWFycjogKCk7XG4gIC8vIGZpcnN0IGluZGV4IG9mIHNlcGFyYXRvciBpbiBzdHJpbmdcbiAgJGluZGV4OiBzdHJpbmcuaW5kZXgoJHN0cmluZywgJHNlcGFyYXRvcik7XG4gIC8vIGxvb3AgdGhyb3VnaCBzdHJpbmdcbiAgQHdoaWxlICRpbmRleCAhPSBudWxsIHtcbiAgICAvLyBnZXQgdGhlIHN1YnN0cmluZyBmcm9tIHRoZSBmaXJzdCBjaGFyYWN0ZXIgdG8gdGhlIHNlcGFyYXRvclxuICAgICRpdGVtOiBzdHJpbmcuc2xpY2UoJHN0cmluZywgMSwgJGluZGV4IC0gMSk7XG4gICAgLy8gcHVzaCBpdGVtIHRvIGFycmF5XG4gICAgJHNwbGl0LWFycjogbGlzdC5hcHBlbmQoJHNwbGl0LWFyciwgJGl0ZW0pO1xuICAgIC8vIHJlbW92ZSBpdGVtIGFuZCBzZXBhcmF0b3IgZnJvbSBzdHJpbmdcbiAgICAkc3RyaW5nOiBzdHJpbmcuc2xpY2UoJHN0cmluZywgJGluZGV4ICsgMSk7XG4gICAgLy8gZmluZCBuZXcgaW5kZXggb2Ygc2VwYXJhdG9yXG4gICAgJGluZGV4OiBzdHJpbmcuaW5kZXgoJHN0cmluZywgJHNlcGFyYXRvcik7XG4gIH1cbiAgLy8gYWRkIHRoZSByZW1haW5pbmcgc3RyaW5nIHRvIGxpc3QgKHRoZSBsYXN0IGl0ZW0pXG4gICRzcGxpdC1hcnI6IGxpc3QuYXBwZW5kKCRzcGxpdC1hcnIsICRzdHJpbmcpO1xuXG4gIEByZXR1cm4gJHNwbGl0LWFycjtcbn1cblxuXG4vLyBTdHJpbmcgRXh0cmFjdCBGdW5jdGlvblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQGZ1bmN0aW9uIHN0ci1leHRyYWN0KCRzdHJpbmcsICRzdGFydCwgJGVuZCkge1xuICAkc3RhcnQtaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc3RhcnQpO1xuXG4gIEBpZiAkc3RhcnQtaW5kZXgge1xuICAgICRwb3N0OiBzdHJpbmcuc2xpY2UoJHN0cmluZywgJHN0YXJ0LWluZGV4ICsgc3RyaW5nLmxlbmd0aCgkc3RhcnQpKTtcbiAgICAkZW5kLWluZGV4OiBzdHJpbmcuaW5kZXgoJHBvc3QsICRlbmQpO1xuXG4gICAgQGlmICRlbmQtaW5kZXgge1xuICAgICAgQHJldHVybiBzdHJpbmcuc2xpY2UoJHBvc3QsIDEsICRlbmQtaW5kZXggLSAxKTtcbiAgICB9XG4gIH1cblxuICBAcmV0dXJuIG51bGw7XG59XG5cblxuLy8gU3RyaW5nIENvbnRhaW5zIEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AZnVuY3Rpb24gc3RyLWNvbnRhaW5zKCRzdHJpbmcsICRuZWVkbGUpIHtcbiAgQGlmIChtZXRhLnR5cGUtb2YoJHN0cmluZykgPT0gc3RyaW5nKSB7XG4gICAgQHJldHVybiBzdHJpbmcuaW5kZXgoJHN0cmluZywgJG5lZWRsZSkgIT0gbnVsbDtcbiAgfVxuXG4gIEByZXR1cm4gZmFsc2U7XG59XG5cblxuLy8gVVJMIEVuY29kZSBGdW5jdGlvblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQGZ1bmN0aW9uIHVybC1lbmNvZGUoJHZhbCkge1xuICAkc3BhY2VzOiBzdHItcmVwbGFjZSgkdmFsLCBcIiBcIiwgXCIlMjBcIik7XG4gICRlbmNvZGVkOiBzdHItcmVwbGFjZSgkc3BhY2VzLCBcIiNcIiwgXCIlMjNcIik7XG4gIEByZXR1cm4gJGVuY29kZWQ7XG59XG5cblxuLy8gQWRkIFJvb3QgU2VsZWN0b3Jcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4vLyBBZGRzIGEgcm9vdCBzZWxlY3RvciB1c2luZyBob3N0IGJhc2VkIG9uIHRoZSBzZWxlY3RvciBwYXNzZWRcbi8vICRyb290OiBUaGUgc2VsZWN0b3IgdGhhdCBuZWVkcyB0byBiZSB1cGRhdGVkIHRvIGluY2x1ZGUgdGhlICRhZGRIb3N0U2VsZWN0b3IuXG4vLyAtIEV4YW1wbGU6IGlvbi1idXR0b25cbi8vICRhZGRIb3N0U2VsZWN0b3I6IFRoZSBzZWxlY3RvciB0aGF0IGlzIHVzZWQgdG8gYWRkIHRoZSBob3N0IHRvIHRoZSAkcm9vdCBzZWxlY3Rvci5cbi8vIC0gRXhhbXBsZTogW2Rpcj1ydGxdXG4vLyAkdXNlSG9zdENvbnRleHQ6IFdoZXRoZXIgdG8gdXNlIGhvc3QtY29udGV4dCBvciBub3QuIERlZmF1bHRzIHRvIHRydWUuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cbkBmdW5jdGlvbiBhZGQtcm9vdC1zZWxlY3Rvcigkcm9vdCwgJGFkZEhvc3RTZWxlY3RvciwgJHVzZUhvc3RDb250ZXh0OiB0cnVlKSB7XG4gICRzZWxlY3RvcnM6IHN0ci1zcGxpdCgkcm9vdCwgXCIsXCIpO1xuXG4gICRsaXN0OiAoKTtcblxuICBAZWFjaCAkc2VsZWN0b3IgaW4gJHNlbGVjdG9ycyB7XG4gICAgLy8gSWYgdGhlIHNlbGVjdG9yIGNvbnRhaW5zIDpob3N0KCBpdCBtZWFucyBpdCBpcyB0YXJnZXRpbmcgYSBjbGFzcyBvbiB0aGUgaG9zdFxuICAgIC8vIGVsZW1lbnQgc28gd2UgbmVlZCB0byBjaGFuZ2UgaG93IHdlIHRhcmdldCBpdDpcbiAgICAvLyBFeGFtcGxlIHdpdGggYHVzZUhvc3RDb250ZXh0PXRydWVgXG4gICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdCguZml4ZWQpXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKTpob3N0KC5maXhlZClcbiAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pLmZpeGVkXG4gICAgLy8gLS0tXG4gICAgLy8gRXhhbXBsZSB3aXRoIGB1c2VIb3N0Q29udGV4dD1mYWxzZWBcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0KC5maXhlZClcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgLy8gLS0+IDpob3N0KC5maXhlZDpkaXIocnRsKSlcbiAgICBAaWYgc3RyLWNvbnRhaW5zKCRzZWxlY3RvciwgXCI6aG9zdChcIikge1xuICAgICAgQGlmICR1c2VIb3N0Q29udGV4dCB7XG4gICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3QoLmZpeGVkKVwiLCBcIltkaXI9cnRsXVwiKVxuICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pOmhvc3QoLmZpeGVkKVxuICAgICAgICAkc2hhZG93LWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzZWxlY3RvciwgXCI6aG9zdChcIiwgXCI6aG9zdC1jb250ZXh0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pOmhvc3QoXCIpO1xuICAgICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsICRzaGFkb3ctZWxlbWVudCwgY29tbWEpO1xuICAgICAgfVxuXG4gICAgICAkbmV3LWVsZW1lbnQ6ICgpO1xuICAgICAgJGVsZW1lbnRzOiBzdHItc3BsaXQoJHNlbGVjdG9yLCBcIiBcIik7XG5cbiAgICAgIEBlYWNoICRlbGVtZW50IGluICRlbGVtZW50cyB7XG4gICAgICAgIEBpZiBzdHItY29udGFpbnMoJGVsZW1lbnQsIFwiOmhvc3QoXCIpIHtcbiAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6ICRlbGVtZW50O1xuXG4gICAgICAgICAgLy8gUmVwbGFjZSB0aGUgOmhvc3QoIGFuZCApIHNvIGFsbCB3ZSBoYXZlIGxlZnQgaXMgdGhlIGNsYXNzXG4gICAgICAgICAgLy8gaW5zaWRlIG9mIGl0OlxuICAgICAgICAgIC8vIDpob3N0KC5maXhlZCkgLT4gLmZpeGVkXG4gICAgICAgICAgJHNjb3BlZC1lbGVtZW50OiBzdHItcmVwbGFjZSgkc2NvcGVkLWVsZW1lbnQsIFwiKVwiLCBcIlwiKTtcbiAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzY29wZWQtZWxlbWVudCwgXCI6aG9zdChcIiwgXCJcIik7XG5cbiAgICAgICAgICAvLyBBZGQgdGhlIGNsYXNzIGJhY2sgaW5zaWRlIG9mIGhvc3Qgd2l0aCB0aGUgYWRkSG9zdFNlbGVjdG9yOlxuICAgICAgICAgIEBpZiAkdXNlSG9zdENvbnRleHQge1xuICAgICAgICAgICAgLy8gLmZpeGVkIC0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKS5maXhlZFxuICAgICAgICAgICAgJHNjb3BlZC1lbGVtZW50OiBzdHItcmVwbGFjZSgkc2NvcGVkLWVsZW1lbnQsICRzY29wZWQtZWxlbWVudCwgXCI6aG9zdC1jb250ZXh0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pI3skc2NvcGVkLWVsZW1lbnR9XCIpO1xuICAgICAgICAgIH0gQGVsc2Uge1xuICAgICAgICAgICAgLy8gLmZpeGVkIC0+IDpob3N0KC5maXhlZDpkaXIocnRsKSlcbiAgICAgICAgICAgICRzY29wZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJHNjb3BlZC1lbGVtZW50LCAkc2NvcGVkLWVsZW1lbnQsIFwiOmhvc3QoI3skc2NvcGVkLWVsZW1lbnR9I3skYWRkSG9zdFNlbGVjdG9yfSlcIik7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdCguZml4ZWQpXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKS5maXhlZFxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3QoLmZpeGVkKVwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAgICAgICAvLyAtLT4gOmhvc3QoLmZpeGVkOmRpcihydGwpKVxuICAgICAgICAgICRuZXctZWxlbWVudDogbGlzdC5hcHBlbmQoJG5ldy1lbGVtZW50LCAkc2NvcGVkLWVsZW1lbnQsIHNwYWNlKTtcbiAgICAgICAgfSBAZWxzZSB7XG4gICAgICAgICAgLy8gQWRkIGJhY2sgYW55IHNlbGVjdG9ycyB0aGF0IGZvbGxvd2VkIHRoZSBob3N0XG4gICAgICAgICAgLy8gYWZ0ZXIgdHJhbnNmb3JtaW5nIHRoZSBmaXJzdCBzZWxlY3RvcjpcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0KC5maXhlZCkgOjpzbG90dGVkKGlvbi1pY29uKVwiLCBcIltkaXI9cnRsXVwiKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSk6aG9zdCguZml4ZWQpIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pLmZpeGVkIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0KC5maXhlZCkgOjpzbG90dGVkKGlvbi1pY29uKVwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAgICAgICAvLyAtLT4gOmhvc3QoLmZpeGVkOmRpcihydGwpKSA6OnNsb3R0ZWQoaW9uLWljb24pXG4gICAgICAgICAgJG5ldy1lbGVtZW50OiBsaXN0LmFwcGVuZCgkbmV3LWVsZW1lbnQsICRlbGVtZW50LCBzcGFjZSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgJGxpc3Q6IGxpc3QuYXBwZW5kKCRsaXN0LCAkbmV3LWVsZW1lbnQsIGNvbW1hKTtcbiAgICAvLyBJZiB0aGUgc2VsZWN0b3IgY29udGFpbnMgOmhvc3Qgd2l0aG91dCBhIHBhcmFudGhlc2VzXG4gICAgLy8gaXQgbWVhbnMgaXQgaXMgdGFyZ2V0aW5nIGp1c3QgdGhlIGhvc3RcbiAgICAvLyBlbGVtZW50IHNvIHdlIGNhbiBjaGFuZ2UgaXQgdG8gbG9vayBmb3IgaG9zdC1jb250ZXh0XG4gICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdFwiLCBcIltkaXI9cnRsXVwiKVxuICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSlcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0XCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgIC8vIC0tPiA6aG9zdCg6ZGlyKHJ0bCkpXG4gICAgfSBAZWxzZSBpZiBzdHItY29udGFpbnMoJHNlbGVjdG9yLCBcIjpob3N0XCIpIHtcbiAgICAgICRuZXctZWxlbWVudDogKCk7XG4gICAgICAkZWxlbWVudHM6IHN0ci1zcGxpdCgkc2VsZWN0b3IsIFwiIFwiKTtcblxuICAgICAgQGVhY2ggJGVsZW1lbnQgaW4gJGVsZW1lbnRzIHtcbiAgICAgICAgQGlmIHN0ci1jb250YWlucygkZWxlbWVudCwgXCI6aG9zdFwiKSB7XG4gICAgICAgICAgJHVwZGF0ZWQtZWxlbWVudDogJyc7XG5cbiAgICAgICAgICAvLyBSZXBsYWNlIHRoZSA6aG9zdCB3aXRoIHRoZSBhZGRIb3N0U2VsZWN0b3I6XG4gICAgICAgICAgQGlmICR1c2VIb3N0Q29udGV4dCB7XG4gICAgICAgICAgICAvLyA6aG9zdCAtPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSlcbiAgICAgICAgICAgICR1cGRhdGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRlbGVtZW50LCBcIjpob3N0XCIsIFwiOmhvc3QtY29udGV4dCgjeyRhZGRIb3N0U2VsZWN0b3J9KVwiKTtcbiAgICAgICAgICB9IEBlbHNlIHtcbiAgICAgICAgICAgIC8vIDpob3N0IC0+IDpob3N0KDpkaXIocnRsKSlcbiAgICAgICAgICAgICR1cGRhdGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRlbGVtZW50LCBcIjpob3N0XCIsIFwiOmhvc3QoI3skYWRkSG9zdFNlbGVjdG9yfSlcIik7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gQWRkIHRoZSBmaW5hbCBzZWxlY3RvciBhZnRlciBhbGwgdHJhbnNmb3JtYXRpb25zOlxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3RcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pXG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCI6aG9zdFwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAgICAgICAvLyAtLT4gOmhvc3QoOmRpcihydGwpKVxuICAgICAgICAgICRuZXctZWxlbWVudDogbGlzdC5hcHBlbmQoJG5ldy1lbGVtZW50LCAkdXBkYXRlZC1lbGVtZW50LCBzcGFjZSk7XG4gICAgICAgIH0gQGVsc2Uge1xuICAgICAgICAgIC8vIEFkZCBiYWNrIGFueSBzZWxlY3RvcnMgdGhhdCBmb2xsb3dlZCB0aGUgaG9zdFxuICAgICAgICAgIC8vIGFmdGVyIHRyYW5zZm9ybWluZyB0aGUgZmlyc3Qgc2VsZWN0b3I6XG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdCA6OnNsb3R0ZWQoaW9uLWljb24pXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKSA6OnNsb3R0ZWQoaW9uLWljb24pXG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCI6aG9zdCA6OnNsb3R0ZWQoaW9uLWljb24pXCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCg6ZGlyKHJ0bCkpIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAkbmV3LWVsZW1lbnQ6IGxpc3QuYXBwZW5kKCRuZXctZWxlbWVudCwgJGVsZW1lbnQsIHNwYWNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsICRuZXctZWxlbWVudCwgY29tbWEpO1xuICAgIC8vIElmIHRoZSBzZWxlY3RvciBkb2VzIG5vdCBjb250YWluIGhvc3QgYXQgYWxsIGl0IGlzIGVpdGhlciBhIHNoYWRvd1xuICAgIC8vIG9yIG5vcm1hbCBlbGVtZW50IHNvIGxpc3QuYXBwZW5kIGJvdGggdGhlIGFkZEhvc3RTZWxlY3RvciBhbmQgaG9zdC1jb250ZXh0XG4gICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCJpb24tY29tcG9uZW50XCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKSBpb24tY29tcG9uZW50XG4gICAgLy8gLS0+IFtkaXI9cnRsXSBpb24tY29tcG9uZW50XG4gICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCJpb24tY29tcG9uZW50XCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgIC8vIC0tPiBpb24tY29tcG9uZW50OmRpcihydGwpXG4gICAgfSBAZWxzZSB7XG4gICAgICBAaWYgKCR1c2VIb3N0Q29udGV4dCkge1xuICAgICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsIFwiOmhvc3QtY29udGV4dCgjeyRhZGRIb3N0U2VsZWN0b3J9KSAjeyRzZWxlY3Rvcn1cIiwgY29tbWEpO1xuICAgICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsIFwiI3skYWRkSG9zdFNlbGVjdG9yfSAjeyRzZWxlY3Rvcn1cIiwgY29tbWEpO1xuICAgICAgfSBAZWxzZSB7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgXCIjeyRzZWxlY3Rvcn0jeyRhZGRIb3N0U2VsZWN0b3J9XCIsIGNvbW1hKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBAcmV0dXJuICRsaXN0O1xufVxuIiwiQHVzZSBcInNhc3M6Y29sb3JcIjtcbkB1c2UgXCJzYXNzOm1hcFwiO1xuXG4vKipcbiAqIEltcG9ydGVkIGlvbmljIGNvbG9yIGZ1bmN0aW9ucyBmb3IgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogRXh0cmFjdGVkIGZyb21cbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9pb25pYy10ZWFtL2lvbmljLWZyYW1ld29yay9ibG9iL21haW4vY29yZS9zcmMvdGhlbWVzL2lvbmljLmZ1bmN0aW9ucy5jb2xvci5zY3NzXG4gKi9cblxuLy8gR2V0cyB0aGUgYWN0aXZlIGNvbG9yJ3MgY3NzIHZhcmlhYmxlIGZyb20gYSB2YXJpYXRpb24uIEFscGhhIGlzIG9wdGlvbmFsLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIEV4YW1wbGUgdXNhZ2U6XG4vLyBjdXJyZW50LWNvbG9yKGJhc2UpID0+IHZhcigtLWlvbi1jb2xvci1iYXNlKVxuLy8gY3VycmVudC1jb2xvcihjb250cmFzdCwgMC4xKSA9PiByZ2JhKHZhcigtLWlvbi1jb2xvci1jb250cmFzdC1yZ2IpLCAwLjEpXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGN1cnJlbnQtY29sb3IoJHZhcmlhdGlvbiwgJGFscGhhOiBudWxsKSB7XG4gIEBpZiAkYWxwaGEgPT0gbnVsbCB7XG4gICAgQHJldHVybiB2YXIoLS1pb24tY29sb3ItI3skdmFyaWF0aW9ufSk7XG4gIH0gQGVsc2Uge1xuICAgIEByZXR1cm4gcmdiYSh2YXIoLS1pb24tY29sb3ItI3skdmFyaWF0aW9ufS1yZ2IpLCAjeyRhbHBoYX0pO1xuICB9XG59XG5cbi8vIEdldHMgdGhlIHNwZWNpZmljIGNvbG9yJ3MgY3NzIHZhcmlhYmxlIGZyb20gdGhlIG5hbWUgYW5kIHZhcmlhdGlvbi4gQWxwaGEvcmdiIGFyZSBvcHRpb25hbC5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4vLyBFeGFtcGxlIHVzYWdlOlxuLy8gaW9uLWNvbG9yKHByaW1hcnksIGJhc2UpID0+IHZhcigtLWlvbi1jb2xvci1wcmltYXJ5LCAjMzg4MGZmKVxuLy8gaW9uLWNvbG9yKHNlY29uZGFyeSwgY29udHJhc3QpID0+IHZhcigtLWlvbi1jb2xvci1zZWNvbmRhcnktY29udHJhc3QpXG4vLyBpb24tY29sb3IocHJpbWFyeSwgYmFzZSwgMC41KSA9PiByZ2JhKHZhcigtLWlvbi1jb2xvci1wcmltYXJ5LXJnYiwgNTYsIDEyOCwgMjU1KSwgMC41KVxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBpb24tY29sb3IoJG5hbWUsICR2YXJpYXRpb24sICRhbHBoYTogbnVsbCwgJHJnYjogbnVsbCkge1xuICAkdmFsdWVzOiBtYXAuZ2V0KCRjb2xvcnMsICRuYW1lKTtcbiAgJHZhbHVlOiBtYXAuZ2V0KCR2YWx1ZXMsICR2YXJpYXRpb24pO1xuICAkdmFyaWFibGU6IC0taW9uLWNvbG9yLSN7JG5hbWV9LSN7JHZhcmlhdGlvbn07XG5cbiAgQGlmICgkdmFyaWF0aW9uID09IGJhc2UpIHtcbiAgICAkdmFyaWFibGU6IC0taW9uLWNvbG9yLSN7JG5hbWV9O1xuICB9XG5cbiAgQGlmICgkYWxwaGEpIHtcbiAgICAkdmFsdWU6IGNvbG9yLXRvLXJnYi1saXN0KCR2YWx1ZSk7XG4gICAgQHJldHVybiByZ2JhKHZhcigjeyR2YXJpYWJsZX0tcmdiLCAkdmFsdWUpLCAkYWxwaGEpO1xuICB9XG4gIEBpZiAoJHJnYikge1xuICAgICR2YWx1ZTogY29sb3ItdG8tcmdiLWxpc3QoJHZhbHVlKTtcbiAgICAkdmFyaWFibGU6ICN7JHZhcmlhYmxlfS1yZ2I7XG4gIH1cblxuICBAcmV0dXJuIHZhcigjeyR2YXJpYWJsZX0sICR2YWx1ZSk7XG59XG5cbi8vIE1peGVzIGEgY29sb3Igd2l0aCBibGFjayB0byBjcmVhdGUgaXRzIHNoYWRlLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBnZXQtY29sb3Itc2hhZGUoJGNvbG9yKSB7XG4gIEByZXR1cm4gY29sb3IubWl4KCMwMDAsICRjb2xvciwgMTIlKTtcbn1cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIHdoaXRlIHRvIGNyZWF0ZSBpdHMgdGludC5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gZ2V0LWNvbG9yLXRpbnQoJGNvbG9yKSB7XG4gIEByZXR1cm4gY29sb3IubWl4KCNmZmYsICRjb2xvciwgMTAlKTtcbn1cblxuLy8gQ29udmVydHMgYSBjb2xvciB0byBhIGNvbW1hIHNlcGFyYXRlZCByZ2IuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGNvbG9yLXRvLXJnYi1saXN0KCRjb2xvcikge1xuICAkcjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwicmVkXCIpO1xuICAkZzogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiZ3JlZW5cIik7XG4gICRiOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJibHVlXCIpO1xuICBAcmV0dXJuICN7JHJ9LCN7JGd9LCN7JGJ9O1xufVxuIiwiLyoqXG4gKiBJbXBvcnRlZCBpb25pYyBjb2xvciBmdW5jdGlvbnMgZm9yIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEV4dHJhY3RlZCBmcm9tXG4gKiBodHRwczovL2dpdGh1Yi5jb20vaW9uaWMtdGVhbS9pb25pYy1mcmFtZXdvcmsvYmxvYi9tYWluL2NvcmUvc3JjL3RoZW1lcy9pb25pYy5mdW5jdGlvbnMuZm9udC5zY3NzXG4gKi9cblxuQHVzZSBcInNhc3M6bWF0aFwiO1xuXG4kYmFzZWxpbmVTaXplOiAxNnB4ICFkZWZhdWx0O1xuJGJhc2VsaW5lVW5pdDogMXJlbSAhZGVmYXVsdDtcblxuLyoqXG4gKiBDb252ZXJ0IGEgZm9udCBzaXplIHRvIGEgZHluYW1pYyBmb250IHNpemUuXG4gKiBGb250cyB0aGF0IHBhcnRpY2lwYXRlIGluIER5bmFtaWMgVHlwZSBzaG91bGQgdXNlXG4gKiBkeW5hbWljIGZvbnQgc2l6ZXMuXG4gKiBAcGFyYW0gc2l6ZSAtIFRoZSBpbml0aWFsIGZvbnQgc2l6ZSBpbmNsdWRpbmcgdGhlIHVuaXQgKGkuZS4gcHggb3IgcHQpXG4gKiBAcGFyYW0gdW5pdCAob3B0aW9uYWwpIC0gVGhlIHVuaXQgdG8gY29udmVydCB0by4gVXNlIHRoaXMgaWYgeW91IHdhbnQgdG9cbiAqIGNvbnZlcnQgdG8gYSB1bml0IG90aGVyIHRoYW4gJGJhc2VsaW5lVW5pdC5cbiAqL1xuQGZ1bmN0aW9uIGR5bmFtaWMtZm9udCgkc2l6ZSwgJHVuaXQ6ICRiYXNlbGluZVVuaXQpIHtcbiAgQHJldHVybiAobWF0aC5kaXYoJHNpemUsICRiYXNlbGluZVNpemUpKSAqICR1bml0O1xufVxuXG4vKipcbiAqIENvbnZlcnQgYSBmb250IHNpemUgdG8gYSBkeW5hbWljIGZvbnQgc2l6ZSBidXQgaW1wb3NlXG4gKiBhIG1heGltdW0gZm9udCBzaXplLlxuICogQHBhcmFtIHNpemUgLSBUaGUgaW5pdGlhbCBmb250IHNpemUgaW5jbHVkaW5nIHRoZSB1bml0IChpLmUuIHB4IG9yIHB0KVxuICogQHBhcmFtIG1heFNjYWxlIC0gVGhlIG1heGltdW0gc2NhbGUgb2YgdGhlIGZvbnQgKGkuZS4gMi41IGZvciBhIG1heGltdW0gMjUwJSBzY2FsZSkuXG4gKiBAcGFyYW0gdW5pdCAob3B0aW9uYWwpIC0gVGhlIHVuaXQgdG8gY29udmVydCB0aGUgaW5pdGlhbCBmb250IHNpemUgdG8uIFVzZSB0aGlzIGlmIHlvdSB3YW50IHRvXG4gKiBjb252ZXJ0IHRvIGEgdW5pdCBvdGhlciB0aGFuICRiYXNlbGluZVVuaXQuXG4gKi9cbkBmdW5jdGlvbiBkeW5hbWljLWZvbnQtbWF4KCRzaXplLCAkbWF4U2NhbGUsICR1bml0OiAkYmFzZWxpbmVVbml0KSB7XG4gICRiYXNlU2NhbGU6IGR5bmFtaWMtZm9udCgkc2l6ZSwgJHVuaXQpO1xuICAkbWF4U2NhbGU6ICRzaXplICogJG1heFNjYWxlO1xuXG4gIEByZXR1cm4gbWluKCRiYXNlU2NhbGUsICRtYXhTY2FsZSk7XG59XG5cbi8qKlxuICogQ29udmVydCBhIGZvbnQgc2l6ZSB0byBhIGR5bmFtaWMgZm9udCBzaXplIGJ1dCBpbXBvc2VcbiAqIGEgbWluaW11bSBmb250IHNpemUuXG4gKiBAcGFyYW0gc2l6ZSAtIFRoZSBpbml0aWFsIGZvbnQgc2l6ZSBpbmNsdWRpbmcgdGhlIHVuaXQgKGkuZS4gcHggb3IgcHQpXG4gKiBAcGFyYW0gbWluU2NhbGUgLSBUaGUgbWluaW11bSBzY2FsZSBvZiB0aGUgZm9udCAoaS5lLiAwLjggZm9yIGEgbWluaW11bSA4MCUgc2NhbGUpLlxuICogQHBhcmFtIHVuaXQgKG9wdGlvbmFsKSAtIFRoZSB1bml0IHRvIGNvbnZlcnQgdGhlIGluaXRpYWwgZm9udCBzaXplIHRvLiBVc2UgdGhpcyBpZiB5b3Ugd2FudCB0b1xuICogY29udmVydCB0byBhIHVuaXQgb3RoZXIgdGhhbiAkYmFzZWxpbmVVbml0LlxuICovXG5AZnVuY3Rpb24gZHluYW1pYy1mb250LW1pbigkbWluU2NhbGUsICRzaXplLCAkdW5pdDogJGJhc2VsaW5lVW5pdCkge1xuICAkYmFzZVNjYWxlOiBkeW5hbWljLWZvbnQoJHNpemUsICR1bml0KTtcbiAgJG1pblNjYWxlOiAkc2l6ZSAqICRtaW5TY2FsZTtcblxuICBAcmV0dXJuIG1heCgkbWluU2NhbGUsICRiYXNlU2NhbGUpO1xufVxuXG4vKipcbiAqIENvbnZlcnQgYSBmb250IHNpemUgdG8gYSBkeW5hbWljIGZvbnQgc2l6ZSBidXQgaW1wb3NlXG4gKiBtYXhpbXVtIGFuZCBtaW5pbXVtIGZvbnQgc2l6ZXMuXG4gKiBAcGFyYW0gc2l6ZSAtIFRoZSBpbml0aWFsIGZvbnQgc2l6ZSBpbmNsdWRpbmcgdGhlIHVuaXQgKGkuZS4gcHggb3IgcHQpXG4gKiBAcGFyYW0gbWluU2NhbGUgLSBUaGUgbWluaW11bSBzY2FsZSBvZiB0aGUgZm9udCAoaS5lLiAwLjggZm9yIGEgbWluaW11bSA4MCUgc2NhbGUpLlxuICogQHBhcmFtIG1heFNjYWxlIC0gVGhlIG1heGltdW0gc2NhbGUgb2YgdGhlIGZvbnQgKGkuZS4gMi41IGZvciBhIG1heGltdW0gMjUwJSBzY2FsZSkuXG4gKiBAcGFyYW0gdW5pdCAob3B0aW9uYWwpIC0gVGhlIHVuaXQgdG8gY29udmVydCB0aGUgaW5pdGlhbCBmb250IHNpemUgdG8uIFVzZSB0aGlzIGlmIHlvdSB3YW50IHRvXG4gKiBjb252ZXJ0IHRvIGEgdW5pdCBvdGhlciB0aGFuICRiYXNlbGluZVVuaXQuXG4gKi9cbkBmdW5jdGlvbiBkeW5hbWljLWZvbnQtY2xhbXAoJG1pblNjYWxlLCAkYmFzZVNpemUsICRtYXhTY2FsZSwgJHVuaXQ6ICRiYXNlbGluZVVuaXQpIHtcbiAgJGJhc2VTY2FsZTogZHluYW1pYy1mb250KCRiYXNlU2l6ZSwgJHVuaXQpO1xuICAkbWF4U2NhbGU6ICRiYXNlU2l6ZSAqICRtYXhTY2FsZTtcbiAgJG1pblNjYWxlOiAkYmFzZVNpemUgKiAkbWluU2NhbGU7XG5cbiAgQHJldHVybiBjbGFtcCgkbWluU2NhbGUsICRiYXNlU2NhbGUsICRtYXhTY2FsZSk7XG59XG4iLCJAdXNlIFwic2FzczpsaXN0XCI7XG5AdXNlIFwic2FzczptYXBcIjtcbkB1c2UgXCJzYXNzOnN0cmluZ1wiO1xuXG4vKipcbiAqIEltcG9ydGVkIGlvbmljIG1peGlucyBmb3IgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogRXh0cmFjdGVkIGZyb21cbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9pb25pYy10ZWFtL2lvbmljLWZyYW1ld29yay9ibG9iL21haW4vY29yZS9zcmMvdGhlbWVzL2lvbmljLm1peGlucy5zY3NzXG4gKi9cblxuLyoqXG4gKiBBIGhldXJpc3RpYyB0aGF0IGFwcGxpZXMgQ1NTIHRvIHRhYmxldFxuICogdmlld3BvcnRzLlxuICpcbiAqIFVzYWdlOlxuICogQGluY2x1ZGUgdGFibGV0LXZpZXdwb3J0KCkge1xuICogICA6aG9zdCB7XG4gKiAgICAgYmFja2dyb3VuZC1jb2xvcjogZ3JlZW47XG4gKiAgIH1cbiAqIH1cbiAqL1xuIEBtaXhpbiB0YWJsZXQtdmlld3BvcnQoKSB7XG4gIEBtZWRpYSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OHB4KSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuLyoqXG4gKiBBIGhldXJpc3RpYyB0aGF0IGFwcGxpZXMgQ1NTIHRvIG1vYmlsZVxuICogdmlld3BvcnRzIChpLmUuIHBob25lcywgbm90IHRhYmxldHMpLlxuICpcbiAqIFVzYWdlOlxuICogQGluY2x1ZGUgbW9iaWxlLXZpZXdwb3J0KCkge1xuICogICA6aG9zdCB7XG4gKiAgICAgYmFja2dyb3VuZC1jb2xvcjogYmx1ZTtcbiAqICAgfVxuICogfVxuICovXG5AbWl4aW4gbW9iaWxlLXZpZXdwb3J0KCkge1xuICBAbWVkaWEgc2NyZWVuIGFuZCAobWF4LXdpZHRoOiA3NjdweCkge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbkBtaXhpbiBpbnB1dC1jb3ZlcigpIHtcbiAgQGluY2x1ZGUgcG9zaXRpb24oMCwgbnVsbCwgbnVsbCwgMCk7XG4gIEBpbmNsdWRlIG1hcmdpbigwKTtcblxuICBwb3NpdGlvbjogYWJzb2x1dGU7XG5cbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcblxuICBib3JkZXI6IDA7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBjdXJzb3I6IHBvaW50ZXI7XG5cbiAgYXBwZWFyYW5jZTogbm9uZTtcbiAgb3V0bGluZTogbm9uZTtcblxuICAmOjotbW96LWZvY3VzLWlubmVyIHtcbiAgICBib3JkZXI6IDA7XG4gIH1cbn1cblxuQG1peGluIHZpc3VhbGx5LWhpZGRlbigpIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuXG4gIHRvcDogMDtcbiAgbGVmdDogMDtcbiAgcmlnaHQ6IDA7XG4gIGJvdHRvbTogMDtcblxuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xuXG4gIG1hcmdpbjogMDtcbiAgcGFkZGluZzogMDtcblxuICBib3JkZXI6IDA7XG4gIG91dGxpbmU6IDA7XG4gIGNsaXA6IHJlY3QoMCAwIDAgMCk7XG5cbiAgb3BhY2l0eTogMDtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcblxuICAtd2Via2l0LWFwcGVhcmFuY2U6IG5vbmU7XG4gIC1tb3otYXBwZWFyYW5jZTogbm9uZTtcbn1cblxuQG1peGluIHRleHQtaW5oZXJpdCgpIHtcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XG4gIGZvbnQtc2l6ZTogaW5oZXJpdDtcbiAgZm9udC1zdHlsZTogaW5oZXJpdDtcbiAgZm9udC13ZWlnaHQ6IGluaGVyaXQ7XG4gIGxldHRlci1zcGFjaW5nOiBpbmhlcml0O1xuICB0ZXh0LWRlY29yYXRpb246IGluaGVyaXQ7XG4gIHRleHQtaW5kZW50OiBpbmhlcml0O1xuICB0ZXh0LW92ZXJmbG93OiBpbmhlcml0O1xuICB0ZXh0LXRyYW5zZm9ybTogaW5oZXJpdDtcbiAgdGV4dC1hbGlnbjogaW5oZXJpdDtcbiAgd2hpdGUtc3BhY2U6IGluaGVyaXQ7XG4gIGNvbG9yOiBpbmhlcml0O1xufVxuXG5AbWl4aW4gYnV0dG9uLXN0YXRlKCkge1xuICBAaW5jbHVkZSBwb3NpdGlvbigwLCAwLCAwLCAwKTtcblxuICBwb3NpdGlvbjogYWJzb2x1dGU7XG5cbiAgY29udGVudDogXCJcIjtcblxuICBvcGFjaXR5OiAwO1xufVxuXG4vLyBGb250IHNtb290aGluZ1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQG1peGluIGZvbnQtc21vb3RoaW5nKCkge1xuICAtbW96LW9zeC1mb250LXNtb290aGluZzogZ3JheXNjYWxlO1xuICAtd2Via2l0LWZvbnQtc21vb3RoaW5nOiBhbnRpYWxpYXNlZDtcbn1cblxuLy8gR2V0IHRoZSBrZXkgZnJvbSBhIG1hcCBiYXNlZCBvbiB0aGUgaW5kZXhcbkBmdW5jdGlvbiBpbmRleC10by1rZXkoJG1hcCwgJGluZGV4KSB7XG4gICRrZXlzOiBtYXAua2V5cygkbWFwKTtcblxuICBAcmV0dXJuIGxpc3QubnRoKCRrZXlzLCAkaW5kZXgpO1xufVxuXG5cbi8vIEJyZWFrcG9pbnQgTWl4aW5zXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuLy8gQnJlYWtwb2ludCB2aWV3cG9ydCBzaXplcyBhbmQgbWVkaWEgcXVlcmllcy5cbi8vXG4vLyBCcmVha3BvaW50cyBhcmUgZGVmaW5lZCBhcyBhIG1hcCBvZiAobmFtZTogbWluaW11bSB3aWR0aCksIG9yZGVyIGZyb20gc21hbGwgdG8gbGFyZ2U6XG4vL1xuLy8gICAgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KVxuLy9cbi8vIFRoZSBtYXAgZGVmaW5lZCBpbiB0aGUgYCRzY3JlZW4tYnJlYWtwb2ludHNgIGdsb2JhbCB2YXJpYWJsZSBpcyB1c2VkIGFzIHRoZSBgJGJyZWFrcG9pbnRzYCBhcmd1bWVudCBieSBkZWZhdWx0LlxuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuLy8gTWluaW11bSBicmVha3BvaW50IHdpZHRoLiBOdWxsIGZvciB0aGUgc21hbGxlc3QgKGZpcnN0KSBicmVha3BvaW50LlxuLy9cbi8vICAgID4+IGJyZWFrcG9pbnQtbWluKHNtLCAoeHM6IDAsIHNtOiA1NzZweCwgbWQ6IDc2OHB4LCBsZzogOTkycHgsIHhsOiAxMjAwcHgpKVxuLy8gICAgNTc2cHhcbkBmdW5jdGlvbiBicmVha3BvaW50LW1pbigkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gICRtaW46IG1hcC5nZXQoJGJyZWFrcG9pbnRzLCAkbmFtZSk7XG5cbiAgQHJldHVybiBpZigkbmFtZSAhPSBpbmRleC10by1rZXkoJGJyZWFrcG9pbnRzLCAxKSwgJG1pbiwgbnVsbCk7XG59XG5cbi8vIFJldHVybnMgYSBibGFuayBzdHJpbmcgaWYgc21hbGxlc3QgYnJlYWtwb2ludCwgb3RoZXJ3aXNlIHJldHVybnMgdGhlIG5hbWUgd2l0aCBhIGRhc2ggaW5mcm9udC5cbi8vIFVzZWZ1bCBmb3IgbWFraW5nIHJlc3BvbnNpdmUgdXRpbGl0aWVzLlxuLy9cbi8vICAgID4+IGJyZWFrcG9pbnQtaW5maXgoeHMsICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICBcIlwiICAoUmV0dXJucyBhIGJsYW5rIHN0cmluZylcbi8vICAgID4+IGJyZWFrcG9pbnQtaW5maXgoc20sICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICBcIi1zbVwiXG5AZnVuY3Rpb24gYnJlYWtwb2ludC1pbmZpeCgkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gIEByZXR1cm4gaWYoYnJlYWtwb2ludC1taW4oJG5hbWUsICRicmVha3BvaW50cykgPT0gbnVsbCwgXCJcIiwgXCItI3skbmFtZX1cIik7XG59XG5cbi8vIE1lZGlhIG9mIGF0IGxlYXN0IHRoZSBtaW5pbXVtIGJyZWFrcG9pbnQgd2lkdGguIE5vIHF1ZXJ5IGZvciB0aGUgc21hbGxlc3QgYnJlYWtwb2ludC5cbi8vIE1ha2VzIHRoZSBAY29udGVudCBhcHBseSB0byB0aGUgZ2l2ZW4gYnJlYWtwb2ludCBhbmQgd2lkZXIuXG5AbWl4aW4gbWVkaWEtYnJlYWtwb2ludC11cCgkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gICRtaW46IGJyZWFrcG9pbnQtbWluKCRuYW1lLCAkYnJlYWtwb2ludHMpO1xuICBAaWYgJG1pbiB7XG4gICAgQG1lZGlhIChtaW4td2lkdGg6ICRtaW4pIHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuLy8gTmFtZSBvZiB0aGUgbmV4dCBicmVha3BvaW50LCBvciBudWxsIGZvciB0aGUgbGFzdCBicmVha3BvaW50LlxuLy9cbi8vICAgID4+IGJyZWFrcG9pbnQtbmV4dChzbSlcbi8vICAgIG1kXG4vLyAgICA+PiBicmVha3BvaW50LW5leHQoc20sICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICBtZFxuLy8gICAgPj4gYnJlYWtwb2ludC1uZXh0KHNtLCAkYnJlYWtwb2ludC1uYW1lczogKHhzIHNtIG1kIGxnIHhsKSlcbi8vICAgIG1kXG5AZnVuY3Rpb24gYnJlYWtwb2ludC1uZXh0KCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMsICRicmVha3BvaW50LW5hbWVzOiBtYXAua2V5cygkYnJlYWtwb2ludHMpKSB7XG4gICRuOiBpbmRleCgkYnJlYWtwb2ludC1uYW1lcywgJG5hbWUpO1xuICBAcmV0dXJuIGlmKCRuIDwgbGlzdC5sZW5ndGgoJGJyZWFrcG9pbnQtbmFtZXMpLCBsaXN0Lm50aCgkYnJlYWtwb2ludC1uYW1lcywgJG4gKyAxKSwgbnVsbCk7XG59XG5cbi8vIE1heGltdW0gYnJlYWtwb2ludCB3aWR0aC4gTnVsbCBmb3IgdGhlIHNtYWxsZXN0IChmaXJzdCkgYnJlYWtwb2ludC5cbi8vIFRoZSBtYXhpbXVtIHZhbHVlIGlzIHJlZHVjZWQgYnkgMC4wMnB4IHRvIHdvcmsgYXJvdW5kIHRoZSBsaW1pdGF0aW9ucyBvZlxuLy8gYG1pbi1gIGFuZCBgbWF4LWAgcHJlZml4ZXMgYW5kIHZpZXdwb3J0cyB3aXRoIGZyYWN0aW9uYWwgd2lkdGhzLlxuLy9cbi8vIFNlZSBodHRwczovL3d3dy53My5vcmcvVFIvbWVkaWFxdWVyaWVzLTQvI21xLW1pbi1tYXhcbi8vIFVzZXMgMC4wMnB4IHJhdGhlciB0aGFuIDAuMDFweCB0byB3b3JrIGFyb3VuZCBhIGN1cnJlbnQgcm91bmRpbmcgYnVnIGluIFNhZmFyaS5cdC8vIFVzZXMgMC4wMnB4IHJhdGhlciB0aGFuIDAuMDFweCB0byB3b3JrIGFyb3VuZCBhIGN1cnJlbnQgcm91bmRpbmcgYnVnIGluIFNhZmFyaS5cbi8vIFNlZSBodHRwczovL2J1Z3Mud2Via2l0Lm9yZy9zaG93X2J1Zy5jZ2k/aWQ9MTc4MjYxXHQvLyBTZWUgaHR0cHM6Ly9idWdzLndlYmtpdC5vcmcvc2hvd19idWcuY2dpP2lkPTE3ODI2MVxuLy9cbi8vICAgID4+IGJyZWFrcG9pbnQtbWF4KG1kLCAoeHM6IDAsIHNtOiA1NzZweCwgbWQ6IDc2OHB4LCBsZzogOTkycHgsIHhsOiAxMjAwcHgpKVxuLy8gICAgNzY3Ljk4cHhcbkBmdW5jdGlvbiBicmVha3BvaW50LW1heCgkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gICRtYXg6IG1hcC5nZXQoJGJyZWFrcG9pbnRzLCAkbmFtZSk7XG4gIEByZXR1cm4gaWYoJG1heCBhbmQgJG1heCA+IDAsICRtYXggLSAuMDIsIG51bGwpO1xufVxuXG4vLyBNZWRpYSBvZiBhdCBtb3N0IHRoZSBtYXhpbXVtIGJyZWFrcG9pbnQgd2lkdGguIE5vIHF1ZXJ5IGZvciB0aGUgbGFyZ2VzdCBicmVha3BvaW50LlxuLy8gTWFrZXMgdGhlIEBjb250ZW50IGFwcGx5IHRvIHRoZSBnaXZlbiBicmVha3BvaW50IGFuZCBuYXJyb3dlci5cbkBtaXhpbiBtZWRpYS1icmVha3BvaW50LWRvd24oJG5hbWUsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cykge1xuICAkbWF4OiBicmVha3BvaW50LW1heCgkbmFtZSwgJGJyZWFrcG9pbnRzKTtcbiAgQGlmICRtYXgge1xuICAgIEBtZWRpYSAobWF4LXdpZHRoOiAkbWF4KSB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cblxuLy8gVGV4dCBEaXJlY3Rpb24gLSBsdHIgLyBydGxcbi8vXG4vLyBDU1MgZGVmYXVsdHMgdG8gdXNlIHRoZSBsdHIgY3NzLCBhbmQgYWRkcyBbZGlyPXJ0bF0gc2VsZWN0b3JzXG4vLyB0byBvdmVycmlkZSBsdHIgZGVmYXVsdHMuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBtaXhpbiBtdWx0aS1kaXIoKSB7XG4gIEBjb250ZW50O1xuXG4gIC8vICRyb290OiAjeyZ9O1xuICAvLyBAYXQtcm9vdCBbZGlyXSB7XG4gIC8vICAgI3skcm9vdH0ge1xuICAvLyAgICAgQGNvbnRlbnQ7XG4gIC8vICAgfVxuICAvLyB9XG59XG5cbkBtaXhpbiBydGwoKSB7XG4gICRyb290OiAjeyZ9O1xuXG4gICRyb290U3BsaXQ6IHN0ci1zcGxpdCgkcm9vdCwgXCIsXCIpO1xuICAkc2VsZWN0b3JzOiAje2FkZC1yb290LXNlbGVjdG9yKCRyb290LCBcIltkaXI9cnRsXVwiKX07XG4gICRzZWxlY3RvcnNTcGxpdDogc3RyLXNwbGl0KCRzZWxlY3RvcnMsIFwiLFwiKTtcblxuICAkaG9zdENvbnRleHRTZWxlY3RvcnM6ICgpO1xuICAkcmVzdFNlbGVjdG9yczogKCk7XG4gICRkaXJTZWxlY3RvcnM6ICgpO1xuXG4gIC8vIFNlbGVjdG9ycyBtdXN0IGJlIHNwbGl0IGludG8gaW5kaXZpZHVhbCBzZWxlY3RvcnMgaW4gY2FzZSB0aGUgYnJvd3NlclxuICAvLyBkb2Vzbid0IHN1cHBvcnQgYSBzcGVjaWZpYyBzZWxlY3Rvci5cbiAgLy8gRm9yIGV4YW1wbGUsIEZpcmVmb3ggYW5kIFNhZmFyaSBkb2Vzbid0IHN1cHBvcnQgYDpob3N0LWNvbnRleHQoKWAuXG4gIC8vIElmIGFuIGludmFsaWQgc2VsZWN0b3IgaXMgdXNlZCwgdGhlbiB0aGUgZW50aXJlIGdyb3VwIG9mIHNlbGVjdG9yc1xuICAvLyB3aWxsIGJlIGlnbm9yZWQuXG4gIC8vIEBsaW5rIGh0dHBzOi8vd3d3LnczLm9yZy9UUi9zZWxlY3RvcnMtMy8jZ3JvdXBpbmdcbiAgQGVhY2ggJHNlbGVjdG9yIGluICRzZWxlY3RvcnNTcGxpdCB7XG4gICAgLy8gR3JvdXAgdGhlIHNlbGVjdG9ycyBiYWNrIGludG8gYSBzaW5nbGUgc2VsZWN0b3IgdG8gb3B0aW1pemUgdGhlIG91dHB1dC5cbiAgICBAaWYgc3RyaW5nLmluZGV4KCRzZWxlY3RvciwgXCI6aG9zdC1jb250ZXh0XCIpIHtcbiAgICAgICRob3N0Q29udGV4dFNlbGVjdG9yczogbGlzdC5hcHBlbmQoJGhvc3RDb250ZXh0U2VsZWN0b3JzLCAkc2VsZWN0b3IsIGNvbW1hKTtcbiAgICB9IEBlbHNlIHtcbiAgICAgIC8vIEdyb3VwIHRoZSBzZWxlY3RvcnMgYmFjayBpbnRvIGEgc2luZ2xlIHNlbGVjdG9yIHRvIG9wdGltaXplIHRoZSBvdXRwdXQuXG4gICAgICAkcmVzdFNlbGVjdG9yczogbGlzdC5hcHBlbmQoJHJlc3RTZWxlY3RvcnMsICRzZWxlY3RvciwgY29tbWEpO1xuICAgIH1cbiAgfVxuXG4gIC8vIFN1cHBvcnRlZCBieSBDaHJvbWUuXG4gIEBpZiBsaXN0Lmxlbmd0aCgkaG9zdENvbnRleHRTZWxlY3RvcnMpID4gMCB7XG4gICAgQGF0LXJvb3QgI3skaG9zdENvbnRleHRTZWxlY3RvcnN9IHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfVxuXG4gIC8vIFN1cHBvcnRlZCBieSBhbGwgYnJvd3NlcnMuXG4gIEBpZiBsaXN0Lmxlbmd0aCgkcmVzdFNlbGVjdG9ycykgPiAwIHtcbiAgICBAYXQtcm9vdCAjeyRyZXN0U2VsZWN0b3JzfSB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH1cblxuICAvLyBJZiBicm93c2VyIGNhbiBzdXBwb3J0IGA6ZGlyKClgLCB0aGVuIGFkZCB0aGUgYDpkaXIoKWAgc2VsZWN0b3JzLlxuICBAc3VwcG9ydHMgc2VsZWN0b3IoOmRpcihydGwpKSB7XG4gICAgLy8gQWRkaW5nIDpkaXIoKSBpbiBjYXNlIHRoZSBicm93c2VyIGRvZXNuJ3Qgc3VwcG9ydCBgOmhvc3QtY29udGV4dCgpYCBhbmQgZG9lcyBzdXBwb3J0IGA6ZGlyKClgLlxuICAgIC8vIGA6aG9zdC1jb250ZXh0KClgIGlzIGFkZGVkOlxuICAgIC8vIC0gdGhyb3VnaCB0aGUgYGFkZC1yb290LXNlbGVjdG9yKClgIGZ1bmN0aW9uLlxuICAgIC8vIC0gZmlyc3Qgc28gdGhhdCBpdCB0YWtlcyBwcmVjZWRlbmNlIG92ZXIgYDpkaXIoKWAuXG4gICAgLy8gRm9yIGV4YW1wbGUsXG4gICAgLy8gLSBGaXJlZm94IGRvZXNuJ3Qgc3VwcG9ydCBgOmhvc3QtY29udGV4dCgpYCwgYnV0IGRvZXMgc3VwcG9ydCBgOmRpcigpYC5cbiAgICAvLyAtIFNhZmFyaSBkb2Vzbid0IHN1cHBvcnQgYDpob3N0LWNvbnRleHQoKWAsIGJ1dCBTYWZhcmkgMTYuNCsgc3VwcG9ydHMgYDpkaXIoKWBcbiAgICAvLyBAbGluayBodHRwczovL3dlYmtpdC5vcmcvYmxvZy8xMzk2Ni93ZWJraXQtZmVhdHVyZXMtaW4tc2FmYXJpLTE2LTQvXG4gICAgLy8gLS0gSG93ZXZlciwgdGhlcmUgaXMgYSBXZWJraXQgYnVnIG9uIHYxNiB0aGF0IHByZXZlbnRzIGA6ZGlyKClgIGZyb20gd29ya2luZyB3aGVuXG4gICAgLy8gLS0gdGhlIGFwcCBkaXJlY3Rpb24gaXMgY2hhbmdlZCBkeW5hbWljYWxseS4gdjE3KyB3b3JrcyBmaW5lLlxuICAgIC8vIC0tIEBsaW5rIGh0dHBzOi8vYnVncy53ZWJraXQub3JnL3Nob3dfYnVnLmNnaT9pZD0yNTcxMzNcblxuICAgIC8vIFN1cHBvcnRlZCBieSBGaXJlZm94LlxuICAgIEBhdC1yb290ICN7YWRkLXJvb3Qtc2VsZWN0b3IoJHJvb3QsIFwiOmRpcihydGwpXCIsIGZhbHNlKX0ge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiBsdHIoKSB7XG4gIEBjb250ZW50O1xufVxuXG5cbi8vIFNWRyBCYWNrZ3JvdW5kIEltYWdlIE1peGluXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN2Z1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHN2Zy1iYWNrZ3JvdW5kLWltYWdlKCRzdmcsICRmbGlwLXJ0bDogZmFsc2UpIHtcbiAgJHVybDogdXJsLWVuY29kZSgkc3ZnKTtcbiAgJHZpZXdCb3g6IHN0ci1zcGxpdChzdHItZXh0cmFjdCgkc3ZnLCBcInZpZXdCb3g9J1wiLCBcIidcIiksIFwiIFwiKTtcblxuICBAaWYgJGZsaXAtcnRsICE9IHRydWUgb3IgJHZpZXdCb3ggPT0gbnVsbCB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgYmFja2dyb3VuZC1pbWFnZTogdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sO2NoYXJzZXQ9dXRmLTgsI3skdXJsfVwiKTtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgICR0cmFuc2Zvcm06IFwidHJhbnNmb3JtPSd0cmFuc2xhdGUoI3tsaXN0Lm50aCgkdmlld0JveCwgMyl9LCAwKSBzY2FsZSgtMSwgMSknXCI7XG4gICAgJGZsaXBwZWQtdXJsOiAkc3ZnO1xuICAgICRmbGlwcGVkLXVybDogc3RyLXJlcGxhY2UoJGZsaXBwZWQtdXJsLCBcIjxwYXRoXCIsIFwiPHBhdGggI3skdHJhbnNmb3JtfVwiKTtcbiAgICAkZmxpcHBlZC11cmw6IHN0ci1yZXBsYWNlKCRmbGlwcGVkLXVybCwgXCI8bGluZVwiLCBcIjxsaW5lICN7JHRyYW5zZm9ybX1cIik7XG4gICAgJGZsaXBwZWQtdXJsOiBzdHItcmVwbGFjZSgkZmxpcHBlZC11cmwsIFwiPHBvbHlnb25cIiwgXCI8cG9seWdvbiAjeyR0cmFuc2Zvcm19XCIpO1xuICAgICRmbGlwcGVkLXVybDogdXJsLWVuY29kZSgkZmxpcHBlZC11cmwpO1xuXG4gICAgQGluY2x1ZGUgbHRyICgpIHtcbiAgICAgIGJhY2tncm91bmQtaW1hZ2U6IHVybChcImRhdGE6aW1hZ2Uvc3ZnK3htbDtjaGFyc2V0PXV0Zi04LCN7JHVybH1cIik7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGJhY2tncm91bmQtaW1hZ2U6IHVybChcImRhdGE6aW1hZ2Uvc3ZnK3htbDtjaGFyc2V0PXV0Zi04LCN7JGZsaXBwZWQtdXJsfVwiKTtcbiAgICB9XG4gIH1cbn1cblxuLy8gQWRkIHByb3BlcnR5IGhvcml6b250YWxcbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gcHJvcGVydHktaG9yaXpvbnRhbCgkcHJvcCwgJHN0YXJ0LCAkZW5kOiAkc3RhcnQpIHtcbiAgQGlmICRzdGFydCA9PSAwIGFuZCAkZW5kID09IDAge1xuICAgICN7JHByb3B9LWxlZnQ6ICRzdGFydDtcbiAgICAjeyRwcm9wfS1yaWdodDogJGVuZDtcblxuICB9IEBlbHNlIHtcbiAgICAtd2Via2l0LSN7JHByb3B9LXN0YXJ0OiAkc3RhcnQ7XG4gICAgI3skcHJvcH0taW5saW5lLXN0YXJ0OiAkc3RhcnQ7XG4gICAgLXdlYmtpdC0jeyRwcm9wfS1lbmQ6ICRlbmQ7XG4gICAgI3skcHJvcH0taW5saW5lLWVuZDogJGVuZDtcbiAgfVxufVxuXG4vLyBBZGQgcHJvcGVydHkgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHByb3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIEBwYXJhbSB7Ym9vbGVhbn0gJGNvbnRlbnQgaW5jbHVkZSBjb250ZW50IG9yIHVzZSBkZWZhdWx0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gcHJvcGVydHkoJHByb3AsICR0b3AsICRlbmQ6ICR0b3AsICRib3R0b206ICR0b3AsICRzdGFydDogJGVuZCkge1xuICAjeyRwcm9wfS10b3A6ICR0b3A7XG4gICN7JHByb3B9LWJvdHRvbTogJGJvdHRvbTtcbiAgQGluY2x1ZGUgcHJvcGVydHktaG9yaXpvbnRhbCgkcHJvcCwgJHN0YXJ0LCAkZW5kKTtcbn1cblxuLy8gQWRkIHBhZGRpbmcgaG9yaXpvbnRhbFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwYWRkaW5nLWhvcml6b250YWwoJHN0YXJ0LCAkZW5kOiAkc3RhcnQpIHtcbiAgQGluY2x1ZGUgcHJvcGVydHktaG9yaXpvbnRhbChwYWRkaW5nLCAkc3RhcnQsICRlbmQpO1xufVxuXG4vLyBBZGQgcGFkZGluZyBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwYWRkaW5nKCR0b3AsICRlbmQ6ICR0b3AsICRib3R0b206ICR0b3AsICRzdGFydDogJGVuZCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eShwYWRkaW5nLCAkdG9wLCAkZW5kLCAkYm90dG9tLCAkc3RhcnQpO1xufVxuXG4vLyBBZGQgbWFyZ2luIGhvcml6b250YWxcbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gbWFyZ2luLWhvcml6b250YWwoJHN0YXJ0LCAkZW5kOiAkc3RhcnQpIHtcbiAgQGluY2x1ZGUgcHJvcGVydHktaG9yaXpvbnRhbChtYXJnaW4sICRzdGFydCwgJGVuZCk7XG59XG5cbi8vIEFkZCBtYXJnaW4gZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gbWFyZ2luKCR0b3AsICRlbmQ6ICR0b3AsICRib3R0b206ICR0b3AsICRzdGFydDogJGVuZCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eShtYXJnaW4sICR0b3AsICRlbmQsICRib3R0b20sICRzdGFydCk7XG59XG5cbi8vIEFkZCBwb3NpdGlvbiBob3Jpem9udGFsXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0IC0gYW1vdW50IHRvIHBvc2l0aW9uIHN0YXJ0XG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZCAtIGFtb3VudCB0byBsZWZ0OiAwOyBlbmRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwb3NpdGlvbi1ob3Jpem9udGFsKCRzdGFydDogbnVsbCwgJGVuZDogbnVsbCkge1xuICBAaWYgJHN0YXJ0ID09ICRlbmQge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIGxlZnQ6ICRzdGFydDtcbiAgICAgIHJpZ2h0OiAkZW5kO1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGF0LXJvb3Qge1xuICAgICAgQHN1cHBvcnRzIChpbnNldC1pbmxpbmUtc3RhcnQ6IDApIHtcbiAgICAgICAgJiB7XG4gICAgICAgICAgaW5zZXQtaW5saW5lLXN0YXJ0OiAkc3RhcnQ7XG4gICAgICAgICAgaW5zZXQtaW5saW5lLWVuZDogJGVuZDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRPRE8gRlctMzc2NlxuICAgIEBhdC1yb290IHtcbiAgICAgIEBzdXBwb3J0cyBub3QgKGluc2V0LWlubGluZS1zdGFydDogMCkge1xuICAgICAgICAmIHtcbiAgICAgICAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICAgICAgICBsZWZ0OiAkc3RhcnQ7XG4gICAgICAgICAgICByaWdodDogJGVuZDtcbiAgICAgICAgICB9XG4gICAgICAgICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgICAgICAgbGVmdDogdW5zZXQ7XG4gICAgICAgICAgICByaWdodDogdW5zZXQ7XG5cbiAgICAgICAgICAgIGxlZnQ6ICRlbmQ7XG4gICAgICAgICAgICByaWdodDogJHN0YXJ0O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG4vLyBBZGQgcG9zaXRpb24gZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gcG9zaXRpb24oJHRvcDogbnVsbCwgJGVuZDogbnVsbCwgJGJvdHRvbTogbnVsbCwgJHN0YXJ0OiBudWxsKSB7XG4gIHRvcDogJHRvcDtcbiAgYm90dG9tOiAkYm90dG9tO1xuICBAaW5jbHVkZSBwb3NpdGlvbi1ob3Jpem9udGFsKCRzdGFydCwgJGVuZCk7XG59XG5cbi8vIEFkZCBib3JkZXIgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gYm9yZGVyKCR0b3AsICRlbmQ6ICR0b3AsICRib3R0b206ICR0b3AsICRzdGFydDogJGVuZCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eShib3JkZXIsICR0b3AsICRlbmQsICRib3R0b20sICRzdGFydCk7XG59XG5cbi8vIEFkZCBib3JkZXIgcmFkaXVzIGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Atc3RhcnRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wLWVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b20tZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbS1zdGFydFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIGJvcmRlci1yYWRpdXMoJHRvcC1zdGFydCwgJHRvcC1lbmQ6ICR0b3Atc3RhcnQsICRib3R0b20tZW5kOiAkdG9wLXN0YXJ0LCAkYm90dG9tLXN0YXJ0OiAkdG9wLWVuZCkge1xuICBAaWYgJHRvcC1zdGFydCA9PSAkdG9wLWVuZCBhbmQgJHRvcC1zdGFydCA9PSAkYm90dG9tLWVuZCBhbmQgJHRvcC1zdGFydCA9PSAkYm90dG9tLXN0YXJ0IHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBib3JkZXItcmFkaXVzOiAkdG9wLXN0YXJ0O1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogJHRvcC1zdGFydDtcbiAgICAgIGJvcmRlci10b3AtcmlnaHQtcmFkaXVzOiAkdG9wLWVuZDtcbiAgICAgIGJvcmRlci1ib3R0b20tcmlnaHQtcmFkaXVzOiAkYm90dG9tLWVuZDtcbiAgICAgIGJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXM6ICRib3R0b20tc3RhcnQ7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogJHRvcC1lbmQ7XG4gICAgICBib3JkZXItdG9wLXJpZ2h0LXJhZGl1czogJHRvcC1zdGFydDtcbiAgICAgIGJvcmRlci1ib3R0b20tcmlnaHQtcmFkaXVzOiAkYm90dG9tLXN0YXJ0O1xuICAgICAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogJGJvdHRvbS1lbmQ7XG4gICAgfVxuICB9XG59XG5cbi8vIEFkZCBkaXJlY3Rpb24gZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJGRpciAtIERpcmVjdGlvbiBvbiBMVFJcbkBtaXhpbiBkaXJlY3Rpb24oJGRpcikge1xuICAkb3RoZXItZGlyOiBudWxsO1xuXG4gIEBpZiAkZGlyID09IGx0ciB7XG4gICAgJG90aGVyLWRpcjogcnRsO1xuICB9IEBlbHNlIHtcbiAgICAkb3RoZXItZGlyOiBsdHI7XG4gIH1cblxuICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgZGlyZWN0aW9uOiAkZGlyO1xuICB9XG4gIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICBkaXJlY3Rpb246ICRvdGhlci1kaXI7XG4gIH1cbn1cblxuLy8gQWRkIGZsb2F0IGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICRzaWRlXG4vLyBAcGFyYW0ge3N0cmluZ30gJGRlY29yYXRvciAtICFpbXBvcnRhbnRcbkBtaXhpbiBmbG9hdCgkc2lkZSwgJGRlY29yYXRvcjogbnVsbCkge1xuICBAaWYgJHNpZGUgPT0gc3RhcnQge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIGZsb2F0OiBsZWZ0ICRkZWNvcmF0b3I7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGZsb2F0OiByaWdodCAkZGVjb3JhdG9yO1xuICAgIH1cbiAgfSBAZWxzZSBpZiAkc2lkZSA9PSBlbmQge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIGZsb2F0OiByaWdodCAkZGVjb3JhdG9yO1xuICAgIH1cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICBmbG9hdDogbGVmdCAkZGVjb3JhdG9yO1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgZmxvYXQ6ICRzaWRlICRkZWNvcmF0b3I7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiBiYWNrZ3JvdW5kLXBvc2l0aW9uKCRob3Jpem9udGFsLCAkaG9yaXpvbnRhbC1hbW91bnQ6IG51bGwsICR2ZXJ0aWNhbDogbnVsbCwgJHZlcnRpY2FsLWFtb3VudDogbnVsbCkge1xuICBAaWYgJGhvcml6b250YWwgPT0gc3RhcnQgb3IgJGhvcml6b250YWwgPT0gZW5kIHtcbiAgICAkaG9yaXpvbnRhbC1sdHI6IG51bGw7XG4gICAgJGhvcml6b250YWwtcnRsOiBudWxsO1xuICAgIEBpZiAkaG9yaXpvbnRhbCA9PSBzdGFydCB7XG4gICAgICAkaG9yaXpvbnRhbC1sdHI6IGxlZnQ7XG4gICAgICAkaG9yaXpvbnRhbC1ydGw6IHJpZ2h0O1xuICAgIH0gQGVsc2Uge1xuICAgICAgJGhvcml6b250YWwtbHRyOiByaWdodDtcbiAgICAgICRob3Jpem9udGFsLXJ0bDogbGVmdDtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAkaG9yaXpvbnRhbC1sdHIgJGhvcml6b250YWwtYW1vdW50ICR2ZXJ0aWNhbCAkdmVydGljYWwtYW1vdW50O1xuICAgIH1cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAkaG9yaXpvbnRhbC1ydGwgJGhvcml6b250YWwtYW1vdW50ICR2ZXJ0aWNhbCAkdmVydGljYWwtYW1vdW50O1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgYmFja2dyb3VuZC1wb3NpdGlvbjogJGhvcml6b250YWwgJGhvcml6b250YWwtYW1vdW50ICR2ZXJ0aWNhbCAkdmVydGljYWwtYW1vdW50O1xuICAgIH1cbiAgfVxufVxuXG5AbWl4aW4gdHJhbnNmb3JtLW9yaWdpbigkeC1heGlzLCAkeS1heGlzOiBudWxsKSB7XG4gIEBpZiAkeC1heGlzID09IHN0YXJ0IHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiBsZWZ0ICR5LWF4aXM7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IHJpZ2h0ICR5LWF4aXM7XG4gICAgfVxuICB9IEBlbHNlIGlmICR4LWF4aXMgPT0gZW5kIHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiByaWdodCAkeS1heGlzO1xuICAgIH1cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiBsZWZ0ICR5LWF4aXM7XG4gICAgfVxuICB9IEBlbHNlIGlmICR4LWF4aXMgPT0gbGVmdCBvciAkeC1heGlzID09IHJpZ2h0IHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiAkeC1heGlzICR5LWF4aXM7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiAkeC1heGlzICR5LWF4aXM7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IGNhbGMoMTAwJSAtICN7JHgtYXhpc30pICR5LWF4aXM7XG4gICAgfVxuICB9XG59XG5cbi8vIEFkZCB0cmFuc2Zvcm0gZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRyYW5zZm9ybXMgLSBjb21tYSBzZXBhcmF0ZWQgbGlzdCBvZiB0cmFuc2Zvcm1zXG5AbWl4aW4gdHJhbnNmb3JtKCR0cmFuc2Zvcm1zLi4uKSB7XG4gICRleHRyYTogbnVsbDtcblxuICAkeDogbnVsbDtcbiAgJGx0ci10cmFuc2xhdGU6IG51bGw7XG4gICRydGwtdHJhbnNsYXRlOiBudWxsO1xuXG4gIEBlYWNoICR0cmFuc2Zvcm0gaW4gJHRyYW5zZm9ybXMge1xuICAgIEBpZiAoc3RyaW5nLmluZGV4KCR0cmFuc2Zvcm0sIHRyYW5zbGF0ZTNkKSkge1xuICAgICAgJHRyYW5zZm9ybTogc3RyLXJlcGxhY2UoJHRyYW5zZm9ybSwgJ3RyYW5zbGF0ZTNkKCcpO1xuICAgICAgJHRyYW5zZm9ybTogc3RyLXJlcGxhY2UoJHRyYW5zZm9ybSwgJyknKTtcblxuICAgICAgJGNvb3JkaW5hdGVzOiBzdHItc3BsaXQoJHRyYW5zZm9ybSwgJywnKTtcblxuICAgICAgJHg6IGxpc3QubnRoKCRjb29yZGluYXRlcywgMSk7XG4gICAgICAkeTogbGlzdC5udGgoJGNvb3JkaW5hdGVzLCAyKTtcbiAgICAgICR6OiBsaXN0Lm50aCgkY29vcmRpbmF0ZXMsIDMpO1xuXG4gICAgICAkbHRyLXRyYW5zbGF0ZTogdHJhbnNsYXRlM2QoJHgsICR5LCAkeik7XG4gICAgICAkcnRsLXRyYW5zbGF0ZTogdHJhbnNsYXRlM2QoY2FsYygtMSAqICN7JHh9KSwgJHksICR6KTtcbiAgICB9IEBlbHNlIHtcbiAgICAgIEBpZiAkZXh0cmEgPT0gbnVsbCB7XG4gICAgICAgICRleHRyYTogJHRyYW5zZm9ybTtcbiAgICAgIH0gQGVsc2Uge1xuICAgICAgICAkZXh0cmE6ICRleHRyYSAkdHJhbnNmb3JtO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIEBpZiAkeCA9PSAnMCcgb3IgJHggPT0gbnVsbCB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgdHJhbnNmb3JtOiAkbHRyLXRyYW5zbGF0ZSAkZXh0cmE7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICB0cmFuc2Zvcm06ICRsdHItdHJhbnNsYXRlICRleHRyYTtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICB0cmFuc2Zvcm06ICRydGwtdHJhbnNsYXRlICRleHRyYTtcbiAgICB9XG4gIH1cbn1cbiIsIkB1c2UgXCJzYXNzOm1hcFwiO1xuXG4vKipcbiAqIEltcG9ydGVkIGlvbmljIG1peGlucyBmb3IgU0NTUyBmcm9tIGRpZmZlcmVudCBjb21wb25lbnRzXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy9jb21wb25lbnRzL2dyaWQvZ3JpZC5taXhpbnMuc2Nzc1xuICovXG5cbi8vIFJlc3BvbnNpdmUgTWl4aW5zXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cbi8vIENyZWF0ZXMgYSBmaXhlZCB3aWR0aCBmb3IgdGhlIGdyaWQgYmFzZWQgb24gdGhlIHNjcmVlbiBzaXplXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQG1peGluIG1ha2UtZ3JpZC13aWR0aHMoJHdpZHRoczogJGdyaWQtd2lkdGhzLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgQGVhY2ggJGJyZWFrcG9pbnQsICR3aWR0aCBpbiAkd2lkdGhzIHtcbiAgICBAaW5jbHVkZSBtZWRpYS1icmVha3BvaW50LXVwKCRicmVha3BvaW50LCAkYnJlYWtwb2ludHMpIHtcbiAgICAgIHdpZHRoOiAkd2lkdGg7XG4gICAgfVxuICB9XG5cbiAgbWF4LXdpZHRoOiAxMDAlO1xufVxuXG5cbi8vIEFkZHMgcGFkZGluZyB0byB0aGUgZWxlbWVudCBiYXNlZCBvbiBicmVha3BvaW50c1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBtaXhpbiBtYWtlLWJyZWFrcG9pbnQtcGFkZGluZygkcGFkZGluZ3MpIHtcbiAgQGVhY2ggJGJyZWFrcG9pbnQgaW4gbWFwLmtleXMoJHBhZGRpbmdzKSB7XG4gICAgQGluY2x1ZGUgbWVkaWEtYnJlYWtwb2ludC11cCgkYnJlYWtwb2ludCkge1xuICAgICAgJHBhZGRpbmc6IG1hcC5nZXQoJHBhZGRpbmdzLCAkYnJlYWtwb2ludCk7XG5cbiAgICAgIEBpbmNsdWRlIHBhZGRpbmcoJHBhZGRpbmcpO1xuICAgIH1cbiAgfVxufVxuIiwiQHVzZSBcInNhc3M6bWF0aFwiO1xuQHVzZSBcInNhc3M6Y29sb3JcIjtcbkB1c2UgXCJzYXNzOm1hcFwiO1xuQHVzZSBcInNhc3M6bGlzdFwiO1xuXG4vKipcbiAqIEFwcCBjdXN0b20gbWl4aW5zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBQbGFjZSBoZXJlIG91ciBjdXN0b20gbWl4aW5zLlxuICovXG5cbi8vIE1peGVzIGEgY29sb3Igd2l0aCBibGFjayB0byBjcmVhdGUgaXRzIHNoYWRlLlxuLy8gRGVmYXVsdCB0byBib290c3RyYXAgbGV2ZWwgNi5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gZ2V0LWNvbG9yLXNoYWRlLXBlcmNlbnQoJGNvbG9yLCAkcGVyY2VudDogNDglKSB7XG4gICAgQHJldHVybiBjb2xvci5taXgoIzAwMCwgJGNvbG9yLCAkcGVyY2VudCk7XG59XG5cbi8vIE1peGVzIGEgY29sb3Igd2l0aCB3aGl0ZSB0byBjcmVhdGUgaXRzIHRpbnQuXG4vLyBEZWZhdWx0IHRvIGJvb3RzdHJhcCBsZXZlbCAtMTAuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGdldC1jb2xvci10aW50LXBlcmNlbnQoJGNvbG9yLCAkcGVyY2VudDogODAlKSB7XG4gICAgQHJldHVybiBjb2xvci5taXgoI2ZmZiwgJGNvbG9yLCAkcGVyY2VudCk7XG59XG5cbi8vIElvbmljIENvbG9yc1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIEdlbmVyYXRlcyB0aGUgY29sb3IgY2xhc3NlcyBhbmQgdmFyaWFibGVzIGJhc2VkIG9uIHRoZVxuLy8gY29sb3JzIG1hcFxuXG5AbWl4aW4gZ2VuZXJhdGUtY29sb3IoJGNvbG9yLW5hbWUsICRjb2xvcnMsICR0aGVtZSkge1xuICAgICRjb2xvci10aGVtZXM6IG1hcC5nZXQoJGNvbG9ycywgJGNvbG9yLW5hbWUpO1xuICAgICRiYXNlOiBtYXAuZ2V0KCRjb2xvci10aGVtZXMsICR0aGVtZSk7XG5cbiAgICBAaWYgJHRoZW1lID09ICdkYXJrJyB7XG4gICAgICAgICRiYXNlOiBjb2xvci5taXgobWFwLmdldCgkY29sb3ItdGhlbWVzLCAnbGlnaHQnKSwgd2hpdGUsIDgwJSkgIWRlZmF1bHQ7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgZ2VuZXJhdGUtY29sb3ItdmFyaWFudHMoJGNvbG9yLW5hbWUsICRiYXNlKTtcbn1cblxuQG1peGluIGdlbmVyYXRlLWNvbG9yLXZhcmlhbnRzKCRjb2xvci1uYW1lLCAkYmFzZSkge1xuICAgICRjb250cmFzdDogZ2V0X2NvbnRyYXN0X2NvbG9yKCRiYXNlKTtcbiAgICAkc2hhZGU6IGdldC1jb2xvci1zaGFkZS1wZXJjZW50KCRiYXNlKTtcbiAgICAkdGludDogZ2V0LWNvbG9yLXRpbnQtcGVyY2VudCgkYmFzZSk7XG5cbiAgICAtLSN7JGNvbG9yLW5hbWV9OiAjeyRiYXNlfTtcbiAgICAtLSN7JGNvbG9yLW5hbWV9LXNoYWRlOiAjeyRzaGFkZX07XG4gICAgLS0jeyRjb2xvci1uYW1lfS10aW50OiAjeyR0aW50fTtcbiAgICAtLSN7JGNvbG9yLW5hbWV9LWNvbnRyYXN0OiAjeyRjb250cmFzdH07XG5cbiAgICAvLyBJbnRlcm5hbCBpb25pYyB1c2Ugb25seS5cbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfTogdmFyKC0tI3skY29sb3ItbmFtZX0pO1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWJhc2U6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfSk7XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tcmdiOiAje2NvbG9yLXRvLXJnYi1saXN0KCRiYXNlKX07XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tY29udHJhc3Q6ICN7JGNvbnRyYXN0fTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1jb250cmFzdC1yZ2I6ICN7Y29sb3ItdG8tcmdiLWxpc3QoJGNvbnRyYXN0KX07XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tc2hhZGU6ICN7JHNoYWRlfTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS10aW50OiAjeyR0aW50fTtcblxuICAgIC5pb24tY29sb3ItI3skY29sb3ItbmFtZX0ge1xuICAgICAgICAtLWlvbi1jb2xvcjogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9KTtcbiAgICAgICAgLS1pb24tY29sb3ItYmFzZTogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWJhc2UpO1xuICAgICAgICAtLWlvbi1jb2xvci1yZ2I6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1yZ2IpO1xuICAgICAgICAtLWlvbi1jb2xvci1jb250cmFzdDogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWNvbnRyYXN0KTtcbiAgICAgICAgLS1pb24tY29sb3ItY29udHJhc3QtcmdiOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tY29udHJhc3QtcmdiKTtcbiAgICAgICAgLS1pb24tY29sb3Itc2hhZGU6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1zaGFkZSk7XG4gICAgICAgIC0taW9uLWNvbG9yLXRpbnQ6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS10aW50KTtcbiAgICB9XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLW92ZXIoKSB7XG4gICAgJjpmb2N1cy12aXNpYmxlIHtcbiAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1vdmVyLWludGVybmFsKCk7XG4gICAgfVxuXG4gICAgQHN1cHBvcnRzIG5vdCBzZWxlY3Rvcig6Zm9jdXMtdmlzaWJsZSkge1xuICAgICAgICBAYXQtcm9vdDpmb2N1cyB7XG4gICAgICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW92ZXItaW50ZXJuYWwoKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtb3V0bGluZSgpIHtcbiAgICAmOmZvY3VzLXZpc2libGUge1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW91dGxpbmUtaW50ZXJuYWwoKTtcbiAgICB9XG4gICAgQHN1cHBvcnRzIG5vdCBzZWxlY3Rvcig6Zm9jdXMtdmlzaWJsZSkge1xuICAgICAgICBAYXQtcm9vdDpmb2N1cyB7XG4gICAgICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW91dGxpbmUtaW50ZXJuYWwoKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtaW5zZXQtb3V0bGluZSgpIHtcbiAgICAmOmZvY3VzLXZpc2libGUge1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWluc2V0LW91dGxpbmUtaW50ZXJuYWwoKTtcbiAgICB9XG4gICAgQHN1cHBvcnRzIG5vdCBzZWxlY3Rvcig6Zm9jdXMtdmlzaWJsZSkge1xuICAgICAgICBAYXQtcm9vdDpmb2N1cyB7XG4gICAgICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWluc2V0LW91dGxpbmUtaW50ZXJuYWwoKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtYmFja2dyb3VuZCgpIHtcbiAgICAmOmZvY3VzLXZpc2libGUge1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWJhY2tncm91bmQtaW50ZXJuYWwoKTtcbiAgICB9XG4gICAgQHN1cHBvcnRzIG5vdCBzZWxlY3Rvcig6Zm9jdXMtdmlzaWJsZSkge1xuICAgICAgICBAYXQtcm9vdDpmb2N1cyB7XG4gICAgICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWJhY2tncm91bmQtaW50ZXJuYWwoKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuXG5AbWl4aW4gY29yZS1mb2N1cy1vdmVyLWludGVybmFsKCkge1xuICAgIG91dGxpbmU6IG5vbmU7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuXG4gICAgJjo6YWZ0ZXIge1xuICAgICAgICBAaW5jbHVkZSBwb3NpdGlvbigwcHgsIDBweCwgMHB4LCAwcHgpO1xuICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgIGNvbnRlbnQ6IFwiXCI7XG4gICAgICAgIHotaW5kZXg6IDE7XG4gICAgICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgICAgICB1c2VyLXNlbGVjdDogbm9uZTtcbiAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1iYWNrZ3JvdW5kLWludGVybmFsKCk7XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1vdXRsaW5lLWludGVybmFsKCkge1xuICAgIG91dGxpbmU6IHZhcigtLWExMXktc2hhZG93LWZvY3VzLW91dGxpbmUpO1xuICAgIC8vIFVzZSBwcmltYXJ5IGZvciB0ZXh0IGlucHV0IGNvbnRyb2xzLlxuICAgICY6aXMoXG4gICAgICAgIGlucHV0Om5vdChbdHlwZV0pLFxuICAgICAgICBpbnB1dFt0eXBlXj1kYXRlXSxcbiAgICAgICAgaW5wdXRbdHlwZT1lbWFpbF0sXG4gICAgICAgIGlucHV0W3R5cGU9bW9udGhdLFxuICAgICAgICBpbnB1dFt0eXBlPW51bWJlcl0sXG4gICAgICAgIGlucHV0W3R5cGU9cGFzc3dvcmRdLFxuICAgICAgICBpbnB1dFt0eXBlPXNlYXJjaF0sXG4gICAgICAgIGlucHV0W3R5cGU9dGVsXSxcbiAgICAgICAgaW5wdXRbdHlwZT10ZXh0XSxcbiAgICAgICAgaW5wdXRbdHlwZT10aW1lXSxcbiAgICAgICAgaW5wdXRbdHlwZT11cmxdLFxuICAgICAgICBpbnB1dFt0eXBlPXdlZWtdXG4gICAgKSB7XG4gICAgICAgIG91dGxpbmUtY29sb3I6IHZhcigtLXByaW1hcnkpO1xuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtaW5zZXQtb3V0bGluZS1pbnRlcm5hbCgpIHtcbiAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW91dGxpbmUtaW50ZXJuYWwoKTtcbiAgICBvdXRsaW5lLW9mZnNldDogY2FsYyh2YXIoLS1hMTF5LXNoYWRvdy1mb2N1cy1ib3JkZXJXaWR0aCkgKiAtMSk7XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLWJhY2tncm91bmQtaW50ZXJuYWwoKSB7XG4gICAgLS1iYWNrZ3JvdW5kLWZvY3VzZWQ6IHZhcigtLWJhY2tncm91bmQtZm9jdXNlZCwgdmFyKC0tYTExeS1iYWNrZ3JvdW5kLWZvY3VzLWJhY2tncm91bmQpKTtcbiAgICAtLWJhY2tncm91bmQtZm9jdXNlZC1vcGFjaXR5OiB2YXIoLS1hMTF5LWJhY2tncm91bmQtZm9jdXMtb3BhY2l0eSk7XG4gICAgLS1iYWNrZ3JvdW5kOiB2YXIoLS1hMTF5LWJhY2tncm91bmQtZm9jdXMtYmFja2dyb3VuZC1yZ2IpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWJhY2tncm91bmQpO1xuICAgIG91dGxpbmU6IG5vbmU7XG59XG5cbkBtaXhpbiBjb3JlLXRyYW5zaXRpb24oJHByb3BlcnRpZXM6IGFsbCwgJGR1cmF0aW9uOiA1MDBtcywgJHRpbWluZy1mdW5jdGlvbjogZWFzZS1pbi1vdXQpIHtcbiAgICAkdHJhbnNpdGlvbnM6ICgpO1xuICAgIEBlYWNoICRwcm9wZXJ0eSBpbiAkcHJvcGVydGllcyB7XG4gICAgICAkdHJhbnNpdGlvbnM6IGxpc3QuYXBwZW5kKCR0cmFuc2l0aW9ucywgJHByb3BlcnR5ICRkdXJhdGlvbiAkdGltaW5nLWZ1bmN0aW9uLCBjb21tYSk7XG4gICAgfVxuXG4gICAgLXdlYmtpdC10cmFuc2l0aW9uOiAkdHJhbnNpdGlvbnM7XG4gICAgdHJhbnNpdGlvbjogJHRyYW5zaXRpb25zO1xufVxuXG5AbWl4aW4gc3Itb25seSgpIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgd2lkdGg6IDFweDtcbiAgICBoZWlnaHQ6IDFweDtcbiAgICBwYWRkaW5nOiAwO1xuICAgIG1hcmdpbjogLTFweDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIGNsaXA6IHJlY3QoMCwgMCwgMCwgMCk7XG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBib3JkZXI6IDA7XG59XG5cbkBtaXhpbiBlbGxpcHNpcygkbGluZXM6IDEpIHtcbiAgICBAaWYgKCRsaW5lcyA9PSAxKSB7XG4gICAgICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgICAgIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICAgIH0gQGVsc2Uge1xuICAgICAgICAvLyBPbmx5IHN1cHBvcnRlZCBvbiBBbmRyb2lkIDEyNCssIGlPcyAxMSsuIGh0dHBzOi8vY2FuaXVzZS5jb20vY3NzLWxpbmUtY2xhbXBcbiAgICAgICAgQHN1cHBvcnRzICgtd2Via2l0LWxpbmUtY2xhbXA6IDIpIHtcbiAgICAgICAgICAgIC13ZWJraXQtbGluZS1jbGFtcDogJGxpbmVzO1xuICAgICAgICAgICAgLXdlYmtpdC1ib3gtb3JpZW50OiB2ZXJ0aWNhbDtcbiAgICAgICAgICAgIGRpc3BsYXk6IC13ZWJraXQtYm94O1xuICAgICAgICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICAgICAgICAgIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICAgICAgICAgICAgd2hpdGUtc3BhY2U6IG5vcm1hbDtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuQG1peGluIHBvaW50ZXItZXZlbnRzLW9uLWJ1dHRvbnMoKSB7XG4gICAgYSxcbiAgICBpb24tYnV0dG9uLFxuICAgIGJ1dHRvbixcbiAgICBhdWRpbyxcbiAgICB2aWRlbyxcbiAgICBzZWxlY3QsXG4gICAgaW5wdXQsXG4gICAgaWZyYW1lLFxuICAgIFtyb2xlPVwiYnV0dG9uXCJdIHtcbiAgICAgICAgcG9pbnRlci1ldmVudHM6IHZpc2libGU7XG4gICAgfVxufVxuXG4vKipcbiAqIFNhbWUgYXMgaXRlbS1wdXNoLXN2Zy11cmwgYnV0IGFkbWl0cyBmbGlwLXJ0bFxuICovXG5AbWl4aW4gcHVzaC1hcnJvdy1jb2xvcigkZmlsbDogNjI2MjYyLCAkZmxpcC1ydGw6IGZhbHNlKSB7XG4gICAgJGl0ZW0tZGV0YWlsLXB1c2gtc3ZnOiBcIjxzdmcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyB2aWV3Qm94PScwIDAgMTIgMjAnPjxwYXRoIGQ9J00yLDIwbC0yLTJsOC04TDAsMmwyLTJsMTAsMTBMMiwyMHonIGZpbGw9JyN7JGZpbGx9Jy8+PC9zdmc+XCI7XG5cbiAgICBAaW5jbHVkZSBzdmctYmFja2dyb3VuZC1pbWFnZSgkaXRlbS1kZXRhaWwtcHVzaC1zdmcsICRmbGlwLXJ0bCk7XG59XG5cbkBtaXhpbiBib3JkZXItc3RhcnQoJHB4LCAkdHlwZTogbnVsbCwgJGNvbG9yOiBudWxsKSB7XG4gICAgQGluY2x1ZGUgcHJvcGVydHktaG9yaXpvbnRhbChib3JkZXIsICRweCAkdHlwZSAkY29sb3IsIG51bGwpO1xufVxuXG5AbWl4aW4gYm9yZGVyLWVuZCgkcHgsICR0eXBlOiBudWxsLCAkY29sb3I6IG51bGwpIHtcbiAgICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKGJvcmRlciwgbnVsbCwgJHB4ICR0eXBlICRjb2xvcik7XG59XG5cbkBtaXhpbiBzYWZlLWFyZWEtcGFkZGluZy1zdGFydCgpIHtcbiAgICBwYWRkaW5nLWxlZnQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtbGVmdCk7XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgICBwYWRkaW5nLWxlZnQ6IDBweDtcbiAgICAgICAgcGFkZGluZy1yaWdodDogdmFyKC0taW9uLXNhZmUtYXJlYS1yaWdodCk7XG4gICAgfVxufVxuXG5AbWl4aW4gc2FmZS1hcmVhLXBhZGRpbmctZW5kKCkge1xuICAgIHBhZGRpbmctcmlnaHQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtcmlnaHQpO1xuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgICAgcGFkZGluZy1yaWdodDogMHB4O1xuICAgICAgICBwYWRkaW5nLWxlZnQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtbGVmdCk7XG4gICAgfVxufVxuXG5AbWl4aW4gc2FmZS1hcmVhLXBhZGRpbmctaG9yaXpvbnRhbCgpIHtcbiAgICBwYWRkaW5nLWxlZnQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtbGVmdCk7XG4gICAgcGFkZGluZy1yaWdodDogdmFyKC0taW9uLXNhZmUtYXJlYS1yaWdodCk7XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgICBwYWRkaW5nLWxlZnQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtcmlnaHQpO1xuICAgICAgICBwYWRkaW5nLXJpZ2h0OiB2YXIoLS1pb24tc2FmZS1hcmVhLWxlZnQpO1xuICAgIH1cbn1cblxuQG1peGluIGNvcmUtaGVhZGluZ3MoKSB7XG4gICAgaDEge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nMS1mb250KTtcbiAgICB9XG4gICAgaDIsIC5pdGVtLWhlYWRpbmcge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nMi1mb250KTtcbiAgICB9XG4gICAgaDMge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nMy1mb250KTtcbiAgICB9XG4gICAgaDQge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nNC1mb250KTtcbiAgICB9XG4gICAgaDUge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nNS1mb250KTtcbiAgICB9XG4gICAgaDYge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nNi1mb250KTtcbiAgICB9XG59XG5cbkBtaXhpbiBkYXJrbW9kZSgpIHtcbiAgICBAYXQtcm9vdCA6cm9vdC5kYXJrICYge1xuICAgICAgICBAY29udGVudDtcbiAgICB9XG59XG5cbkBtaXhpbiBob3Jpem9udGFsX3Njcm9sbF9pdGVtKCR3aWR0aCwgJG1pbi13aWR0aCwgJG1heC13aWR0aCkge1xuICAgIGZsZXg6IDAgMCAkd2lkdGg7XG4gICAgbWluLXdpZHRoOiAkbWluLXdpZHRoO1xuICAgIG1heC13aWR0aDogJG1heC13aWR0aDtcbiAgICBhbGlnbi1zZWxmOiBzdHJldGNoO1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuXG4gICAgaW9uLWNhcmQge1xuICAgICAgICAtLXZlcnRpY2FsLXNwYWNpbmc6IDEwcHg7XG4gICAgICAgIC0taG9yaXpvbnRhbC1zcGFjaW5nOiAxMHB4O1xuXG4gICAgICAgIHdpZHRoOiBjYWxjKDEwMCUgLSB2YXIoLS1ob3Jpem9udGFsLXNwYWNpbmcpIC0gdmFyKC0taG9yaXpvbnRhbC1zcGFjaW5nKSk7XG4gICAgICAgIGhlaWdodDogY2FsYygxMDAlIC0gdmFyKC0tdmVydGljYWwtc3BhY2luZykgLSB2YXIoLS12ZXJ0aWNhbC1zcGFjaW5nKSk7XG4gICAgICAgIG1hcmdpbjogdmFyKC0tdmVydGljYWwtc3BhY2luZykgdmFyKC0taG9yaXpvbnRhbC1zcGFjaW5nKTtcblxuICAgICAgICBAbWVkaWEgKG1heC13aWR0aDogMzYwcHgpIHtcbiAgICAgICAgICAgIC0taG9yaXpvbnRhbC1zcGFjaW5nOiA2cHg7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbi8vIENvbG9yIG1peGlucy5cbkBmdW5jdGlvbiBnZXRfYnJpZ2h0bmVzcygkY29sb3IpIHtcbiAgICBAcmV0dXJuIG1hdGguZGl2KHJlZCgkY29sb3IpICsgZ3JlZW4oJGNvbG9yKSArIGJsdWUoJGNvbG9yKSwgMyk7XG59XG5cbi8vIEdldCB0aGUgYmV0dGVyIGNvbG9yIGNvbnRyYXN0IHVzaW5nIFdDQUcgYWxnb3J5dGhtLlxuQGZ1bmN0aW9uIGdldF9jb250cmFzdF9jb2xvcigkY29sb3IpIHtcbiAgICAkbHVtaWFuY2U6IGx1bWluYW5jZSgkY29sb3IpO1xuXG4gICAgLy8gV2hpdGUgbHVtaWFuY2UgaXMgMS5cbiAgICAkd2hpdGVDb250cmFzdDogbWF0aC5kaXYoJGx1bWlhbmNlICsgMC4wNSwgMSArIDAuMDUpO1xuICAgIC8vIFdoaXRlIGx1bWlhbmNlIGlzIDAuXG4gICAgJGJsYWNrQ29udHJhc3Q6IG1hdGguZGl2KDAuMDUsICRsdW1pYW5jZSArIDAuMDUpO1xuXG4gICAgQHJldHVybiBpZigkd2hpdGVDb250cmFzdCA8ICRibGFja0NvbnRyYXN0LCB3aGl0ZSwgYmxhY2spO1xufVxuXG4vLyBDb2xvciBjb250cmFzdCB1c2luZyB5aXEgYXByb3hpbWF0aW9uIHdpdGggMTUwIHRocmVzaG9sZC5cbkBmdW5jdGlvbiBnZXRfY29udHJhc3RfY29sb3JfeWlxKCRjb2xvciwgJGRhcms6IGJsYWNrLCAkbGlnaHQ6IHdoaXRlKSB7XG4gICAgJHI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcInJlZFwiKTtcbiAgICAkZzogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiZ3JlZW5cIik7XG4gICAgJGI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImJsdWVcIik7XG5cbiAgICAkeWlxOiBtYXRoLmRpdigoJHIgKiAyOTkpICsgKCRnICogNTg3KSArICgkYiAqIDExNCksIDEwMDApO1xuXG4gICAgQHJldHVybiBpZigkeWlxID49IDEyOCwgJGRhcmssICRsaWdodCk7XG59XG5cbi8vIFdDQUcgY29udHJhc3QgYWxnb3JpdGhtXG5AZnVuY3Rpb24gY2hlY2stY29udHJhc3QoJGZvcmVncm91bmQsICRiYWNrZ3JvdW5kKSB7XG4gICAgJGZvcmVncm91bmRMdW1pYW5jZTogbHVtaW5hbmNlKCRmb3JlZ3JvdW5kKTtcbiAgICAkYmFja2dyb3VuZEx1bWluYW5jZTogbHVtaW5hbmNlKCRiYWNrZ3JvdW5kKTtcblxuICAgIEBpZiAoJGJhY2tncm91bmRMdW1pbmFuY2UgPCAkZm9yZWdyb3VuZEx1bWlhbmNlKSB7XG4gICAgICAgIEByZXR1cm4gbWF0aC5kaXYoJGJhY2tncm91bmRMdW1pbmFuY2UgKyAwLjA1LCAkZm9yZWdyb3VuZEx1bWlhbmNlICsgMC4wNSk7XG4gICAgfSBAZWxzZSB7XG4gICAgICAgIEByZXR1cm4gbWF0aC5kaXYoJGZvcmVncm91bmRMdW1pYW5jZSArIDAuMDUsICRiYWNrZ3JvdW5kTHVtaW5hbmNlICsgMC4wNSk7XG4gICAgfVxufVxuXG5AZnVuY3Rpb24gbHVtaW5hbmNlKCRjb2xvcikge1xuICAgICRyOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJyZWRcIik7XG4gICAgJGc6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImdyZWVuXCIpO1xuICAgICRiOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJibHVlXCIpO1xuXG4gICAgJHI6IGNvbXBvbmVudC1sdW1pbmFuY2UoJHIpO1xuICAgICRnOiBjb21wb25lbnQtbHVtaW5hbmNlKCRnKTtcbiAgICAkYjogY29tcG9uZW50LWx1bWluYW5jZSgkYik7XG5cbiAgICBAcmV0dXJuICRyICogMC4yMTI2ICsgJGcgKiAwLjcxNTIgKyAkYiAqIDAuMDcyMjtcbn1cblxuQGZ1bmN0aW9uIGNvbXBvbmVudC1sdW1pbmFuY2UoJHZhbHVlKSB7XG4gICAgJHZhbHVlOiBtYXRoLmRpdigkdmFsdWUsIDI1NSk7XG5cbiAgICBAaWYgKCR2YWx1ZSA8PSAwLjAzOTI4KSB7XG4gICAgICAgIEByZXR1cm4gbWF0aC5kaXYoJHZhbHVlLCAxMi45Mik7XG4gICAgfSBAZWxzZSB7XG4gICAgICAgIEByZXR1cm4gbWF0aC5wb3cobWF0aC5kaXYoJHZhbHVlICsgMC4wNTUsIDEuMDU1KSwgMi40KTtcbiAgICB9XG59XG4iLCIvKlxuICogQXBwIEN1c3RvbSBBcHAgdmFyaWFibGVzIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIFBsYWNlIGhlcmUgYWxsIGN1c3RvbSBhcHAgdmFyaWFibGVzLlxuICovXG4iLCIvKlxuICogQXBwIEdsb2JhbCB2YXJpYWJsZXMgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogUGxhY2UgaGVyZSBhbGwgZ2xvYmFsIHZhcmlhYmxlcy5cbiAqL1xuXG5AdXNlIFwic2Fzczpjb2xvclwiO1xuXG4kd2hpdGU6ICAgICAgICNmZmZmZmYgIWRlZmF1bHQ7XG4kZ3JheS0xMDA6ICAgICNmOGY5ZmEgIWRlZmF1bHQ7XG4kZ3JheS0yMDA6ICAgICNlOWVjZWYgIWRlZmF1bHQ7XG4kZ3JheS0zMDA6ICAgICNkZWUyZTYgIWRlZmF1bHQ7IC8vIFN0cm9rZVxuJGdyYXktNDAwOiAgICAjY2VkNGRhICFkZWZhdWx0O1xuJGdyYXktNTAwOiAgICAjOGY5NTllICFkZWZhdWx0OyAvLyBTdHJva2Ugb24gaW5wdXRzXG4kZ3JheS02MDA6ICAgICM2YTczN2IgIWRlZmF1bHQ7XG4kZ3JheS03MDA6ICAgICM0OTUwNTcgIWRlZmF1bHQ7XG4kZ3JheS04MDA6ICAgICMzNDNhNDAgIWRlZmF1bHQ7XG4kZ3JheS05MDA6ICAgICMyODI4MjggIWRlZmF1bHQ7IC8vIENvcHkgdGV4dFxuJGJsYWNrOiAgICAgICAjMDAwMDAwICFkZWZhdWx0OyAvLyBBdm9pZCB1c2FnZVxuXG4kYmx1ZTogICAgICAgICMwZjZjYmYgIWRlZmF1bHQ7XG4kY3lhbjogICAgICAgICMwMDgxOTYgIWRlZmF1bHQ7IC8vIE5vdCB1c2VkLlxuJGdyZWVuOiAgICAgICAjMzU3YTMyICFkZWZhdWx0O1xuJHJlZDogICAgICAgICAjY2EzMTIwICFkZWZhdWx0O1xuJHllbGxvdzogICAgICAjZjBhZDRlICFkZWZhdWx0O1xuXG4kYnJhbmQtY29sb3I6ICNmOTgwMTIgIWRlZmF1bHQ7XG5cbiR0ZXh0LWNvbG9yOiAgICAgICAgICAgICAgICRncmF5LTkwMCAhZGVmYXVsdDtcbiR0ZXh0LWNvbG9yLXJnYjogICAgICAgICAgIGNvbG9yLXRvLXJnYi1saXN0KCR0ZXh0LWNvbG9yKSAhZGVmYXVsdDtcbiR0ZXh0LWNvbG9yLWRhcms6ICAgICAgICAgICR3aGl0ZSAhZGVmYXVsdDtcbiR0ZXh0LWNvbG9yLWRhcmstcmdiOiAgICAgIGNvbG9yLXRvLXJnYi1saXN0KCR0ZXh0LWNvbG9yLWRhcmspICFkZWZhdWx0O1xuXG4kYmFja2dyb3VuZC1jb2xvcjogICAgICAgICAgJHdoaXRlICFkZWZhdWx0O1xuJGJhY2tncm91bmQtY29sb3ItcmdiOiAgICAgIGNvbG9yLXRvLXJnYi1saXN0KCRiYWNrZ3JvdW5kLWNvbG9yKSAhZGVmYXVsdDtcbiRiYWNrZ3JvdW5kLWNvbG9yLWRhcms6ICAgICAkZ3JheS05MDAgIWRlZmF1bHQ7IC8vICMxYTFhMWFcbiRiYWNrZ3JvdW5kLWNvbG9yLWRhcmstcmdiOiBjb2xvci10by1yZ2ItbGlzdCgkYmFja2dyb3VuZC1jb2xvci1kYXJrKSAhZGVmYXVsdDtcblxuJGlvbi1pdGVtLWJhY2tncm91bmQ6ICAgICAgJHdoaXRlICFkZWZhdWx0O1xuJGlvbi1pdGVtLWJhY2tncm91bmQtcmdiOiAgY29sb3ItdG8tcmdiLWxpc3QoJGlvbi1pdGVtLWJhY2tncm91bmQpICFkZWZhdWx0O1xuJGlvbi1pdGVtLWJhY2tncm91bmQtZGFyazogJGdyYXktOTAwICFkZWZhdWx0O1xuJGlvbi1pdGVtLWJhY2tncm91bmQtZGFyay1yZ2I6IGNvbG9yLXRvLXJnYi1saXN0KCRpb24taXRlbS1iYWNrZ3JvdW5kLWRhcmspICFkZWZhdWx0O1xuXG4kcHJpbWFyeTogICAgICAkYnJhbmQtY29sb3IgIWRlZmF1bHQ7XG4kcHJpbWFyeS1kYXJrOiAkYnJhbmQtY29sb3IgIWRlZmF1bHQ7XG4kc2Vjb25kYXJ5OiAgICAkZ3JheS0zMDAgIWRlZmF1bHQ7XG4kZGFuZ2VyOiAgICAgICAkcmVkICFkZWZhdWx0O1xuJHdhcm5pbmc6ICAgICAgJHllbGxvdyAhZGVmYXVsdDtcbiRzdWNjZXNzOiAgICAgICRncmVlbiAhZGVmYXVsdDtcbiRpbmZvOiAgICAgICAgICRibHVlICFkZWZhdWx0O1xuJGxpZ2h0OiAgICAgICAgJGdyYXktMTAwICFkZWZhdWx0O1xuJG1lZGl1bTogICAgICAgJGdyYXktNzAwICFkZWZhdWx0O1xuJGRhcms6ICAgICAgICAgJGdyYXktOTAwICFkZWZhdWx0O1xuXG4kY29sb3JzOiAgKFxuICAgIHByaW1hcnk6IChsaWdodDogJHByaW1hcnksIGRhcms6ICRwcmltYXJ5LWRhcmspLFxuICAgIHNlY29uZGFyeTogKGxpZ2h0OiAkc2Vjb25kYXJ5LCBkYXJrOiAkZ3JheS03MDApLFxuICAgIHN1Y2Nlc3M6IChsaWdodDogJHN1Y2Nlc3MpLFxuICAgIHdhcm5pbmc6IChsaWdodDogJHdhcm5pbmcpLFxuICAgIGRhbmdlcjogIChsaWdodDogJGRhbmdlciksXG4gICAgaW5mbzogKGxpZ2h0OiAkaW5mbyksXG4gICAgbGlnaHQ6IChsaWdodDogJGxpZ2h0LCBkYXJrOiAkZGFyayksXG4gICAgbWVkaXVtOiAobGlnaHQ6ICRtZWRpdW0sIGRhcms6ICRncmF5LTIwMCksXG4gICAgZGFyazogKGxpZ2h0OiAkZGFyaywgZGFyazogJGxpZ2h0KSxcbikgIWRlZmF1bHQ7XG5cbi8qKlxuICogTGF5b3V0IEJyZWFrcG9pbnRzXG4gKlxuICogaHR0cHM6Ly9pb25pY2ZyYW1ld29yay5jb20vZG9jcy9sYXlvdXQvZ3JpZCNkZWZhdWx0LWJyZWFrcG9pbnRzXG4gKi9cblxuLy8gVGhlIG1pbmltdW0gZGltZW5zaW9ucyBhdCB3aGljaCB5b3VyIGxheW91dCB3aWxsIGNoYW5nZSxcbi8vIGFkYXB0aW5nIHRvIGRpZmZlcmVudCBzY3JlZW4gc2l6ZXMsIGZvciB1c2UgaW4gbWVkaWEgcXVlcmllc1xuJHNjcmVlbi1icmVha3BvaW50czogKFxuICAgIHhzOiAwcHgsXG4gICAgc206IDU3NnB4LFxuICAgIG1kOiA3NjhweCxcbiAgICBsZzogOTkycHgsXG4gICAgdGFibGV0OiA5OTJweCxcbiAgICB4bDogMTIwMHB4XG4pICFkZWZhdWx0O1xuXG4kY29yZS1jb3Vyc2UtaW1hZ2UtYmFja2dyb3VuZDogIzgxZWNlYywgIzc0YjlmZiwgI2EyOWJmZSwgI2RmZTZlOSwgIzAwYjg5NCwgIzA5ODRlMywgI2IyYmVjMywgI2ZkY2I2ZSwgI2ZkNzlhOCwgIzZjNWNlNyAhZGVmYXVsdDtcbiRjb3JlLWRkLXF1ZXN0aW9uLWNvbG9yczogI0ZGRkZGRiwgI0IwQzRERSwgI0RDRENEQywgI0Q4QkZEOCwgIzg3Q0VGQSwgI0RBQTUyMCwgI0ZGRDcwMCwgI0YwRTY4QyAhZGVmYXVsdDtcbiRjb3JlLXRleHQtaGlnaHRsaWdodC1iYWNrZ3JvdW5kLWNvbG9yOiBjb2xvci5hZGp1c3QoJGJsdWUsICRsaWdodG5lc3M6IDQwJSkgIWRlZmF1bHQ7XG5cbiRjb3JlLWZpeGVkLXVybDogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1hbHdheXMtc2hvdy1tYWluLW1lbnU6IGZhbHNlICFkZWZhdWx0O1xuLy8gRGVwcmVjYXRlZCBpbiA1LjMsIHVzZSB0aGUgbmV3IHBlci1zaXRlIGRpc2FibGVkIGZlYXR1cmUgaW5zdGVhZC5cbiRjb3JlLWZvcm1hdC10ZXh0LW5ldmVyLXNob3J0ZW46IGZhbHNlICFkZWZhdWx0O1xuXG4kY29yZS1oaWRlLWNvdXJzZWltYWdlLW9uLWNvdXJzZTogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1oaWRlLXByb2dyZXNzLW9uLWNvdXJzZTogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1oaWRlLXByb2dyZXNzLW9uLXNlY3Rpb24tc2VsZWN0b3I6IGZhbHNlICFkZWZhdWx0O1xuXG4kY29yZS1jb3Vyc2UtaGlkZS1wcm9ncmVzcy1vbi1saXN0LWl0ZW1zOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWNvdXJzZS1oaWRlLXRodW1iLW9uLWNhcmRzOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWNvdXJzZS10aHVtYi1vbi1jYXJkcy1iYWNrZ3JvdW5kOiBudWxsICFkZWZhdWx0O1xuJGNvcmUtY291cnNlLWhpZGUtcHJvZ3Jlc3Mtb24tY2FyZHM6IGZhbHNlICFkZWZhdWx0O1xuXG4vLyBDb25maWd1cmF0aW9uIG9wdGlvbnMgZm9yIGxvZ2luIHBhZ2UuXG4kY29yZS1sb2dpbi1idXR0b24tb3V0bGluZTogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1idXR0b24tb3V0bGluZS1kYXJrOiAkY29yZS1sb2dpbi1idXR0b24tb3V0bGluZSAhZGVmYXVsdDtcbiRjb3JlLWxvZ2luLWxvYWRpbmctY29sb3I6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbG9naW4tbG9hZGluZy1jb2xvci1kYXJrOiAkdGV4dC1jb2xvci1kYXJrICFkZWZhdWx0O1xuJGNvcmUtbG9naW4taGlkZS1mb3Jnb3QtcGFzc3dvcmQ6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbG9naW4taGlkZS1uZWVkLWhlbHA6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbG9naW4taGlkZS1xcmNvZGU6IGZhbHNlICFkZWZhdWx0O1xuXG4vLyBDb25maWd1cmF0aW9uIG9wdGlvbnMgZm9yIG1vcmUgcGFnZS4gKGRlcHJlY2F0ZWQgb24gNC4wKVxuJGNvcmUtbW9yZS1oaWRlLXNpdGVpbmZvOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLW1vcmUtaGlkZS1zaXRlbmFtZTogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1tb3JlLWhpZGUtc2l0ZXVybDogZmFsc2UgIWRlZmF1bHQ7XG5cbi8vIENvbmZpZ3VyYXRpb24gb3B0aW9ucyBmb3IgdXNlciBwYWdlLlxuJGNvcmUtdXNlci1oaWRlLXNpdGVpbmZvOiAkY29yZS1tb3JlLWhpZGUtc2l0ZWluZm8gIWRlZmF1bHQ7XG4kY29yZS11c2VyLWhpZGUtc2l0ZW5hbWU6ICRjb3JlLW1vcmUtaGlkZS1zaXRlbmFtZSAhZGVmYXVsdDtcbiRjb3JlLXVzZXItaGlkZS1zaXRldXJsOiAkY29yZS1tb3JlLWhpZGUtc2l0ZXVybCAhZGVmYXVsdDtcblxuLy8gQWN0aXZpdHkgaWNvbiBiYWNrZ3JvdW5kIGNvbG9ycy4gT25seSB1c2VkIG9uIDQuMC00LjMuIEBkZXByZWNhdGVkb25tb29kbGUgc2luY2UgNC40LlxuJGFjdGl2aXR5LWljb24tYmFja2dyb3VuZC1jb2xvcnM6IChcbiAgICBhZG1pbmlzdHJhdGlvbjogIzVkNjNmNixcbiAgICBhc3Nlc3NtZW50OiAjZWI2NmEyLFxuICAgIGNvbGxhYm9yYXRpb246ICNmNzYzNGQsXG4gICAgY29tbXVuaWNhdGlvbjogIzExYTY3NixcbiAgICBjb250ZW50OiAjMzk5YmUyLFxuICAgIGludGVyZmFjZTogI2EzNzhmZlxuKSAhZGVmYXVsdDtcblxuLy8gTW9vZGxlIDQuNCBvbndhcmRzLlxuJGFjdGl2aXR5LWljb24tY29sb3JzOiAoXG4gICAgYWRtaW5pc3RyYXRpb246ICNkYTU4ZWYsXG4gICAgYXNzZXNzbWVudDogI2Y5MDA4NixcbiAgICBjb2xsYWJvcmF0aW9uOiAjNWI0MGZmLFxuICAgIGNvbW11bmljYXRpb246ICNlYjYyMDAsXG4gICAgY29udGVudDogIzAwOTlhZCxcbiAgICBpbnRlcmFjdGl2ZWNvbnRlbnQ6ICM4ZDNkMWJcbikgIWRlZmF1bHQ7XG5cbiRhY3Rpdml0eS1pY29uLWNvbG9yLWZpbHRlcnM6IChcbiAgICBhZG1pbmlzdHJhdGlvbjogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDQ1JSkgc2VwaWEoNDYlKSBzYXR1cmF0ZSgzODE5JSkgaHVlLXJvdGF0ZSgyNjBkZWcpIGJyaWdodG5lc3MoMTAxJSkgY29udHJhc3QoODclKSxcbiAgICBhc3Nlc3NtZW50OiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoMzYlKSBzZXBpYSg5OCUpIHNhdHVyYXRlKDY5NjklKSBodWUtcm90YXRlKDMxNWRlZykgYnJpZ2h0bmVzcyg5MCUpIGNvbnRyYXN0KDExOSUpLFxuICAgIGNvbGxhYm9yYXRpb246IGJyaWdodG5lc3MoMCUpIGludmVydCgyNSUpIHNlcGlhKDU0JSkgc2F0dXJhdGUoNjIyNiUpIGh1ZS1yb3RhdGUoMjQ1ZGVnKSBicmlnaHRuZXNzKDEwMCUpIGNvbnRyYXN0KDEwMiUpLFxuICAgIGNvbW11bmljYXRpb246IGJyaWdodG5lc3MoMCUpIGludmVydCg0OCUpIHNlcGlhKDc0JSkgc2F0dXJhdGUoNDg4NyUpIGh1ZS1yb3RhdGUoMTFkZWcpIGJyaWdodG5lc3MoMTAyJSkgY29udHJhc3QoMTAxJSksXG4gICAgY29udGVudDogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDQ5JSkgc2VwaWEoNTIlKSBzYXR1cmF0ZSg0Njc1JSkgaHVlLXJvdGF0ZSgxNTZkZWcpIGJyaWdodG5lc3MoODklKSBjb250cmFzdCgxMDIlKSxcbiAgICBpbnRlcmFjdGl2ZWNvbnRlbnQ6IGJyaWdodG5lc3MoMCUpIGludmVydCgyNSUpIHNlcGlhKDYzJSkgc2F0dXJhdGUoMTE1MiUpIGh1ZS1yb3RhdGUoMzQ0ZGVnKSBicmlnaHRuZXNzKDk0JSkgY29udHJhc3QoOTElKVxuKSAhZGVmYXVsdDtcblxuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWNhdGVnb3J5OiAjOGUyNGFhICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWNvdXJzZTogJHJlZCAhZGVmYXVsdDtcbiRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1ncm91cDogJHllbGxvdyAhZGVmYXVsdDtcbiRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS11c2VyOiAkYmx1ZSAhZGVmYXVsdDtcbiRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1zaXRlOiAkZ3JlZW4gIWRlZmF1bHQ7XG5cbi8vIENhbGVuZGFyIGV2ZW50IGNhdGVnb3J5IGJhY2tncm91bmQgY29sb3JzLlxuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWNvbG9yczogKFxuICAgIGNhdGVnb3J5OiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY2F0ZWdvcnksXG4gICAgY291cnNlOiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY291cnNlLFxuICAgIGdyb3VwOiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktZ3JvdXAsXG4gICAgdXNlcjogJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LXVzZXIsXG4gICAgc2l0ZTogJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LXNpdGUsXG4pICFkZWZhdWx0O1xuIiwiQHVzZSBcInNyYy90aGVtZS9nbG9iYWxzXCIgYXMgKjtcblxuOmhvc3Qge1xuXG4gICAgLS1hZGRvbi1jYWxlbmRhci1ibGFuay1kYXktYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tbGlnaHQpO1xuXG4gICAgLml0ZW0uYWRkb24tY2FsZW5kYXItZXZlbnQge1xuICAgICAgICA+IGlvbi1pY29uIHtcbiAgICAgICAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICAgICAgICAgIHBhZGRpbmc6IDAuN3JlbTtcbiAgICAgICAgICAgIC0tbWFyZ2luLXZlcnRpY2FsOiAxMnB4O1xuICAgICAgICAgICAgLS1tYXJnaW4tZW5kOiAxMnB4O1xuICAgICAgICAgICAgbWFyZ2luLXRvcDogdmFyKC0tbWFyZ2luLXZlcnRpY2FsKTtcbiAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IHZhcigtLW1hcmdpbi12ZXJ0aWNhbCk7XG4gICAgICAgICAgICBAaW5jbHVkZSBtYXJnaW4taG9yaXpvbnRhbChudWxsLCB2YXIoLS1tYXJnaW4tZW5kKSk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIEBlYWNoICRjYXRlZ29yeSwgJHZhbHVlIGluICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1jb2xvcnMge1xuICAgICAgICAgICAgJi5hZGRvbi1jYWxlbmRhci1ldmVudHR5cGUtI3skY2F0ZWdvcnl9ID4gaW9uLWljb24ge1xuICAgICAgICAgICAgICAgIGJhY2tncm91bmQtY29sb3I6ICR2YWx1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */", "[_nghost-%COMP%]   ion-card[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvY2FsZW5kYXIvcGFnZXMvZXZlbnQvZXZlbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUNJLGlCQUFBO0FBQVIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgaW9uLWNhcmQgaW9uLW5vdGUge1xuICAgICAgICBmb250LXNpemU6IDEuNnJlbTtcbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
/**
 * Helper to manage swiping within a collection of events.
 */
_staticBlock();
class AddonCalendarEventsSwipeItemsManager extends _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_19__.CoreSwipeNavigationItemsManager {
  /**
   * @inheritdoc
   */
  getSelectedItemPathFromRoute(route) {
    return _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteParams(route).id;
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
//# sourceMappingURL=src_addons_calendar_pages_event_event_ts-src_core_classes_items-management_routed-items-manager_ts.js.map