"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_calendar_pages_edit-event_edit-event_ts"],{

/***/ 95391
/*!************************************************************!*\
  !*** ./src/addons/calendar/pages/edit-event/edit-event.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonCalendarEditEventPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/courses/services/courses */ 66110);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _services_calendar__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/calendar */ 8224);
/* harmony import */ var _services_calendar_offline__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../services/calendar-offline */ 57186);
/* harmony import */ var _services_calendar_helper__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/calendar-helper */ 68581);
/* harmony import */ var _services_calendar_sync__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/calendar-sync */ 13462);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _features_filter_services_filter_helper__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @features/filter/services/filter-helper */ 40867);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @features/reminders/services/reminders */ 21604);
/* harmony import */ var _core_utils_dayjs__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @/core/utils/dayjs */ 94339);
/* harmony import */ var _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @addons/calendar/constants */ 99234);
/* harmony import */ var _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @services/overlays/popovers */ 24813);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _features_reminders_constants__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @features/reminders/constants */ 43959);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _core_directives_datetime__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../core/directives/datetime */ 9970);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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










































const _c0 = ["editEventForm"];
const _c1 = a0 => ({
  header: a0
});
const _c2 = a0 => ({
  $a: a0
});
const _forTrack0 = ($index, $item) => $item.value;
const _forTrack1 = ($index, $item) => $item.id;
function AddonCalendarEditEventPage_Conditional_14_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-datetime", 27)(1, "span", 28)(2, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](5, "span", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("max", ctx_r0.maxDate)("min", ctx_r0.minDate)("showDefaultButtons", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 5, "core.date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](7, 7, "core.time"));
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-label")(1, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](4, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](3, 3, "addon.calendar.eventkind"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](6, 5, ctx_r0.eventTypes[0].name));
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_20_For_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-select-option", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const type_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("value", type_r2.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](2, 2, type_r2.name));
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-select", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](3, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵrepeaterCreate"](6, AddonCalendarEditEventPage_Conditional_14_Conditional_20_For_7_Template, 3, 4, "ion-select-option", 21, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](1, 4, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpureFunction1"](10, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](2, 6, "addon.calendar.eventkind")));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](5, 8, "addon.calendar.eventkind"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵrepeater"](ctx_r0.eventTypes);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Case_21_For_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-select-option", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const category_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("value", category_r3.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](category_r3.name);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Case_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-select", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](5, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵrepeaterCreate"](8, AddonCalendarEditEventPage_Conditional_14_Case_21_For_9_Template, 2, 2, "ion-select-option", 21, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](2, 5, "core.noselection"))("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](3, 7, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpureFunction1"](13, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 9, "core.category")));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](7, 11, "core.category"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵrepeater"](ctx_r0.categories);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Case_22_For_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-select-option", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const course_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("value", course_r4.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](course_r4.fullname);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Case_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-select", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](5, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵrepeaterCreate"](8, AddonCalendarEditEventPage_Conditional_14_Case_22_For_9_Template, 2, 2, "ion-select-option", 21, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](2, 5, "core.noselection"))("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](3, 7, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpureFunction1"](13, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 9, "core.course")));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](7, 11, "core.course"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵrepeater"](ctx_r0.courses);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Case_23_For_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-select-option", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const course_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("value", course_r6.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](course_r6.fullname);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Case_23_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](2, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](3, 1, "core.loading"));
  }
}
function AddonCalendarEditEventPage_Conditional_14_Case_23_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item", 36)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 1, "core.coursenogroups"));
  }
}
function AddonCalendarEditEventPage_Conditional_14_Case_23_Conditional_12_For_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-select-option", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const group_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("value", group_r7.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](group_r7.name);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Case_23_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item", 37)(1, "ion-select", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](5, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵrepeaterCreate"](8, AddonCalendarEditEventPage_Conditional_14_Case_23_Conditional_12_For_9_Template, 2, 2, "ion-select-option", 21, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](2, 5, "core.noselection"))("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](3, 7, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpureFunction1"](13, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 9, "core.group")));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](7, 11, "core.group"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵrepeater"](ctx_r0.groups);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Case_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-select", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵlistener"]("ionChange", function AddonCalendarEditEventPage_Conditional_14_Case_23_Template_ion_select_ionChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.groupCourseSelected());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](5, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵrepeaterCreate"](8, AddonCalendarEditEventPage_Conditional_14_Case_23_For_9_Template, 2, 2, "ion-select-option", 21, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditionalCreate"](10, AddonCalendarEditEventPage_Conditional_14_Case_23_Conditional_10_Template, 4, 3, "ion-item", 7)(11, AddonCalendarEditEventPage_Conditional_14_Case_23_Conditional_11_Template, 5, 3, "ion-item", 36)(12, AddonCalendarEditEventPage_Conditional_14_Case_23_Conditional_12_Template, 10, 15, "ion-item", 37);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](2, 6, "core.noselection"))("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](3, 8, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpureFunction1"](14, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 10, "core.course")));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](7, 12, "core.course"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵrepeater"](ctx_r0.courses);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditional"](ctx_r0.loadingGroups ? 10 : ctx_r0.courseGroupSet && !ctx_r0.groups.length ? 11 : ctx_r0.groups.length > 0 ? 12 : -1);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_24_ion_item_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](4, "ion-button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵlistener"]("click", function AddonCalendarEditEventPage_Conditional_14_Conditional_24_ion_item_8_Template_ion_button_click_4_listener() {
      const reminder_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r9).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.removeReminder(reminder_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](6, "ion-icon", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const reminder_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](reminder_r10.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](5, 2, "core.delete"));
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item-divider", 39)(1, "ion-label")(2, "p", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](5, "ion-button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵlistener"]("click", function AddonCalendarEditEventPage_Conditional_14_Conditional_24_Template_ion_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.addReminder());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](7, "ion-icon", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtemplate"](8, AddonCalendarEditEventPage_Conditional_14_Conditional_24_ion_item_8_Template, 7, 4, "ion-item", 42);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 3, "addon.calendar.reminders"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](6, 5, "addon.calendar.setnewreminder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("ngForOf", ctx_r0.reminders);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_41_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-datetime", 45)(1, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("max", ctx_r0.maxDate)("min", ctx_r0.minDate)("showDefaultButtons", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](3, 4, "addon.calendar.durationuntil"));
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](1, "ion-label", 11)(2, "ion-datetime-button", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](3, "ion-modal", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtemplate"](4, AddonCalendarEditEventPage_Conditional_14_Conditional_41_ng_template_4_Template, 4, 6, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("keepContentsMounted", true);
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](1, "ion-input", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](2, 1, "addon.calendar.durationminutes"));
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-item", 47)(1, "ion-checkbox", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵlistener"]("ionChange", function AddonCalendarEditEventPage_Conditional_14_Conditional_48_Template_ion_checkbox_ionChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r11);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.repeatChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](2, "p", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](5, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](6, "ion-input", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 2, "addon.calendar.repeatevent"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](7, 4, "addon.calendar.repeatweeksl"));
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "div", 17)(1, "ion-radio-group", 50)(2, "ion-item-divider", 19)(3, "ion-label")(4, "p", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](7, "ion-item", 7)(8, "ion-radio", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](11, "ion-item", 7)(12, "ion-radio", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](14, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](6, 5, "addon.calendar.repeatedevents"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("value", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind2"](10, 7, "addon.calendar.repeateditall", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpureFunction1"](12, _c2, ctx_r0.otherEventsCount)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("value", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](14, 10, "addon.calendar.repeateditthis"), " ");
  }
}
function AddonCalendarEditEventPage_Conditional_14_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "div", 26)(1, "div", 51)(2, "ion-button", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵlistener"]("click", function AddonCalendarEditEventPage_Conditional_14_Conditional_62_Template_ion_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r12);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.submit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("disabled", !ctx_r0.form.valid);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 2, "core.save"), " ");
  }
}
function AddonCalendarEditEventPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "form", 6, 0)(2, "ion-item", 7)(3, "ion-input", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](5, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](8, "core-input-errors", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](9, "ion-item", 7)(10, "ion-label", 11)(11, "label", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](13, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](14, "ion-datetime-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](15, "ion-modal", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtemplate"](16, AddonCalendarEditEventPage_Conditional_14_ng_template_16_Template, 8, 9, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](17, "core-input-errors", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](18, "ion-item", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditionalCreate"](19, AddonCalendarEditEventPage_Conditional_14_Conditional_19_Template, 7, 7)(20, AddonCalendarEditEventPage_Conditional_14_Conditional_20_Template, 8, 12, "ion-select", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditionalCreate"](21, AddonCalendarEditEventPage_Conditional_14_Case_21_Template, 10, 15, "ion-item", 7)(22, AddonCalendarEditEventPage_Conditional_14_Case_22_Template, 10, 15, "ion-item", 7)(23, AddonCalendarEditEventPage_Conditional_14_Case_23_Template, 13, 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditionalCreate"](24, AddonCalendarEditEventPage_Conditional_14_Conditional_24_Template, 9, 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](25, "div", 17)(26, "ion-radio-group", 18)(27, "ion-item-divider", 19)(28, "ion-label")(29, "p", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](30);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](31, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](32, "ion-item")(33, "ion-radio", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](34);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](35, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](36, "ion-item")(37, "ion-radio", 21)(38, "label", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](39);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](40, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditionalCreate"](41, AddonCalendarEditEventPage_Conditional_14_Conditional_41_Template, 5, 1, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](42, "ion-item")(43, "ion-radio", 21)(44, "label", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](45);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](46, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditionalCreate"](47, AddonCalendarEditEventPage_Conditional_14_Conditional_47_Template, 3, 3, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditionalCreate"](48, AddonCalendarEditEventPage_Conditional_14_Conditional_48_Template, 8, 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditionalCreate"](49, AddonCalendarEditEventPage_Conditional_14_Conditional_49_Template, 15, 14, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](50, "ion-item", 7)(51, "ion-label", 11)(52, "p", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](53);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](54, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](55, "core-rich-text-editor", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](56, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](57, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](58, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](59, "ion-input", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](60, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](61, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditionalCreate"](62, AddonCalendarEditEventPage_Conditional_14_Conditional_62_Template, 5, 4, "div", 26);
  }
  if (rf & 2) {
    let tmp_12_0;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("formGroup", ctx_r0.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 33, "addon.calendar.eventname"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](7, 35, "addon.calendar.eventname"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("control", ctx_r0.form.controls.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](13, 37, "core.date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("keepContentsMounted", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("control", ctx_r0.form.controls.timestart);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditional"](ctx_r0.eventTypes.length === 1 ? 19 : ctx_r0.eventTypes.length > 1 ? 20 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditional"]((tmp_12_0 = ctx_r0.typeControl.value) === "category" ? 21 : tmp_12_0 === "course" ? 22 : tmp_12_0 === "group" ? 23 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditional"](ctx_r0.remindersEnabled && !ctx_r0.eventId ? 24 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](31, 39, "addon.calendar.eventduration"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("value", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](35, 41, "addon.calendar.durationnone"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("value", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](40, 43, "addon.calendar.durationuntil"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditional"](ctx_r0.form.controls.duration.value === 1 ? 41 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("value", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](46, 45, "addon.calendar.durationminutes"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditional"](ctx_r0.form.controls.duration.value === 2 ? 47 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditional"](!ctx_r0.eventId || ctx_r0.eventId < 0 ? 48 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditional"](ctx_r0.eventRepeatId ? 49 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](54, 47, "core.description"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("control", ctx_r0.descriptionControl)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](56, 49, "core.description"))("component", ctx_r0.component)("componentId", ctx_r0.eventId)("autoSave", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](57, 51, "core.description"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](60, 53, "core.location"))("label", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](61, 55, "core.location"));
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditional"](ctx_r0.loaded ? 62 : -1);
  }
}
/**
 * Page that displays a form to create/edit an event.
 */
class AddonCalendarEditEventPage {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('editEventForm', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.title = 'addon.calendar.newevent';
    this.component = _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.ADDON_CALENDAR_COMPONENT;
    this.loaded = false;
    this.hasOffline = false;
    this.eventTypes = [];
    this.categories = [];
    this.courses = [];
    this.groups = [];
    this.loadingGroups = false;
    this.courseGroupSet = false;
    this.error = false;
    this.otherEventsCount = 0;
    // Reminders.
    this.remindersEnabled = false;
    this.reminders = [];
    this.types = {}; // Object with the supported types.
    this.showAll = false;
    this.isDestroyed = false;
    this.gotEventData = false;
    this.fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder);
    this.currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getRequiredCurrentSite();
    this.remindersEnabled = _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_21__.CoreReminders.isEnabled();
    this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({});
    // Initialize form variables.
    this.typeControl = this.fb.control(null, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required);
    this.groupControl = this.fb.control(null);
    this.descriptionControl = this.fb.control('', {
      nonNullable: true
    });
    this.form.addControl('name', this.fb.control('', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required));
    this.form.addControl('eventtype', this.typeControl);
    this.form.addControl('categoryid', this.fb.control(''));
    this.form.addControl('groupcourseid', this.fb.control(''));
    this.form.addControl('groupid', this.groupControl);
    this.form.addControl('description', this.descriptionControl);
    this.form.addControl('location', this.fb.control(''));
    this.form.addControl('duration', this.fb.control(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventDuration.NONE));
    this.form.addControl('timedurationminutes', this.fb.control(''));
    this.form.addControl('repeat', this.fb.control(false));
    this.form.addControl('repeats', this.fb.control({
      value: '1',
      disabled: true
    }));
    this.form.addControl('repeateditall', this.fb.control(1));
    this.maxDate = _static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.getDatetimeDefaultMax();
    this.minDate = _static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.getDatetimeDefaultMin();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.eventId = _services_navigator__WEBPACK_IMPORTED_MODULE_19__.CoreNavigator.getRouteNumberParam('eventId') || undefined;
    this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_19__.CoreNavigator.getRouteNumberParam('courseId') || 0;
    this.title = this.eventId ? 'addon.calendar.editevent' : 'addon.calendar.newevent';
    const timestamp = _services_navigator__WEBPACK_IMPORTED_MODULE_19__.CoreNavigator.getRouteNumberParam('timestamp');
    const currentDate = _static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.toDatetimeFormat(timestamp);
    this.form.addControl('timestart', this.fb.control(currentDate, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required));
    this.form.addControl('timedurationuntil', this.fb.control(currentDate));
    this.form.addControl('courseid', this.fb.control(this.courseId));
    this.initReminders();
    this.fetchData().finally(() => {
      this.originalData = _static_utils__WEBPACK_IMPORTED_MODULE_9__.CoreUtils.clone(this.form.value);
      this.loaded = true;
    });
  }
  /**
   * Fetch the data needed to render the form.
   */
  fetchData() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.error = false;
      // Get access info.
      try {
        const [types, accessInfo] = yield Promise.all([_services_calendar__WEBPACK_IMPORTED_MODULE_12__.AddonCalendar.getAllowedEventTypes(_this.courseId), _static_promise_utils__WEBPACK_IMPORTED_MODULE_27__.CorePromiseUtils.ignoreErrors(_services_calendar__WEBPACK_IMPORTED_MODULE_12__.AddonCalendar.getAccessInformation(_this.courseId), {
          canmanageentries: false,
          canmanageownentries: false,
          canmanagegroupentries: false
        })]);
        _this.types = types;
        const promises = [];
        const eventTypes = _services_calendar_helper__WEBPACK_IMPORTED_MODULE_14__.AddonCalendarHelper.getEventTypeOptions(_this.types);
        if (!eventTypes.length) {
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_18__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('addon.calendar.nopermissiontoupdatecalendar'));
        }
        if (_this.eventId && !_this.gotEventData) {
          // Editing an event, get the event data.
          promises.push(_this.fetchEventData(_this.eventId));
        }
        if (_this.types.category) {
          // Get the categories.
          promises.push(_this.fetchCategories());
        }
        _this.showAll = _static_utils__WEBPACK_IMPORTED_MODULE_9__.CoreUtils.isTrueOrOne(_this.currentSite.getStoredConfig('calendar_adminseesall')) && accessInfo.canmanageentries;
        if (_this.types.course || _this.types.groups) {
          promises.push(_this.fetchCourses());
        }
        yield Promise.all(promises);
        if (!_this.typeControl.value) {
          // Initialize event type value. If course is allowed, select it first.
          if (_this.types.course) {
            _this.typeControl.setValue(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventType.COURSE);
          } else {
            _this.typeControl.setValue(eventTypes[0].value);
          }
        }
        _this.eventTypes = eventTypes;
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_28__.CoreAlerts.showError(error, {
          default: 'Error getting data.'
        });
        _this.error = true;
      }
    })();
  }
  /**
   * Fetch the event data to edit it.
   *
   * @param eventId Event ID.
   */
  fetchEventData(eventId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Wait for sync first.
      yield _services_calendar_sync__WEBPACK_IMPORTED_MODULE_15__.AddonCalendarSync.waitForSync(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.ADDON_CALENDAR_SYNC_ID);
      if (!_this2.isDestroyed) {
        _services_sync__WEBPACK_IMPORTED_MODULE_7__.CoreSync.blockOperation(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.ADDON_CALENDAR_COMPONENT, eventId);
      }
      let eventForm;
      try {
        // Get the event offline data if there's any.
        eventForm = yield _services_calendar_offline__WEBPACK_IMPORTED_MODULE_13__.AddonCalendarOffline.getEvent(eventId);
        _this2.hasOffline = true;
      } catch {
        // No offline data.
        _this2.hasOffline = false;
      }
      if (eventId > 0) {
        // It's an online event. get its data from server.
        // If there is no offline data, get the content unfiltered to edit it.
        const event = yield _services_calendar__WEBPACK_IMPORTED_MODULE_12__.AddonCalendar.getEventById(eventId, _this2.hasOffline ? {} : {
          readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
          filter: false
        });
        eventForm = eventForm ?? event;
        _this2.eventRepeatId = event?.repeatid;
        if (_this2.eventRepeatId) {
          _this2.otherEventsCount = event.eventcount ? event.eventcount - 1 : 0;
        }
      }
      _this2.gotEventData = true;
      if (eventForm) {
        // Load the data in the form.
        yield _this2.loadEventData(eventForm, _this2.hasOffline);
      }
    })();
  }
  /**
   * Fetch categories.
   */
  fetchCategories() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.categories = yield _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_10__.CoreCourses.getCategories(0, true);
    })();
  }
  /**
   * Fetch courses.
   */
  fetchCourses() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get the courses.
      let courses = yield _this4.showAll ? _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_10__.CoreCourses.getCoursesByField() : _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_10__.CoreCourses.getUserCourses();
      if (courses.length <= 0) {
        _this4.courses = [];
        return;
      }
      const courseFillFullname = /*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (course) {
          try {
            const result = yield _features_filter_services_filter_helper__WEBPACK_IMPORTED_MODULE_17__.CoreFilterHelper.getFiltersAndFormatText(course.fullname, "course" /* ContextLevel.COURSE */, course.id);
            course.fullname = result.text;
          } catch {
            // Ignore errors.
          }
        });
        return function courseFillFullname(_x) {
          return _ref.apply(this, arguments);
        };
      }();
      if (_this4.showAll) {
        // Remove site home from the list of courses.
        const siteHomeId = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteHomeId();
        if ('contacts' in courses[0]) {
          courses = courses.filter(course => course.id != siteHomeId);
        } else {
          courses = courses.filter(course => course.id != siteHomeId);
        }
      }
      // Format the name of the courses.
      if ('contacts' in courses[0]) {
        yield Promise.all(courses.map(courseFillFullname));
      } else {
        yield Promise.all(courses.map(courseFillFullname));
      }
      // Sort courses by name.
      _this4.courses = courses.sort((a, b) => {
        const compareA = a.fullname.toLowerCase();
        const compareB = b.fullname.toLowerCase();
        return compareA.localeCompare(compareB);
      });
    })();
  }
  /**
   * Load an event data into the form.
   *
   * @param event Event data.
   * @param isOffline Whether the data is from offline or not.
   * @returns Promise resolved when done.
   */
  loadEventData(event, isOffline) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!event) {
        return;
      }
      const offlineEvent = event;
      const onlineEvent = event;
      const courseId = isOffline ? offlineEvent.courseid : onlineEvent.course?.id;
      _this5.form.controls.name.setValue(event.name);
      _this5.form.controls.timestart.setValue(_static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.toDatetimeFormat(event.timestart * 1000));
      _this5.typeControl.setValue(event.eventtype);
      _this5.form.controls.categoryid.setValue(event.categoryid || '');
      _this5.form.controls.courseid.setValue(courseId || '');
      _this5.form.controls.groupcourseid.setValue(courseId || '');
      _this5.groupControl.setValue(event.groupid || null);
      _this5.form.controls.description.setValue(event.description);
      _this5.form.controls.location.setValue(event.location);
      if (isOffline) {
        // It's an offline event, use the data as it is.
        _this5.form.controls.duration.setValue(offlineEvent.duration);
        _this5.form.controls.timedurationuntil.setValue(_static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.toDatetimeFormat((offlineEvent.timedurationuntil || 0) * 1000 || undefined));
        _this5.form.controls.timedurationminutes.setValue(offlineEvent.timedurationminutes || '');
        _this5.form.controls.repeat.setValue(!!offlineEvent.repeat);
        _this5.form.controls.repeats.setValue(offlineEvent.repeats || '1');
        _this5.form.controls.repeateditall.setValue(offlineEvent.repeateditall || 1);
      } else {
        // Online event, we'll have to calculate the data.
        if (onlineEvent.timeduration > 0) {
          _this5.form.controls.duration.setValue(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventDuration.UNTIL);
          _this5.form.controls.timedurationuntil.setValue(_static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.toDatetimeFormat((onlineEvent.timestart + onlineEvent.timeduration) * 1000));
        } else {
          // No duration.
          _this5.form.controls.duration.setValue(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventDuration.NONE);
          _this5.form.controls.timedurationuntil.setValue(_static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.toDatetimeFormat());
        }
        _this5.form.controls.timedurationminutes.setValue('');
        _this5.form.controls.repeat.setValue(!!onlineEvent.repeatid);
        _this5.form.controls.repeats.setValue(onlineEvent.eventcount || '1');
        _this5.form.controls.repeateditall.setValue(1);
      }
      if (event.eventtype === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventType.GROUP && courseId) {
        yield _this5.loadGroups(courseId);
      }
    })();
  }
  /**
   * Pull to refresh.
   *
   * @param refresher Refresher.
   */
  refreshData(refresher) {
    const promises = [_services_calendar__WEBPACK_IMPORTED_MODULE_12__.AddonCalendar.invalidateAccessInformation(this.courseId), _services_calendar__WEBPACK_IMPORTED_MODULE_12__.AddonCalendar.invalidateAllowedEventTypes(this.courseId)];
    if (this.types) {
      if (this.types.category) {
        promises.push(_features_courses_services_courses__WEBPACK_IMPORTED_MODULE_10__.CoreCourses.invalidateCategories(0, true));
      }
      if (this.types.course || this.types.groups) {
        if (this.showAll) {
          promises.push(_features_courses_services_courses__WEBPACK_IMPORTED_MODULE_10__.CoreCourses.invalidateCoursesByField());
        } else {
          promises.push(_features_courses_services_courses__WEBPACK_IMPORTED_MODULE_10__.CoreCourses.invalidateUserCourses());
        }
      }
    }
    Promise.all(promises).finally(() => {
      this.fetchData().finally(() => {
        refresher?.complete();
      });
    });
  }
  /**
   * A course was selected, get its groups.
   */
  groupCourseSelected() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const courseId = _this6.form.controls.groupcourseid.value;
      if (!courseId) {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_25__.CoreLoadings.show();
      try {
        yield _this6.loadGroups(courseId);
        _this6.groupControl.setValue(null);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_28__.CoreAlerts.showError(error, {
          default: 'Error getting data.'
        });
      }
      modal.dismiss();
    })();
  }
  /**
   * Load groups of a certain course.
   *
   * @param courseId Course ID.
   */
  loadGroups(courseId) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this7.loadingGroups = true;
      try {
        _this7.groups = yield _services_groups__WEBPACK_IMPORTED_MODULE_5__.CoreGroups.getUserGroupsInCourse(courseId);
        _this7.courseGroupSet = true;
      } finally {
        _this7.loadingGroups = false;
      }
    })();
  }
  /**
   * Create the event.
   */
  submit() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Validate data.
      const formData = _this8.form.value;
      const timeStartDate = (0,_core_utils_dayjs__WEBPACK_IMPORTED_MODULE_22__.dayjs)(formData.timestart).unix();
      const timeUntilDate = (0,_core_utils_dayjs__WEBPACK_IMPORTED_MODULE_22__.dayjs)(formData.timedurationuntil).unix();
      const timeDurationMinutes = parseInt(formData.timedurationminutes || '', 10);
      let error;
      if (formData.eventtype === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventType.COURSE && !formData.courseid) {
        error = 'core.selectacourse';
      } else if (formData.eventtype === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventType.GROUP && !formData.groupcourseid) {
        error = 'core.selectacourse';
      } else if (formData.eventtype === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventType.GROUP && !formData.groupid) {
        error = 'core.selectagroup';
      } else if (formData.eventtype === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventType.CATEGORY && !formData.categoryid) {
        error = 'core.selectacategory';
      } else if (formData.duration === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventDuration.UNTIL && timeStartDate > timeUntilDate) {
        error = 'addon.calendar.invalidtimedurationuntil';
      } else if (formData.duration === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventDuration.MINUTES && (isNaN(timeDurationMinutes) || timeDurationMinutes < 1)) {
        error = 'addon.calendar.invalidtimedurationminutes';
      }
      if (error) {
        // Show error and stop.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_28__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant(error));
        return;
      }
      // Format the data to send.
      const data = {
        name: formData.name,
        eventtype: formData.eventtype,
        timestart: timeStartDate,
        description: {
          text: formData.description || '',
          format: _static_text__WEBPACK_IMPORTED_MODULE_30__.DEFAULT_TEXT_FORMAT,
          itemid: 0 // Files not supported yet.
        },
        location: formData.location,
        duration: formData.duration,
        repeat: formData.repeat
      };
      if (formData.eventtype === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventType.COURSE) {
        data.courseid = formData.courseid;
      } else if (formData.eventtype === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventType.GROUP) {
        data.groupcourseid = formData.groupcourseid;
        data.groupid = formData.groupid;
      } else if (formData.eventtype === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventType.CATEGORY) {
        data.categoryid = formData.categoryid;
      }
      if (formData.duration === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventDuration.UNTIL) {
        data.timedurationuntil = timeUntilDate;
      } else if (formData.duration === _addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.AddonCalendarEventDuration.MINUTES) {
        data.timedurationminutes = formData.timedurationminutes;
      }
      if (formData.repeat) {
        data.repeats = Number(formData.repeats);
      }
      if (_this8.eventRepeatId) {
        data.repeatid = _this8.eventRepeatId;
        data.repeateditall = formData.repeateditall;
      }
      // Send the data.
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_25__.CoreLoadings.show('core.sending', true);
      let event;
      try {
        const result = yield _services_calendar__WEBPACK_IMPORTED_MODULE_12__.AddonCalendar.submitEvent(_this8.eventId, data, {
          reminders: _this8.eventId ? [] : _this8.reminders // Only allow adding reminders for new events.
        });
        event = result.event;
        _static_form__WEBPACK_IMPORTED_MODULE_20__.CoreForms.triggerFormSubmittedEvent(_this8.formElement(), result.sent, _this8.currentSite.getId());
        if (result.sent) {
          // Event created or edited, invalidate right days & months.
          const numberOfRepetitions = formData.repeat ? formData.repeats : data.repeateditall && _this8.otherEventsCount ? _this8.otherEventsCount + 1 : 1;
          try {
            yield _services_calendar_helper__WEBPACK_IMPORTED_MODULE_14__.AddonCalendarHelper.refreshAfterChangeEvent(result.event, numberOfRepetitions);
          } catch {
            // Ignore errors.
          }
        }
        _this8.returnToList(event);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_28__.CoreAlerts.showError(error, {
          default: 'Error sending data.'
        });
      }
      modal.dismiss();
    })();
  }
  /**
   * Convenience function to update or return to event list depending on device.
   *
   * @param event Event.
   */
  returnToList(event) {
    // Unblock the sync because the view will be destroyed and the sync process could be triggered before ngOnDestroy.
    this.unblockSync();
    if (this.eventId && this.eventId > 0) {
      // Editing an event.
      _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.trigger(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.ADDON_CALENDAR_EDIT_EVENT_EVENT, {
        eventId: this.eventId
      }, this.currentSite.getId());
    } else {
      _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.trigger(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.ADDON_CALENDAR_NEW_EVENT_EVENT, {
        eventId: event.id,
        oldEventId: this.eventId
      }, this.currentSite.getId());
    }
    this.originalData = undefined; // Avoid asking for confirmation.
    _services_navigator__WEBPACK_IMPORTED_MODULE_19__.CoreNavigator.back();
  }
  /**
   * Check if we can leave the page or not.
   *
   * @returns Resolved with true if we can leave it, rejected if not.
   */
  canLeave() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_services_calendar_helper__WEBPACK_IMPORTED_MODULE_14__.AddonCalendarHelper.hasEventDataChanged(_this9.form.value, _this9.originalData)) {
        // Show confirmation if some data has been modified.
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_28__.CoreAlerts.confirmLeaveWithChanges();
      }
      _static_form__WEBPACK_IMPORTED_MODULE_20__.CoreForms.triggerFormCancelledEvent(_this9.formElement(), _this9.currentSite.getId());
      return true;
    })();
  }
  /**
   * Unblock sync.
   */
  unblockSync() {
    if (this.eventId) {
      _services_sync__WEBPACK_IMPORTED_MODULE_7__.CoreSync.unblockOperation(_addons_calendar_constants__WEBPACK_IMPORTED_MODULE_23__.ADDON_CALENDAR_COMPONENT, this.eventId);
    }
  }
  /**
   * Init reminders.
   */
  initReminders() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Don't init reminders when editing an event. Right now, only allow adding reminders for new events.
      if (!_this0.remindersEnabled || _this0.eventId) {
        return;
      }
      // Check if default reminders are enabled.
      const defaultTime = yield _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_21__.CoreReminders.getDefaultNotificationTime(_this0.currentSite.getId());
      if (defaultTime === _features_reminders_constants__WEBPACK_IMPORTED_MODULE_26__.REMINDERS_DISABLED) {
        return;
      }
      const data = _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_21__.CoreRemindersService.convertSecondsToValueAndUnit(defaultTime);
      // Add default reminder.
      _this0.reminders.push({
        value: data.value,
        unit: data.unit,
        label: _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_21__.CoreReminders.getUnitValueLabel(data.value, data.unit, true)
      });
    })();
  }
  /**
   * Add a reminder.
   */
  addReminder() {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const formData = _this1.form.value;
      const eventTime = (0,_core_utils_dayjs__WEBPACK_IMPORTED_MODULE_22__.dayjs)(formData.timestart).unix();
      const {
        CoreRemindersSetReminderMenuComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_reminders_components_set-reminder-menu_set-reminder-menu_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/reminders/components/set-reminder-menu/set-reminder-menu */ 64260));
      const reminderTime = yield _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_24__.CorePopovers.open({
        component: CoreRemindersSetReminderMenuComponent,
        componentProps: {
          eventTime
        }
        // TODO: Add event to open the popover in place.
      });
      if (reminderTime === undefined) {
        // User canceled.
        return;
      }
      const data = _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_21__.CoreRemindersService.convertSecondsToValueAndUnit(reminderTime.timeBefore);
      // Add reminder.
      _this1.reminders.push({
        time: reminderTime.timeBefore,
        value: data.value,
        unit: data.unit,
        label: _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_21__.CoreReminders.getUnitValueLabel(data.value, data.unit)
      });
    })();
  }
  /**
   * Remove a reminder.
   *
   * @param reminder The reminder to remove.
   */
  removeReminder(reminder) {
    const index = this.reminders.indexOf(reminder);
    if (index !== -1) {
      this.reminders.splice(index, 1);
    }
  }
  /**
   * Value of repeat input changed.
   */
  repeatChanged() {
    if (this.form.controls.repeat.value) {
      this.form.controls.repeats.enable();
    } else {
      this.form.controls.repeats.disable();
    }
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.unblockSync();
    this.isDestroyed = true;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCalendarEditEventPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCalendarEditEventPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵdefineComponent"]({
    type: AddonCalendarEditEventPage,
    selectors: [["page-addon-calendar-edit-event"]],
    viewQuery: function AddonCalendarEditEventPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵqueryAdvance"]();
      }
    },
    decls: 15,
    vars: 13,
    consts: [["editEventForm", ""], ["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [3, "formGroup"], [1, "ion-text-wrap"], ["labelPlacement", "stacked", "type", "text", "name", "name", "formControlName", "name", 3, "placeholder"], ["slot", "label", 3, "core-mark-required"], [3, "control"], ["position", "stacked"], ["for", "timestart-button", 1, "item-heading", 3, "core-mark-required"], ["datetime", "timestart", "id", "timestart-button"], [3, "keepContentsMounted"], [1, "ion-text-wrap", "addon-calendar-eventtype-container"], ["formControlName", "eventtype", "interface", "action-sheet", 3, "cancelText", "interfaceOptions"], [1, "ion-text-wrap", "addon-calendar-radio-container"], ["formControlName", "duration"], [1, "addon-calendar-radio-title"], [1, "item-heading"], [3, "value"], ["for", "timedurationuntil-button"], ["for", "timedurationminutes"], ["name", "description", 3, "control", "placeholder", "component", "componentId", "autoSave"], ["type", "text", "name", "location", "labelPlacement", "stacked", "formControlName", "location", 3, "placeholder", "label"], ["collapsible-footer", "", "appearOnBottom", "", "slot", "fixed"], ["id", "timestart", "formControlName", "timestart", "presentation", "date-time", 3, "max", "min", "showDefaultButtons"], ["slot", "title"], [1, "ion-datetime-date-title"], [1, "ion-datetime-time-title"], [1, "item-heading", 3, "core-mark-required"], ["slot", "end"], ["formControlName", "categoryid", "interface", "action-sheet", 3, "placeholder", "cancelText", "interfaceOptions"], ["formControlName", "courseid", "interface", "action-sheet", 3, "placeholder", "cancelText", "interfaceOptions"], ["formControlName", "groupcourseid", "interface", "action-sheet", 3, "ionChange", "placeholder", "cancelText", "interfaceOptions"], [1, "ion-text-wrap", "core-danger-item"], [1, "ion-text-wrap", "core-edit-set-group"], ["formControlName", "groupid", "interface", "action-sheet", 3, "placeholder", "cancelText", "interfaceOptions"], [1, "addon-calendar-reminders-title"], ["fill", "clear", "slot", "end", 3, "click", "ariaLabel"], ["name", "fas-plus", "slot", "icon-only", "aria-hidden", "true"], ["class", "ion-text-wrap", 4, "ngFor", "ngForOf"], ["name", "fas-trash", "color", "danger", "slot", "icon-only", "aria-hidden", "true"], ["datetime", "timedurationuntil", "id", "timedurationuntil-button"], ["id", "timedurationuntil", "formControlName", "timedurationuntil", "presentation", "date-time", 3, "max", "min", "showDefaultButtons"], ["type", "number", "name", "timedurationminutes", "labelPlacement", "start", "id", "timedurationminutes", "formControlName", "timedurationminutes", 3, "placeholder"], [1, "ion-text-wrap", "divider"], ["labelPlacement", "start", "formControlName", "repeat", 3, "ionChange"], ["labelPlacement", "stacked", "type", "number", "name", "repeats", "formControlName", "repeats", 3, "label"], ["formControlName", "repeateditall"], [1, "list-item-limited-width", "adaptable-buttons-row"], ["expand", "block", "type", "submit", 1, "ion-margin", "ion-text-wrap", 3, "click", "disabled"]],
    template: function AddonCalendarEditEventPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](9, "ion-content")(10, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵlistener"]("ionRefresh", function AddonCalendarEditEventPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          return ctx.refreshData($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelement"](11, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementStart"](13, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditionalCreate"](14, AddonCalendarEditEventPage_Conditional_14_Template, 63, 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](4, 7, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](8, 9, ctx.title));
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵpipeBind1"](12, 11, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_31__["ɵɵconditional"](!ctx.error ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_29__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_32__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonCheckbox, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonDatetime, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonDatetimeButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonRadio, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonRadioGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonSpinner, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonModal, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.NumericValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.TextValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_33__.IonBackButton, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_34__.CoreInputErrorsComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_35__.CoreLoadingComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_36__.CoreMarkRequiredComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_37__.CoreFaIconDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_38__.CoreCollapsibleFooterDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_39__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_40__.CoreUpdateNonReactiveAttributesDirective, _core_directives_datetime__WEBPACK_IMPORTED_MODULE_41__.CoreIonDatetimeDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_11__.CoreEditorRichTextEditorComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_42__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .addon-calendar-eventtype-container.item-select-disabled[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%], [_nghost-%COMP%]   .addon-calendar-eventtype-container.item-select-disabled[_ngcontent-%COMP%]   ion-select[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n[_nghost-%COMP%]   .addon-calendar-eventtype-container.item-select-disabled[_ngcontent-%COMP%]   ion-select[_ngcontent-%COMP%]::part(icon) {\n  display: none;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvY2FsZW5kYXIvcGFnZXMvZWRpdC1ldmVudC9lZGl0LWV2ZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBRVE7RUFDSSxVQUFBO0FBRFo7QUFJUTtFQUNJLGFBQUE7QUFGWiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICAuYWRkb24tY2FsZW5kYXItZXZlbnR0eXBlLWNvbnRhaW5lci5pdGVtLXNlbGVjdC1kaXNhYmxlZCB7XG4gICAgICAgIGlvbi1sYWJlbCwgaW9uLXNlbGVjdCB7XG4gICAgICAgICAgICBvcGFjaXR5OiAxO1xuICAgICAgICB9XG5cbiAgICAgICAgaW9uLXNlbGVjdDo6cGFydChpY29uKSB7XG4gICAgICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgICB9XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_calendar_pages_edit-event_edit-event_ts.js.map