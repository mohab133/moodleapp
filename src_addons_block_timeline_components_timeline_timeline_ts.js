"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_block_timeline_components_timeline_timeline_ts"],{

/***/ 57296
/*!******************************************************!*\
  !*** ./src/addons/block/timeline/classes/section.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBlockTimelineSection: () => (/* binding */ AddonBlockTimelineSection)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_block_timeline_services_timeline__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/block/timeline/services/timeline */ 3374);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/course-module-helper */ 95384);
/* harmony import */ var _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/module-delegate */ 37315);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/time */ 47846);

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
 * A collection of events displayed in the timeline block.
 */
class AddonBlockTimelineSection {
  constructor(search, overdue, dateRange, course) {
    this.search = search;
    this.overdue = overdue;
    this.dateRange = dateRange;
    this.course = course;
    this.events = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)([], ...(ngDevMode ? [{
      debugName: "events"
    }] : []));
    this.lastEventId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "lastEventId"
    }] : []));
    this.canLoadMore = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "canLoadMore"
    }] : []));
    this.loadingMore = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "loadingMore"
    }] : []));
  }
  /**
   * Load more events.
   */
  loadMore() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.loadingMore.set(true);
      const result = _this.course ? yield _addons_block_timeline_services_timeline__WEBPACK_IMPORTED_MODULE_1__.AddonBlockTimeline.getActionEventsByCourse(_this.course.id, _this.lastEventId(), _this.search) : yield _addons_block_timeline_services_timeline__WEBPACK_IMPORTED_MODULE_1__.AddonBlockTimeline.getActionEventsByTimesort(_this.lastEventId(), _this.search);
      yield _this.addEvents(result);
    })();
  }
  /**
   * Add events to the section.
   *
   * @param actionEvents Action events object with events to be added and additional info.
   */
  addEvents(actionEvents) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        events,
        lastEventId,
        canLoadMore
      } = actionEvents;
      const newEvents = yield _this2.reduceEvents(events, _this2.overdue, _this2.dateRange);
      _this2.events.update(events => events.concat(newEvents));
      _this2.lastEventId.set(lastEventId);
      _this2.canLoadMore.set(canLoadMore);
      _this2.loadingMore.set(false);
    })();
  }
  /**
   * Reduce a list of events to a list of events classified by day.
   *
   * @param events Events.
   * @param overdue Whether to filter overdue events or not.
   * @param dateRange Date range to filter events.
   * @param dateRange.from Start date of the range.
   * @param dateRange.to End date of the range.
   * @returns Day events list.
   */
  reduceEvents(_x, _x2, _x3) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (events, overdue, {
      from,
      to
    }) {
      const filterDates = {
        now: _static_time__WEBPACK_IMPORTED_MODULE_5__.CoreTime.timestamp(),
        midnight: _addons_block_timeline_services_timeline__WEBPACK_IMPORTED_MODULE_1__.AddonBlockTimeline.getDayStart(),
        start: _addons_block_timeline_services_timeline__WEBPACK_IMPORTED_MODULE_1__.AddonBlockTimeline.getDayStart(from),
        end: typeof to === 'number' ? _addons_block_timeline_services_timeline__WEBPACK_IMPORTED_MODULE_1__.AddonBlockTimeline.getDayStart(to) : undefined
      };
      const timelineEvents = yield Promise.all(events.filter(event => _this3.filterEvent(event, overdue, filterDates)).map(event => _this3.mapToTimelineEvent(event, filterDates.now)));
      const eventsByDates = timelineEvents.reduce((filteredEvents, event) => {
        const dayTimestamp = _static_time__WEBPACK_IMPORTED_MODULE_5__.CoreTime.getMidnightForTimestamp(event.timesort);
        filteredEvents[dayTimestamp] = filteredEvents[dayTimestamp] ?? {
          dayTimestamp,
          events: []
        };
        filteredEvents[dayTimestamp].events.push(event);
        return filteredEvents;
      }, {});
      return Object.values(eventsByDates);
    }).apply(this, arguments);
  }
  /**
   * Check whether to include an event in the section or not.
   *
   * @param event Event.
   * @param overdue Whether to filter overdue events or not.
   * @param filterDates Filter dates.
   * @param filterDates.now Current time.
   * @param filterDates.midnight Midnight time of the current day.
   * @param filterDates.start Start time of the section.
   * @param filterDates.end End time of the section.
   * @returns Whether to include the event or not.
   */
  filterEvent(event, overdue, {
    now,
    midnight,
    start,
    end
  }) {
    if (start > event.timesort || end && event.timesort >= end) {
      return false;
    }
    // Already calculated on 4.0 onwards but this will be live.
    if (event.eventtype === 'open' || event.eventtype === 'opensubmission') {
      const dayTimestamp = _static_time__WEBPACK_IMPORTED_MODULE_5__.CoreTime.getMidnightForTimestamp(event.timesort);
      return dayTimestamp > midnight;
    }
    // When filtering by overdue, we fetch all events due today, in case any have elapsed already and are overdue.
    // This means if filtering by overdue, some events fetched might not be required (eg if due later today).
    return !overdue || event.timesort < now;
  }
  /**
   * Map a calendar event to a timeline event.
   *
   * @param event Calendar event.
   * @param now Current time.
   * @returns Timeline event.
   */
  mapToTimelineEvent(event, now) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modulename = event.modulename || event.icon.component;
      return {
        ...event,
        modulename,
        overdue: event.timesort < now,
        iconUrl: yield _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreCourseModuleDelegate.getModuleIconSrc(event.icon.component, event.icon.iconurl),
        iconTitle: _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_3__.CoreCourseModuleHelper.translateModuleName(modulename)
      };
    })();
  }
}

/***/ },

/***/ 92818
/*!***************************************************************!*\
  !*** ./src/addons/block/timeline/components/events/events.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBlockTimelineEventsComponent: () => (/* binding */ AddonBlockTimelineEventsComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/contentlinks/services/contentlinks-helper */ 10883);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../core/components/mod-icon/mod-icon */ 32572);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_aria_button__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/directives/aria-button */ 8199);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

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
















const _forTrack0 = ($index, $item) => $item.dayTimestamp;
const _forTrack1 = ($index, $item) => $item.id;
function AddonBlockTimelineEventsComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item")(1, "ion-label", 2)(2, "h3")(3, "span", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](6, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](5, 3, "core.courses.aria:coursename"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", ctx_r0.course().displayname || ctx_r0.course().fullname)("contextInstanceId", ctx_r0.course().id);
  }
}
function AddonBlockTimelineEventsComponent_For_2_Conditional_3_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainer"](0);
  }
}
function AddonBlockTimelineEventsComponent_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, AddonBlockTimelineEventsComponent_For_2_Conditional_3_ng_container_1_Template, 1, 0, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    const date_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngTemplateOutlet", date_r2);
  }
}
function AddonBlockTimelineEventsComponent_For_2_Conditional_4_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainer"](0);
  }
}
function AddonBlockTimelineEventsComponent_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, AddonBlockTimelineEventsComponent_For_2_Conditional_4_ng_container_1_Template, 1, 0, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    const date_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngTemplateOutlet", date_r2);
  }
}
function AddonBlockTimelineEventsComponent_For_2_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](1, "coreFormatDate");
  }
  if (rf & 2) {
    const dayEvents_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](1, 1, dayEvents_r3.dayTimestamp * 1000, "strftimedaydate"), " ");
  }
}
function AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-badge", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "addon.block_timeline.overdue"), " ");
  }
}
function AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p")(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const event_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", event_r5.course.fullnamedisplay)("contextInstanceId", event_r5.course.id);
  }
}
function AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p")(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "core-format-text", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const event_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", event_r5.activitystr)("contextInstanceId", event_r5.id);
  }
}
function AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "core-mod-icon", 15);
  }
  if (rf & 2) {
    const event_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("modicon", event_r5.iconUrl)("componentId", event_r5.instance)("modname", event_r5.modulename)("purpose", event_r5.purpose)("colorize", ctx_r0.colorizeIcons())("isBranded", event_r5.branded);
  }
}
function AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_16_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-badge", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const event_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", event_r5.action.itemcount, " ");
  }
}
function AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 16)(1, "ion-button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_16_Template_ion_button_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const event_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.action($event, event_r5.action.url));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](3, AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_16_Conditional_3_Template, 2, 1, "ion-badge", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const event_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("title", event_r5.action.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", event_r5.action.name, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](event_r5.action.showitemcount ? 3 : -1);
  }
}
function AddonBlockTimelineEventsComponent_For_2_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function AddonBlockTimelineEventsComponent_For_2_For_8_Template_ion_item_click_0_listener($event) {
      const event_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.action($event, event_r5.url));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "ion-label")(2, "ion-row", 8)(3, "ion-col", 9)(4, "p", 10)(5, "span")(6, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ariaButtonClick", function AddonBlockTimelineEventsComponent_For_2_For_8_Template_span_ariaButtonClick_6_listener($event) {
      const event_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.action($event, event_r5.url));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](7, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](8, AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_8_Template, 3, 3, "ion-badge", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](9, AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_9_Template, 3, 2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](10, AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_10_Template, 3, 2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "ion-col", 14)(12, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](14, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](15, AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_15_Template, 1, 6, "core-mod-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](16, AddonBlockTimelineEventsComponent_For_2_For_8_Conditional_16_Template, 4, 3, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](17, "ion-ripple-effect");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const event_r5 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("data-event-course-id", event_r5.course == null ? null : event_r5.course.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", event_r5.activityname || event_r5.name)("contextInstanceId", event_r5.id)("courseId", event_r5.course == null ? null : event_r5.course.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](event_r5.overdue ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.showInlineCourse() && event_r5.course ? 9 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](event_r5.activitystr ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](14, 11, event_r5.timesort * 1000, "strftimetime24"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](event_r5.iconUrl ? 15 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](event_r5.action && event_r5.action.actionable ? 16 : -1);
  }
}
function AddonBlockTimelineEventsComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item-group")(1, "ion-item")(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](3, AddonBlockTimelineEventsComponent_For_2_Conditional_3_Template, 2, 1, "h4")(4, AddonBlockTimelineEventsComponent_For_2_Conditional_4_Template, 2, 1, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](5, AddonBlockTimelineEventsComponent_For_2_ng_template_5_Template, 2, 4, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeaterCreate"](7, AddonBlockTimelineEventsComponent_For_2_For_8_Template, 18, 14, "ion-item", 5, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const dayEvents_r3 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.course() ? 3 : 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeater"](dayEvents_r3.events);
  }
}
function AddonBlockTimelineEventsComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](1, 1, "core.loading"));
  }
}
function AddonBlockTimelineEventsComponent_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function AddonBlockTimelineEventsComponent_Conditional_3_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.loadMore.emit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "core.loadmore"), " ");
  }
}
function AddonBlockTimelineEventsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](1, AddonBlockTimelineEventsComponent_Conditional_3_Conditional_1_Template, 2, 3, "ion-spinner")(2, AddonBlockTimelineEventsComponent_Conditional_3_Conditional_2_Template, 3, 3, "ion-button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.loadingMore() ? 1 : 2);
  }
}
/**
 * Directive to render a list of events in course overview.
 */
class AddonBlockTimelineEventsComponent {
  constructor() {
    this.events = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "events"
    }] : [])); // The events to render.
    this.course = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "course"
    }] : [])); // The course the events belong to.
    this.showInlineCourse = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(true, ...(ngDevMode ? [{
      debugName: "showInlineCourse",
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean
    }] : [{
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean
    }])); // Whether to show the course name within event items.
    this.canLoadMore = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(false, ...(ngDevMode ? [{
      debugName: "canLoadMore",
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean
    }] : [{
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean
    }])); // Whether more events can be loaded.
    this.loadingMore = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(false, ...(ngDevMode ? [{
      debugName: "loadingMore",
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean
    }] : [{
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean
    }])); // Whether loading is ongoing.
    this.loadMore = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.output)(); // Notify that more events should be loaded.
    this.colorizeIcons = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "colorizeIcons"
    }] : []));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    // Only colorize icons on 4.0 to 4.3 sites.
    this.colorizeIcons.set(!_services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSite()?.isVersionGreaterEqualThan('4.4'));
  }
  /**
   * Action clicked.
   *
   * @param event Click event.
   * @param url Url of the action.
   */
  action(event, url) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.preventDefault();
      event.stopPropagation();
      // Fix URL format.
      url = _static_text__WEBPACK_IMPORTED_MODULE_5__.CoreText.decodeHTMLEntities(url);
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_4__.CoreLoadings.show();
      try {
        yield _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_8__.CoreContentLinksHelper.visitLink(url);
      } finally {
        modal.dismiss();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonBlockTimelineEventsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonBlockTimelineEventsComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: AddonBlockTimelineEventsComponent,
    selectors: [["addon-block-timeline-events"]],
    hostVars: 2,
    hostBindings: function AddonBlockTimelineEventsComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        let tmp_0_0;
        let tmp_1_0;
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("data-course-id", ((tmp_0_0 = ctx.course()) == null ? null : tmp_0_0.id) ?? null)("data-category-id", ((tmp_1_0 = ctx.course()) == null ? null : tmp_1_0.categoryid) ?? null);
      }
    },
    inputs: {
      events: [1, "events"],
      course: [1, "course"],
      showInlineCourse: [1, "showInlineCourse"],
      canLoadMore: [1, "canLoadMore"],
      loadingMore: [1, "loadingMore"]
    },
    outputs: {
      loadMore: "loadMore"
    },
    decls: 4,
    vars: 2,
    consts: [["date", ""], [1, "ion-padding", "ion-text-center"], [1, "ion-text-wrap"], [1, "sr-only"], ["contextLevel", "course", 3, "text", "contextInstanceId"], ["tappable", "", "lines", "full", 1, "addon-block-timeline-activity", "ion-activatable", 3, "detail"], [4, "ngTemplateOutlet"], ["tappable", "", "lines", "full", 1, "addon-block-timeline-activity", "ion-activatable", 3, "click", "detail"], [1, "ion-justify-content-between", "ion-align-items-center", "ion-nowrap", "ion-no-padding"], [1, "addon-block-timeline-activity-name", "ion-no-padding"], [1, "item-heading"], [3, "ariaButtonClick"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["color", "danger"], [1, "addon-block-timeline-activity-time", "ion-no-padding", "ion-text-nowrap"], [3, "modicon", "componentId", "modname", "purpose", "colorize", "isBranded"], [1, "addon-block-timeline-activity-action"], ["contextLevel", "module", 3, "text", "contextInstanceId"], ["fill", "outline", 1, "chip", 3, "click", "title"], ["slot", "end", 1, "ion-margin-start"], ["expand", "block", "fill", "outline"], ["expand", "block", "fill", "outline", 3, "click"]],
    template: function AddonBlockTimelineEventsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](0, AddonBlockTimelineEventsComponent_Conditional_0_Template, 7, 5, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeaterCreate"](1, AddonBlockTimelineEventsComponent_For_2_Template, 9, 1, "ion-item-group", null, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](3, AddonBlockTimelineEventsComponent_Conditional_3_Template, 3, 1, "div", 1);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx.course() ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeater"](ctx.events());
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx.canLoadMore() ? 3 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgTemplateOutlet, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItemGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRippleEffect, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonSpinner, _core_components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_12__.CoreModIconComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_13__.CoreFormatTextDirective, _core_directives_aria_button__WEBPACK_IMPORTED_MODULE_14__.CoreAriaButtonClickDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_15__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_17__.CoreFormatDatePipe],
    styles: ["\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\nh3[_ngcontent-%COMP%] {\n  font: var(--mdl-typography-heading5-font);\n}\n\nh4[_ngcontent-%COMP%] {\n  font: var(--mdl-typography-heading6-font);\n}\n\n.addon-block-timeline-activity[_ngcontent-%COMP%] {\n  --background: #ffffff;\n  --border-color: #e5ecea;\n  --padding-start: 14px;\n  --inner-padding-end: 14px;\n  margin: 6px 8px;\n  border: 1px solid #e5ecea;\n  border-radius: 16px;\n  box-shadow: 0 3px 10px rgba(24, 49, 47, 0.04);\n}\n.addon-block-timeline-activity[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%] {\n  margin-inline-start: 0.25rem;\n  margin-inline-end: 0.5rem;\n  border-radius: 8px;\n  font-size: 10px;\n}\n.addon-block-timeline-activity[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  margin-inline-end: 0.5rem;\n}\n.addon-block-timeline-activity[_ngcontent-%COMP%]   core-mod-icon[_ngcontent-%COMP%] {\n  --module-legacy-icon-padding: 8px;\n  --margin-end: 0.5rem;\n  --margin-vertical: 0px;\n}\n.addon-block-timeline-activity[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n  justify-content: space-between;\n}\n.addon-block-timeline-activity[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%]   .addon-block-timeline-activity-action[_ngcontent-%COMP%] {\n  align-self: flex-end;\n  display: flex;\n  flex-grow: 1;\n  justify-content: flex-end;\n}\n.addon-block-timeline-activity[_ngcontent-%COMP%]   .item-heading[_ngcontent-%COMP%] {\n  color: #18312f;\n  font-size: 13px;\n  font-weight: 800;\n}\n.addon-block-timeline-activity[_ngcontent-%COMP%]   .addon-block-timeline-activity-name[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:not(.item-heading) {\n  color: #6c7b79;\n  font-size: 11px;\n}\n.addon-block-timeline-activity[_ngcontent-%COMP%]   ion-ripple-effect[_ngcontent-%COMP%] {\n  z-index: 1;\n}\n\n.addon-block-timeline-activity-time[_ngcontent-%COMP%] {\n  flex-grow: 0;\n  color: #087f6a;\n}\n\n.addon-block-timeline-activity-name[_ngcontent-%COMP%] {\n  flex-grow: 1;\n  overflow: hidden;\n}\n.addon-block-timeline-activity-name[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n}\n.addon-block-timeline-activity-name[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuc3RyaW5nLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuY29sb3Iuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmZ1bmN0aW9ucy5mb250LnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5taXhpbnMuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmNvbXBvbmVudHMubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9jdXN0b20ubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvZ2xvYmFscy5jdXN0b20uc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnZhcmlhYmxlcy5zY3NzIiwid2VicGFjazovLy4vc3JjL2FkZG9ucy9ibG9jay90aW1lbGluZS9jb21wb25lbnRzL2V2ZW50cy9ldmVudHMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTs7OztFQUFBO0FDSUE7Ozs7O0VBQUE7QUNEQTs7Ozs7RUFBQTtBQ0hBOzs7OztFQUFBO0FBWUE7Ozs7Ozs7RUFBQTtBQVlBOzs7Ozs7O0VBQUE7QUFlQTs7Ozs7OztFQUFBO0FBZUE7Ozs7Ozs7O0VBQUE7QUNsREE7Ozs7O0VBQUE7QUFPQTs7Ozs7Ozs7OztFQUFBO0FBaUJBOzs7Ozs7Ozs7O0VBQUE7QUMxQkE7Ozs7O0VBQUE7QUNHQTs7OztFQUFBO0FBdU5BOztFQUFBO0FDNU5BOzs7O0VBQUE7QUNBQTs7OztFQUFBO0FBa0VBOzs7O0VBQUE7QUNoRUE7RUFDSSx5Q0FBQTtBQWdISjs7QUE3R0E7RUFDSSx5Q0FBQTtBQWdISjs7QUE3R0E7RUFDSSxxQkFBQTtFQUNBLHVCQUFBO0VBQ0EscUJBQUE7RUFDQSx5QkFBQTtFQUNBLGVBQUE7RUFDQSx5QkFBQTtFQUNBLG1CQUFBO0VBQ0EsNkNBQUE7QUFnSEo7QUE5R0k7RUxvVUEsNEJLblUrQjtFTHFVL0IseUJLclV3QztFQUNwQyxrQkFBQTtFQUNBLGVBQUE7QUFtSFI7QUFoSEk7RUxnVUEseUJLL1RxQztBQW1IekM7QUFoSEk7RUFDSSxpQ0FBQTtFQUNBLG9CQUFBO0VBQ0Esc0JBQUE7QUFrSFI7QUEvR0k7RUFDSSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0VBQ0EsOEJBQUE7QUFpSFI7QUEvR1E7RUFDSSxvQkFBQTtFQUNBLGFBQUE7RUFDQSxZQUFBO0VBQ0EseUJBQUE7QUFpSFo7QUE3R0k7RUFDSSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0FBK0dSO0FBNUdJO0VBQ0ksY0FBQTtFQUNBLGVBQUE7QUE4R1I7QUEzR0k7RUFDSSxVQUFBO0FBNkdSOztBQXpHQTtFQUNJLFlBQUE7RUFDQSxjQUFBO0FBNEdKOztBQXpHQTtFQUNJLFlBQUE7RUFDQSxnQkFBQTtBQTRHSjtBQTFHSTtFQUNJLGFBQUE7RUFDQSxlQUFBO0FBNEdSO0FBMUdRO0VIK0dBLG1CQUFBO0VBQ0EsZ0JBQUE7RUFDQSx1QkFBQTtBR0ZSIiwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiBBcHAgR2xvYmFsIHZhcmlhYmxlcyBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBQbGFjZSBoZXJlIHRoZSBkaWZmZXJlbnQgZmlsZXMgeW91IHNob3VsZCBpbXBvcnQgdG8gdXNlIGdsb2JhbCB2YXJpYWJsZXMuXG4gKi9cblxuJGZvbnQtcGF0aDogXCIuLi9hc3NldHMvZm9udHNcIjtcbiRhc3NldHMtcGF0aDogXCIuLi9hc3NldHNcIjtcblxuQGltcG9ydCBcIi4vaGVscGVycy9oZWxwZXJzXCI7XG5AaW1wb3J0IFwiLi9nbG9iYWxzLmN1c3RvbVwiO1xuQGltcG9ydCBcIi4vZ2xvYmFscy52YXJpYWJsZXNcIjtcbiIsIkB1c2UgXCJzYXNzOmxpc3RcIjtcbkB1c2UgXCJzYXNzOnN0cmluZ1wiO1xuQHVzZSBcInNhc3M6bWV0YVwiO1xuXG4vKipcbiAqIEltcG9ydGVkIGlvbmljIHN0cmluZyBmdW5jdGlvbnMgZm9yIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEV4dHJhY3RlZCBmcm9tXG4gKiBodHRwczovL2dpdGh1Yi5jb20vaW9uaWMtdGVhbS9pb25pYy1mcmFtZXdvcmsvYmxvYi9tYWluL2NvcmUvc3JjL3RoZW1lcy9pb25pYy5mdW5jdGlvbnMuc3RyaW5nLnNjc3NcbiAqL1xuXG5cbi8vIFN0cmluZyBVdGlsaXR5IEZ1bmN0aW9uc1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuLy8gU3RyaW5nIFJlcGxhY2UgRnVuY3Rpb25cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBmdW5jdGlvbiBzdHItcmVwbGFjZSgkc3RyaW5nLCAkc2VhcmNoLCAkcmVwbGFjZTogXCJcIikge1xuICAkaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc2VhcmNoKTtcblxuICBAaWYgJGluZGV4IHtcbiAgICBAcmV0dXJuIHN0cmluZy5zbGljZSgkc3RyaW5nLCAxLCAkaW5kZXggLSAxKSArICRyZXBsYWNlICsgc3RyLXJlcGxhY2Uoc3RyaW5nLnNsaWNlKCRzdHJpbmcsICRpbmRleCArIHN0cmluZy5sZW5ndGgoJHNlYXJjaCkpLCAkc2VhcmNoLCAkcmVwbGFjZSk7XG4gIH1cblxuICBAcmV0dXJuICRzdHJpbmc7XG59XG5cbi8vIFN0cmluZyBTcGxpdCBGdW5jdGlvblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuXG5AZnVuY3Rpb24gc3RyLXNwbGl0KCRzdHJpbmcsICRzZXBhcmF0b3IpIHtcbiAgLy8gZW1wdHkgYXJyYXkvbGlzdFxuICAkc3BsaXQtYXJyOiAoKTtcbiAgLy8gZmlyc3QgaW5kZXggb2Ygc2VwYXJhdG9yIGluIHN0cmluZ1xuICAkaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc2VwYXJhdG9yKTtcbiAgLy8gbG9vcCB0aHJvdWdoIHN0cmluZ1xuICBAd2hpbGUgJGluZGV4ICE9IG51bGwge1xuICAgIC8vIGdldCB0aGUgc3Vic3RyaW5nIGZyb20gdGhlIGZpcnN0IGNoYXJhY3RlciB0byB0aGUgc2VwYXJhdG9yXG4gICAgJGl0ZW06IHN0cmluZy5zbGljZSgkc3RyaW5nLCAxLCAkaW5kZXggLSAxKTtcbiAgICAvLyBwdXNoIGl0ZW0gdG8gYXJyYXlcbiAgICAkc3BsaXQtYXJyOiBsaXN0LmFwcGVuZCgkc3BsaXQtYXJyLCAkaXRlbSk7XG4gICAgLy8gcmVtb3ZlIGl0ZW0gYW5kIHNlcGFyYXRvciBmcm9tIHN0cmluZ1xuICAgICRzdHJpbmc6IHN0cmluZy5zbGljZSgkc3RyaW5nLCAkaW5kZXggKyAxKTtcbiAgICAvLyBmaW5kIG5ldyBpbmRleCBvZiBzZXBhcmF0b3JcbiAgICAkaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc2VwYXJhdG9yKTtcbiAgfVxuICAvLyBhZGQgdGhlIHJlbWFpbmluZyBzdHJpbmcgdG8gbGlzdCAodGhlIGxhc3QgaXRlbSlcbiAgJHNwbGl0LWFycjogbGlzdC5hcHBlbmQoJHNwbGl0LWFyciwgJHN0cmluZyk7XG5cbiAgQHJldHVybiAkc3BsaXQtYXJyO1xufVxuXG5cbi8vIFN0cmluZyBFeHRyYWN0IEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AZnVuY3Rpb24gc3RyLWV4dHJhY3QoJHN0cmluZywgJHN0YXJ0LCAkZW5kKSB7XG4gICRzdGFydC1pbmRleDogc3RyaW5nLmluZGV4KCRzdHJpbmcsICRzdGFydCk7XG5cbiAgQGlmICRzdGFydC1pbmRleCB7XG4gICAgJHBvc3Q6IHN0cmluZy5zbGljZSgkc3RyaW5nLCAkc3RhcnQtaW5kZXggKyBzdHJpbmcubGVuZ3RoKCRzdGFydCkpO1xuICAgICRlbmQtaW5kZXg6IHN0cmluZy5pbmRleCgkcG9zdCwgJGVuZCk7XG5cbiAgICBAaWYgJGVuZC1pbmRleCB7XG4gICAgICBAcmV0dXJuIHN0cmluZy5zbGljZSgkcG9zdCwgMSwgJGVuZC1pbmRleCAtIDEpO1xuICAgIH1cbiAgfVxuXG4gIEByZXR1cm4gbnVsbDtcbn1cblxuXG4vLyBTdHJpbmcgQ29udGFpbnMgRnVuY3Rpb25cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBmdW5jdGlvbiBzdHItY29udGFpbnMoJHN0cmluZywgJG5lZWRsZSkge1xuICBAaWYgKG1ldGEudHlwZS1vZigkc3RyaW5nKSA9PSBzdHJpbmcpIHtcbiAgICBAcmV0dXJuIHN0cmluZy5pbmRleCgkc3RyaW5nLCAkbmVlZGxlKSAhPSBudWxsO1xuICB9XG5cbiAgQHJldHVybiBmYWxzZTtcbn1cblxuXG4vLyBVUkwgRW5jb2RlIEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AZnVuY3Rpb24gdXJsLWVuY29kZSgkdmFsKSB7XG4gICRzcGFjZXM6IHN0ci1yZXBsYWNlKCR2YWwsIFwiIFwiLCBcIiUyMFwiKTtcbiAgJGVuY29kZWQ6IHN0ci1yZXBsYWNlKCRzcGFjZXMsIFwiI1wiLCBcIiUyM1wiKTtcbiAgQHJldHVybiAkZW5jb2RlZDtcbn1cblxuXG4vLyBBZGQgUm9vdCBTZWxlY3RvclxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIEFkZHMgYSByb290IHNlbGVjdG9yIHVzaW5nIGhvc3QgYmFzZWQgb24gdGhlIHNlbGVjdG9yIHBhc3NlZFxuLy8gJHJvb3Q6IFRoZSBzZWxlY3RvciB0aGF0IG5lZWRzIHRvIGJlIHVwZGF0ZWQgdG8gaW5jbHVkZSB0aGUgJGFkZEhvc3RTZWxlY3Rvci5cbi8vIC0gRXhhbXBsZTogaW9uLWJ1dHRvblxuLy8gJGFkZEhvc3RTZWxlY3RvcjogVGhlIHNlbGVjdG9yIHRoYXQgaXMgdXNlZCB0byBhZGQgdGhlIGhvc3QgdG8gdGhlICRyb290IHNlbGVjdG9yLlxuLy8gLSBFeGFtcGxlOiBbZGlyPXJ0bF1cbi8vICR1c2VIb3N0Q29udGV4dDogV2hldGhlciB0byB1c2UgaG9zdC1jb250ZXh0IG9yIG5vdC4gRGVmYXVsdHMgdG8gdHJ1ZS5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblxuQGZ1bmN0aW9uIGFkZC1yb290LXNlbGVjdG9yKCRyb290LCAkYWRkSG9zdFNlbGVjdG9yLCAkdXNlSG9zdENvbnRleHQ6IHRydWUpIHtcbiAgJHNlbGVjdG9yczogc3RyLXNwbGl0KCRyb290LCBcIixcIik7XG5cbiAgJGxpc3Q6ICgpO1xuXG4gIEBlYWNoICRzZWxlY3RvciBpbiAkc2VsZWN0b3JzIHtcbiAgICAvLyBJZiB0aGUgc2VsZWN0b3IgY29udGFpbnMgOmhvc3QoIGl0IG1lYW5zIGl0IGlzIHRhcmdldGluZyBhIGNsYXNzIG9uIHRoZSBob3N0XG4gICAgLy8gZWxlbWVudCBzbyB3ZSBuZWVkIHRvIGNoYW5nZSBob3cgd2UgdGFyZ2V0IGl0OlxuICAgIC8vIEV4YW1wbGUgd2l0aCBgdXNlSG9zdENvbnRleHQ9dHJ1ZWBcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0KC5maXhlZClcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pOmhvc3QoLmZpeGVkKVxuICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSkuZml4ZWRcbiAgICAvLyAtLS1cbiAgICAvLyBFeGFtcGxlIHdpdGggYHVzZUhvc3RDb250ZXh0PWZhbHNlYFxuICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3QoLmZpeGVkKVwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAvLyAtLT4gOmhvc3QoLmZpeGVkOmRpcihydGwpKVxuICAgIEBpZiBzdHItY29udGFpbnMoJHNlbGVjdG9yLCBcIjpob3N0KFwiKSB7XG4gICAgICBAaWYgJHVzZUhvc3RDb250ZXh0IHtcbiAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdCguZml4ZWQpXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSk6aG9zdCguZml4ZWQpXG4gICAgICAgICRzaGFkb3ctZWxlbWVudDogc3RyLXJlcGxhY2UoJHNlbGVjdG9yLCBcIjpob3N0KFwiLCBcIjpob3N0LWNvbnRleHQoI3skYWRkSG9zdFNlbGVjdG9yfSk6aG9zdChcIik7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgJHNoYWRvdy1lbGVtZW50LCBjb21tYSk7XG4gICAgICB9XG5cbiAgICAgICRuZXctZWxlbWVudDogKCk7XG4gICAgICAkZWxlbWVudHM6IHN0ci1zcGxpdCgkc2VsZWN0b3IsIFwiIFwiKTtcblxuICAgICAgQGVhY2ggJGVsZW1lbnQgaW4gJGVsZW1lbnRzIHtcbiAgICAgICAgQGlmIHN0ci1jb250YWlucygkZWxlbWVudCwgXCI6aG9zdChcIikge1xuICAgICAgICAgICRzY29wZWQtZWxlbWVudDogJGVsZW1lbnQ7XG5cbiAgICAgICAgICAvLyBSZXBsYWNlIHRoZSA6aG9zdCggYW5kICkgc28gYWxsIHdlIGhhdmUgbGVmdCBpcyB0aGUgY2xhc3NcbiAgICAgICAgICAvLyBpbnNpZGUgb2YgaXQ6XG4gICAgICAgICAgLy8gOmhvc3QoLmZpeGVkKSAtPiAuZml4ZWRcbiAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzY29wZWQtZWxlbWVudCwgXCIpXCIsIFwiXCIpO1xuICAgICAgICAgICRzY29wZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJHNjb3BlZC1lbGVtZW50LCBcIjpob3N0KFwiLCBcIlwiKTtcblxuICAgICAgICAgIC8vIEFkZCB0aGUgY2xhc3MgYmFjayBpbnNpZGUgb2YgaG9zdCB3aXRoIHRoZSBhZGRIb3N0U2VsZWN0b3I6XG4gICAgICAgICAgQGlmICR1c2VIb3N0Q29udGV4dCB7XG4gICAgICAgICAgICAvLyAuZml4ZWQgLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pLmZpeGVkXG4gICAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzY29wZWQtZWxlbWVudCwgJHNjb3BlZC1lbGVtZW50LCBcIjpob3N0LWNvbnRleHQoI3skYWRkSG9zdFNlbGVjdG9yfSkjeyRzY29wZWQtZWxlbWVudH1cIik7XG4gICAgICAgICAgfSBAZWxzZSB7XG4gICAgICAgICAgICAvLyAuZml4ZWQgLT4gOmhvc3QoLmZpeGVkOmRpcihydGwpKVxuICAgICAgICAgICAgJHNjb3BlZC1lbGVtZW50OiBzdHItcmVwbGFjZSgkc2NvcGVkLWVsZW1lbnQsICRzY29wZWQtZWxlbWVudCwgXCI6aG9zdCgjeyRzY29wZWQtZWxlbWVudH0jeyRhZGRIb3N0U2VsZWN0b3J9KVwiKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0KC5maXhlZClcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pLmZpeGVkXG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCI6aG9zdCguZml4ZWQpXCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCguZml4ZWQ6ZGlyKHJ0bCkpXG4gICAgICAgICAgJG5ldy1lbGVtZW50OiBsaXN0LmFwcGVuZCgkbmV3LWVsZW1lbnQsICRzY29wZWQtZWxlbWVudCwgc3BhY2UpO1xuICAgICAgICB9IEBlbHNlIHtcbiAgICAgICAgICAvLyBBZGQgYmFjayBhbnkgc2VsZWN0b3JzIHRoYXQgZm9sbG93ZWQgdGhlIGhvc3RcbiAgICAgICAgICAvLyBhZnRlciB0cmFuc2Zvcm1pbmcgdGhlIGZpcnN0IHNlbGVjdG9yOlxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3QoLmZpeGVkKSA6OnNsb3R0ZWQoaW9uLWljb24pXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKTpob3N0KC5maXhlZCkgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSkuZml4ZWQgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3QoLmZpeGVkKSA6OnNsb3R0ZWQoaW9uLWljb24pXCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCguZml4ZWQ6ZGlyKHJ0bCkpIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAkbmV3LWVsZW1lbnQ6IGxpc3QuYXBwZW5kKCRuZXctZWxlbWVudCwgJGVsZW1lbnQsIHNwYWNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsICRuZXctZWxlbWVudCwgY29tbWEpO1xuICAgIC8vIElmIHRoZSBzZWxlY3RvciBjb250YWlucyA6aG9zdCB3aXRob3V0IGEgcGFyYW50aGVzZXNcbiAgICAvLyBpdCBtZWFucyBpdCBpcyB0YXJnZXRpbmcganVzdCB0aGUgaG9zdFxuICAgIC8vIGVsZW1lbnQgc28gd2UgY2FuIGNoYW5nZSBpdCB0byBsb29rIGZvciBob3N0LWNvbnRleHRcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0XCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKVxuICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3RcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgLy8gLS0+IDpob3N0KDpkaXIocnRsKSlcbiAgICB9IEBlbHNlIGlmIHN0ci1jb250YWlucygkc2VsZWN0b3IsIFwiOmhvc3RcIikge1xuICAgICAgJG5ldy1lbGVtZW50OiAoKTtcbiAgICAgICRlbGVtZW50czogc3RyLXNwbGl0KCRzZWxlY3RvciwgXCIgXCIpO1xuXG4gICAgICBAZWFjaCAkZWxlbWVudCBpbiAkZWxlbWVudHMge1xuICAgICAgICBAaWYgc3RyLWNvbnRhaW5zKCRlbGVtZW50LCBcIjpob3N0XCIpIHtcbiAgICAgICAgICAkdXBkYXRlZC1lbGVtZW50OiAnJztcblxuICAgICAgICAgIC8vIFJlcGxhY2UgdGhlIDpob3N0IHdpdGggdGhlIGFkZEhvc3RTZWxlY3RvcjpcbiAgICAgICAgICBAaWYgJHVzZUhvc3RDb250ZXh0IHtcbiAgICAgICAgICAgIC8vIDpob3N0IC0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKVxuICAgICAgICAgICAgJHVwZGF0ZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJGVsZW1lbnQsIFwiOmhvc3RcIiwgXCI6aG9zdC1jb250ZXh0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pXCIpO1xuICAgICAgICAgIH0gQGVsc2Uge1xuICAgICAgICAgICAgLy8gOmhvc3QgLT4gOmhvc3QoOmRpcihydGwpKVxuICAgICAgICAgICAgJHVwZGF0ZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJGVsZW1lbnQsIFwiOmhvc3RcIiwgXCI6aG9zdCgjeyRhZGRIb3N0U2VsZWN0b3J9KVwiKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBBZGQgdGhlIGZpbmFsIHNlbGVjdG9yIGFmdGVyIGFsbCB0cmFuc2Zvcm1hdGlvbnM6XG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdFwiLCBcIltkaXI9cnRsXVwiKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSlcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0XCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCg6ZGlyKHJ0bCkpXG4gICAgICAgICAgJG5ldy1lbGVtZW50OiBsaXN0LmFwcGVuZCgkbmV3LWVsZW1lbnQsICR1cGRhdGVkLWVsZW1lbnQsIHNwYWNlKTtcbiAgICAgICAgfSBAZWxzZSB7XG4gICAgICAgICAgLy8gQWRkIGJhY2sgYW55IHNlbGVjdG9ycyB0aGF0IGZvbGxvd2VkIHRoZSBob3N0XG4gICAgICAgICAgLy8gYWZ0ZXIgdHJhbnNmb3JtaW5nIHRoZSBmaXJzdCBzZWxlY3RvcjpcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0IDo6c2xvdHRlZChpb24taWNvbilcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0IDo6c2xvdHRlZChpb24taWNvbilcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgICAgICAgLy8gLS0+IDpob3N0KDpkaXIocnRsKSkgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgICRuZXctZWxlbWVudDogbGlzdC5hcHBlbmQoJG5ldy1lbGVtZW50LCAkZWxlbWVudCwgc3BhY2UpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgJG5ldy1lbGVtZW50LCBjb21tYSk7XG4gICAgLy8gSWYgdGhlIHNlbGVjdG9yIGRvZXMgbm90IGNvbnRhaW4gaG9zdCBhdCBhbGwgaXQgaXMgZWl0aGVyIGEgc2hhZG93XG4gICAgLy8gb3Igbm9ybWFsIGVsZW1lbnQgc28gbGlzdC5hcHBlbmQgYm90aCB0aGUgYWRkSG9zdFNlbGVjdG9yIGFuZCBob3N0LWNvbnRleHRcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcImlvbi1jb21wb25lbnRcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pIGlvbi1jb21wb25lbnRcbiAgICAvLyAtLT4gW2Rpcj1ydGxdIGlvbi1jb21wb25lbnRcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcImlvbi1jb21wb25lbnRcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgLy8gLS0+IGlvbi1jb21wb25lbnQ6ZGlyKHJ0bClcbiAgICB9IEBlbHNlIHtcbiAgICAgIEBpZiAoJHVzZUhvc3RDb250ZXh0KSB7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgXCI6aG9zdC1jb250ZXh0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pICN7JHNlbGVjdG9yfVwiLCBjb21tYSk7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgXCIjeyRhZGRIb3N0U2VsZWN0b3J9ICN7JHNlbGVjdG9yfVwiLCBjb21tYSk7XG4gICAgICB9IEBlbHNlIHtcbiAgICAgICAgJGxpc3Q6IGxpc3QuYXBwZW5kKCRsaXN0LCBcIiN7JHNlbGVjdG9yfSN7JGFkZEhvc3RTZWxlY3Rvcn1cIiwgY29tbWEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIEByZXR1cm4gJGxpc3Q7XG59XG4iLCJAdXNlIFwic2Fzczpjb2xvclwiO1xuQHVzZSBcInNhc3M6bWFwXCI7XG5cbi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgY29sb3IgZnVuY3Rpb25zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy90aGVtZXMvaW9uaWMuZnVuY3Rpb25zLmNvbG9yLnNjc3NcbiAqL1xuXG4vLyBHZXRzIHRoZSBhY3RpdmUgY29sb3IncyBjc3MgdmFyaWFibGUgZnJvbSBhIHZhcmlhdGlvbi4gQWxwaGEgaXMgb3B0aW9uYWwuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuLy8gRXhhbXBsZSB1c2FnZTpcbi8vIGN1cnJlbnQtY29sb3IoYmFzZSkgPT4gdmFyKC0taW9uLWNvbG9yLWJhc2UpXG4vLyBjdXJyZW50LWNvbG9yKGNvbnRyYXN0LCAwLjEpID0+IHJnYmEodmFyKC0taW9uLWNvbG9yLWNvbnRyYXN0LXJnYiksIDAuMSlcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gY3VycmVudC1jb2xvcigkdmFyaWF0aW9uLCAkYWxwaGE6IG51bGwpIHtcbiAgQGlmICRhbHBoYSA9PSBudWxsIHtcbiAgICBAcmV0dXJuIHZhcigtLWlvbi1jb2xvci0jeyR2YXJpYXRpb259KTtcbiAgfSBAZWxzZSB7XG4gICAgQHJldHVybiByZ2JhKHZhcigtLWlvbi1jb2xvci0jeyR2YXJpYXRpb259LXJnYiksICN7JGFscGhhfSk7XG4gIH1cbn1cblxuLy8gR2V0cyB0aGUgc3BlY2lmaWMgY29sb3IncyBjc3MgdmFyaWFibGUgZnJvbSB0aGUgbmFtZSBhbmQgdmFyaWF0aW9uLiBBbHBoYS9yZ2IgYXJlIG9wdGlvbmFsLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIEV4YW1wbGUgdXNhZ2U6XG4vLyBpb24tY29sb3IocHJpbWFyeSwgYmFzZSkgPT4gdmFyKC0taW9uLWNvbG9yLXByaW1hcnksICMzODgwZmYpXG4vLyBpb24tY29sb3Ioc2Vjb25kYXJ5LCBjb250cmFzdCkgPT4gdmFyKC0taW9uLWNvbG9yLXNlY29uZGFyeS1jb250cmFzdClcbi8vIGlvbi1jb2xvcihwcmltYXJ5LCBiYXNlLCAwLjUpID0+IHJnYmEodmFyKC0taW9uLWNvbG9yLXByaW1hcnktcmdiLCA1NiwgMTI4LCAyNTUpLCAwLjUpXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGlvbi1jb2xvcigkbmFtZSwgJHZhcmlhdGlvbiwgJGFscGhhOiBudWxsLCAkcmdiOiBudWxsKSB7XG4gICR2YWx1ZXM6IG1hcC5nZXQoJGNvbG9ycywgJG5hbWUpO1xuICAkdmFsdWU6IG1hcC5nZXQoJHZhbHVlcywgJHZhcmlhdGlvbik7XG4gICR2YXJpYWJsZTogLS1pb24tY29sb3ItI3skbmFtZX0tI3skdmFyaWF0aW9ufTtcblxuICBAaWYgKCR2YXJpYXRpb24gPT0gYmFzZSkge1xuICAgICR2YXJpYWJsZTogLS1pb24tY29sb3ItI3skbmFtZX07XG4gIH1cblxuICBAaWYgKCRhbHBoYSkge1xuICAgICR2YWx1ZTogY29sb3ItdG8tcmdiLWxpc3QoJHZhbHVlKTtcbiAgICBAcmV0dXJuIHJnYmEodmFyKCN7JHZhcmlhYmxlfS1yZ2IsICR2YWx1ZSksICRhbHBoYSk7XG4gIH1cbiAgQGlmICgkcmdiKSB7XG4gICAgJHZhbHVlOiBjb2xvci10by1yZ2ItbGlzdCgkdmFsdWUpO1xuICAgICR2YXJpYWJsZTogI3skdmFyaWFibGV9LXJnYjtcbiAgfVxuXG4gIEByZXR1cm4gdmFyKCN7JHZhcmlhYmxlfSwgJHZhbHVlKTtcbn1cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIGJsYWNrIHRvIGNyZWF0ZSBpdHMgc2hhZGUuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGdldC1jb2xvci1zaGFkZSgkY29sb3IpIHtcbiAgQHJldHVybiBjb2xvci5taXgoIzAwMCwgJGNvbG9yLCAxMiUpO1xufVxuXG4vLyBNaXhlcyBhIGNvbG9yIHdpdGggd2hpdGUgdG8gY3JlYXRlIGl0cyB0aW50LlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBnZXQtY29sb3ItdGludCgkY29sb3IpIHtcbiAgQHJldHVybiBjb2xvci5taXgoI2ZmZiwgJGNvbG9yLCAxMCUpO1xufVxuXG4vLyBDb252ZXJ0cyBhIGNvbG9yIHRvIGEgY29tbWEgc2VwYXJhdGVkIHJnYi5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gY29sb3ItdG8tcmdiLWxpc3QoJGNvbG9yKSB7XG4gICRyOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJyZWRcIik7XG4gICRnOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJncmVlblwiKTtcbiAgJGI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImJsdWVcIik7XG4gIEByZXR1cm4gI3skcn0sI3skZ30sI3skYn07XG59XG4iLCIvKipcbiAqIEltcG9ydGVkIGlvbmljIGNvbG9yIGZ1bmN0aW9ucyBmb3IgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogRXh0cmFjdGVkIGZyb21cbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9pb25pYy10ZWFtL2lvbmljLWZyYW1ld29yay9ibG9iL21haW4vY29yZS9zcmMvdGhlbWVzL2lvbmljLmZ1bmN0aW9ucy5mb250LnNjc3NcbiAqL1xuXG5AdXNlIFwic2FzczptYXRoXCI7XG5cbiRiYXNlbGluZVNpemU6IDE2cHggIWRlZmF1bHQ7XG4kYmFzZWxpbmVVbml0OiAxcmVtICFkZWZhdWx0O1xuXG4vKipcbiAqIENvbnZlcnQgYSBmb250IHNpemUgdG8gYSBkeW5hbWljIGZvbnQgc2l6ZS5cbiAqIEZvbnRzIHRoYXQgcGFydGljaXBhdGUgaW4gRHluYW1pYyBUeXBlIHNob3VsZCB1c2VcbiAqIGR5bmFtaWMgZm9udCBzaXplcy5cbiAqIEBwYXJhbSBzaXplIC0gVGhlIGluaXRpYWwgZm9udCBzaXplIGluY2x1ZGluZyB0aGUgdW5pdCAoaS5lLiBweCBvciBwdClcbiAqIEBwYXJhbSB1bml0IChvcHRpb25hbCkgLSBUaGUgdW5pdCB0byBjb252ZXJ0IHRvLiBVc2UgdGhpcyBpZiB5b3Ugd2FudCB0b1xuICogY29udmVydCB0byBhIHVuaXQgb3RoZXIgdGhhbiAkYmFzZWxpbmVVbml0LlxuICovXG5AZnVuY3Rpb24gZHluYW1pYy1mb250KCRzaXplLCAkdW5pdDogJGJhc2VsaW5lVW5pdCkge1xuICBAcmV0dXJuIChtYXRoLmRpdigkc2l6ZSwgJGJhc2VsaW5lU2l6ZSkpICogJHVuaXQ7XG59XG5cbi8qKlxuICogQ29udmVydCBhIGZvbnQgc2l6ZSB0byBhIGR5bmFtaWMgZm9udCBzaXplIGJ1dCBpbXBvc2VcbiAqIGEgbWF4aW11bSBmb250IHNpemUuXG4gKiBAcGFyYW0gc2l6ZSAtIFRoZSBpbml0aWFsIGZvbnQgc2l6ZSBpbmNsdWRpbmcgdGhlIHVuaXQgKGkuZS4gcHggb3IgcHQpXG4gKiBAcGFyYW0gbWF4U2NhbGUgLSBUaGUgbWF4aW11bSBzY2FsZSBvZiB0aGUgZm9udCAoaS5lLiAyLjUgZm9yIGEgbWF4aW11bSAyNTAlIHNjYWxlKS5cbiAqIEBwYXJhbSB1bml0IChvcHRpb25hbCkgLSBUaGUgdW5pdCB0byBjb252ZXJ0IHRoZSBpbml0aWFsIGZvbnQgc2l6ZSB0by4gVXNlIHRoaXMgaWYgeW91IHdhbnQgdG9cbiAqIGNvbnZlcnQgdG8gYSB1bml0IG90aGVyIHRoYW4gJGJhc2VsaW5lVW5pdC5cbiAqL1xuQGZ1bmN0aW9uIGR5bmFtaWMtZm9udC1tYXgoJHNpemUsICRtYXhTY2FsZSwgJHVuaXQ6ICRiYXNlbGluZVVuaXQpIHtcbiAgJGJhc2VTY2FsZTogZHluYW1pYy1mb250KCRzaXplLCAkdW5pdCk7XG4gICRtYXhTY2FsZTogJHNpemUgKiAkbWF4U2NhbGU7XG5cbiAgQHJldHVybiBtaW4oJGJhc2VTY2FsZSwgJG1heFNjYWxlKTtcbn1cblxuLyoqXG4gKiBDb252ZXJ0IGEgZm9udCBzaXplIHRvIGEgZHluYW1pYyBmb250IHNpemUgYnV0IGltcG9zZVxuICogYSBtaW5pbXVtIGZvbnQgc2l6ZS5cbiAqIEBwYXJhbSBzaXplIC0gVGhlIGluaXRpYWwgZm9udCBzaXplIGluY2x1ZGluZyB0aGUgdW5pdCAoaS5lLiBweCBvciBwdClcbiAqIEBwYXJhbSBtaW5TY2FsZSAtIFRoZSBtaW5pbXVtIHNjYWxlIG9mIHRoZSBmb250IChpLmUuIDAuOCBmb3IgYSBtaW5pbXVtIDgwJSBzY2FsZSkuXG4gKiBAcGFyYW0gdW5pdCAob3B0aW9uYWwpIC0gVGhlIHVuaXQgdG8gY29udmVydCB0aGUgaW5pdGlhbCBmb250IHNpemUgdG8uIFVzZSB0aGlzIGlmIHlvdSB3YW50IHRvXG4gKiBjb252ZXJ0IHRvIGEgdW5pdCBvdGhlciB0aGFuICRiYXNlbGluZVVuaXQuXG4gKi9cbkBmdW5jdGlvbiBkeW5hbWljLWZvbnQtbWluKCRtaW5TY2FsZSwgJHNpemUsICR1bml0OiAkYmFzZWxpbmVVbml0KSB7XG4gICRiYXNlU2NhbGU6IGR5bmFtaWMtZm9udCgkc2l6ZSwgJHVuaXQpO1xuICAkbWluU2NhbGU6ICRzaXplICogJG1pblNjYWxlO1xuXG4gIEByZXR1cm4gbWF4KCRtaW5TY2FsZSwgJGJhc2VTY2FsZSk7XG59XG5cbi8qKlxuICogQ29udmVydCBhIGZvbnQgc2l6ZSB0byBhIGR5bmFtaWMgZm9udCBzaXplIGJ1dCBpbXBvc2VcbiAqIG1heGltdW0gYW5kIG1pbmltdW0gZm9udCBzaXplcy5cbiAqIEBwYXJhbSBzaXplIC0gVGhlIGluaXRpYWwgZm9udCBzaXplIGluY2x1ZGluZyB0aGUgdW5pdCAoaS5lLiBweCBvciBwdClcbiAqIEBwYXJhbSBtaW5TY2FsZSAtIFRoZSBtaW5pbXVtIHNjYWxlIG9mIHRoZSBmb250IChpLmUuIDAuOCBmb3IgYSBtaW5pbXVtIDgwJSBzY2FsZSkuXG4gKiBAcGFyYW0gbWF4U2NhbGUgLSBUaGUgbWF4aW11bSBzY2FsZSBvZiB0aGUgZm9udCAoaS5lLiAyLjUgZm9yIGEgbWF4aW11bSAyNTAlIHNjYWxlKS5cbiAqIEBwYXJhbSB1bml0IChvcHRpb25hbCkgLSBUaGUgdW5pdCB0byBjb252ZXJ0IHRoZSBpbml0aWFsIGZvbnQgc2l6ZSB0by4gVXNlIHRoaXMgaWYgeW91IHdhbnQgdG9cbiAqIGNvbnZlcnQgdG8gYSB1bml0IG90aGVyIHRoYW4gJGJhc2VsaW5lVW5pdC5cbiAqL1xuQGZ1bmN0aW9uIGR5bmFtaWMtZm9udC1jbGFtcCgkbWluU2NhbGUsICRiYXNlU2l6ZSwgJG1heFNjYWxlLCAkdW5pdDogJGJhc2VsaW5lVW5pdCkge1xuICAkYmFzZVNjYWxlOiBkeW5hbWljLWZvbnQoJGJhc2VTaXplLCAkdW5pdCk7XG4gICRtYXhTY2FsZTogJGJhc2VTaXplICogJG1heFNjYWxlO1xuICAkbWluU2NhbGU6ICRiYXNlU2l6ZSAqICRtaW5TY2FsZTtcblxuICBAcmV0dXJuIGNsYW1wKCRtaW5TY2FsZSwgJGJhc2VTY2FsZSwgJG1heFNjYWxlKTtcbn1cbiIsIkB1c2UgXCJzYXNzOmxpc3RcIjtcbkB1c2UgXCJzYXNzOm1hcFwiO1xuQHVzZSBcInNhc3M6c3RyaW5nXCI7XG5cbi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgbWl4aW5zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy90aGVtZXMvaW9uaWMubWl4aW5zLnNjc3NcbiAqL1xuXG4vKipcbiAqIEEgaGV1cmlzdGljIHRoYXQgYXBwbGllcyBDU1MgdG8gdGFibGV0XG4gKiB2aWV3cG9ydHMuXG4gKlxuICogVXNhZ2U6XG4gKiBAaW5jbHVkZSB0YWJsZXQtdmlld3BvcnQoKSB7XG4gKiAgIDpob3N0IHtcbiAqICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBncmVlbjtcbiAqICAgfVxuICogfVxuICovXG4gQG1peGluIHRhYmxldC12aWV3cG9ydCgpIHtcbiAgQG1lZGlhIHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY4cHgpIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG4vKipcbiAqIEEgaGV1cmlzdGljIHRoYXQgYXBwbGllcyBDU1MgdG8gbW9iaWxlXG4gKiB2aWV3cG9ydHMgKGkuZS4gcGhvbmVzLCBub3QgdGFibGV0cykuXG4gKlxuICogVXNhZ2U6XG4gKiBAaW5jbHVkZSBtb2JpbGUtdmlld3BvcnQoKSB7XG4gKiAgIDpob3N0IHtcbiAqICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBibHVlO1xuICogICB9XG4gKiB9XG4gKi9cbkBtaXhpbiBtb2JpbGUtdmlld3BvcnQoKSB7XG4gIEBtZWRpYSBzY3JlZW4gYW5kIChtYXgtd2lkdGg6IDc2N3B4KSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuQG1peGluIGlucHV0LWNvdmVyKCkge1xuICBAaW5jbHVkZSBwb3NpdGlvbigwLCBudWxsLCBudWxsLCAwKTtcbiAgQGluY2x1ZGUgbWFyZ2luKDApO1xuXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcblxuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xuXG4gIGJvcmRlcjogMDtcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gIGN1cnNvcjogcG9pbnRlcjtcblxuICBhcHBlYXJhbmNlOiBub25lO1xuICBvdXRsaW5lOiBub25lO1xuXG4gICY6Oi1tb3otZm9jdXMtaW5uZXIge1xuICAgIGJvcmRlcjogMDtcbiAgfVxufVxuXG5AbWl4aW4gdmlzdWFsbHktaGlkZGVuKCkge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG5cbiAgdG9wOiAwO1xuICBsZWZ0OiAwO1xuICByaWdodDogMDtcbiAgYm90dG9tOiAwO1xuXG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG5cbiAgbWFyZ2luOiAwO1xuICBwYWRkaW5nOiAwO1xuXG4gIGJvcmRlcjogMDtcbiAgb3V0bGluZTogMDtcbiAgY2xpcDogcmVjdCgwIDAgMCAwKTtcblxuICBvcGFjaXR5OiAwO1xuICBvdmVyZmxvdzogaGlkZGVuO1xuXG4gIC13ZWJraXQtYXBwZWFyYW5jZTogbm9uZTtcbiAgLW1vei1hcHBlYXJhbmNlOiBub25lO1xufVxuXG5AbWl4aW4gdGV4dC1pbmhlcml0KCkge1xuICBmb250LWZhbWlseTogaW5oZXJpdDtcbiAgZm9udC1zaXplOiBpbmhlcml0O1xuICBmb250LXN0eWxlOiBpbmhlcml0O1xuICBmb250LXdlaWdodDogaW5oZXJpdDtcbiAgbGV0dGVyLXNwYWNpbmc6IGluaGVyaXQ7XG4gIHRleHQtZGVjb3JhdGlvbjogaW5oZXJpdDtcbiAgdGV4dC1pbmRlbnQ6IGluaGVyaXQ7XG4gIHRleHQtb3ZlcmZsb3c6IGluaGVyaXQ7XG4gIHRleHQtdHJhbnNmb3JtOiBpbmhlcml0O1xuICB0ZXh0LWFsaWduOiBpbmhlcml0O1xuICB3aGl0ZS1zcGFjZTogaW5oZXJpdDtcbiAgY29sb3I6IGluaGVyaXQ7XG59XG5cbkBtaXhpbiBidXR0b24tc3RhdGUoKSB7XG4gIEBpbmNsdWRlIHBvc2l0aW9uKDAsIDAsIDAsIDApO1xuXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcblxuICBjb250ZW50OiBcIlwiO1xuXG4gIG9wYWNpdHk6IDA7XG59XG5cbi8vIEZvbnQgc21vb3RoaW5nXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AbWl4aW4gZm9udC1zbW9vdGhpbmcoKSB7XG4gIC1tb3otb3N4LWZvbnQtc21vb3RoaW5nOiBncmF5c2NhbGU7XG4gIC13ZWJraXQtZm9udC1zbW9vdGhpbmc6IGFudGlhbGlhc2VkO1xufVxuXG4vLyBHZXQgdGhlIGtleSBmcm9tIGEgbWFwIGJhc2VkIG9uIHRoZSBpbmRleFxuQGZ1bmN0aW9uIGluZGV4LXRvLWtleSgkbWFwLCAkaW5kZXgpIHtcbiAgJGtleXM6IG1hcC5rZXlzKCRtYXApO1xuXG4gIEByZXR1cm4gbGlzdC5udGgoJGtleXMsICRpbmRleCk7XG59XG5cblxuLy8gQnJlYWtwb2ludCBNaXhpbnNcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4vLyBCcmVha3BvaW50IHZpZXdwb3J0IHNpemVzIGFuZCBtZWRpYSBxdWVyaWVzLlxuLy9cbi8vIEJyZWFrcG9pbnRzIGFyZSBkZWZpbmVkIGFzIGEgbWFwIG9mIChuYW1lOiBtaW5pbXVtIHdpZHRoKSwgb3JkZXIgZnJvbSBzbWFsbCB0byBsYXJnZTpcbi8vXG4vLyAgICAoeHM6IDAsIHNtOiA1NzZweCwgbWQ6IDc2OHB4LCBsZzogOTkycHgsIHhsOiAxMjAwcHgpXG4vL1xuLy8gVGhlIG1hcCBkZWZpbmVkIGluIHRoZSBgJHNjcmVlbi1icmVha3BvaW50c2AgZ2xvYmFsIHZhcmlhYmxlIGlzIHVzZWQgYXMgdGhlIGAkYnJlYWtwb2ludHNgIGFyZ3VtZW50IGJ5IGRlZmF1bHQuXG5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4vLyBNaW5pbXVtIGJyZWFrcG9pbnQgd2lkdGguIE51bGwgZm9yIHRoZSBzbWFsbGVzdCAoZmlyc3QpIGJyZWFrcG9pbnQuXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1taW4oc20sICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICA1NzZweFxuQGZ1bmN0aW9uIGJyZWFrcG9pbnQtbWluKCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgJG1pbjogbWFwLmdldCgkYnJlYWtwb2ludHMsICRuYW1lKTtcblxuICBAcmV0dXJuIGlmKCRuYW1lICE9IGluZGV4LXRvLWtleSgkYnJlYWtwb2ludHMsIDEpLCAkbWluLCBudWxsKTtcbn1cblxuLy8gUmV0dXJucyBhIGJsYW5rIHN0cmluZyBpZiBzbWFsbGVzdCBicmVha3BvaW50LCBvdGhlcndpc2UgcmV0dXJucyB0aGUgbmFtZSB3aXRoIGEgZGFzaCBpbmZyb250LlxuLy8gVXNlZnVsIGZvciBtYWtpbmcgcmVzcG9uc2l2ZSB1dGlsaXRpZXMuXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1pbmZpeCh4cywgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIFwiXCIgIChSZXR1cm5zIGEgYmxhbmsgc3RyaW5nKVxuLy8gICAgPj4gYnJlYWtwb2ludC1pbmZpeChzbSwgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIFwiLXNtXCJcbkBmdW5jdGlvbiBicmVha3BvaW50LWluZml4KCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgQHJldHVybiBpZihicmVha3BvaW50LW1pbigkbmFtZSwgJGJyZWFrcG9pbnRzKSA9PSBudWxsLCBcIlwiLCBcIi0jeyRuYW1lfVwiKTtcbn1cblxuLy8gTWVkaWEgb2YgYXQgbGVhc3QgdGhlIG1pbmltdW0gYnJlYWtwb2ludCB3aWR0aC4gTm8gcXVlcnkgZm9yIHRoZSBzbWFsbGVzdCBicmVha3BvaW50LlxuLy8gTWFrZXMgdGhlIEBjb250ZW50IGFwcGx5IHRvIHRoZSBnaXZlbiBicmVha3BvaW50IGFuZCB3aWRlci5cbkBtaXhpbiBtZWRpYS1icmVha3BvaW50LXVwKCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgJG1pbjogYnJlYWtwb2ludC1taW4oJG5hbWUsICRicmVha3BvaW50cyk7XG4gIEBpZiAkbWluIHtcbiAgICBAbWVkaWEgKG1pbi13aWR0aDogJG1pbikge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG4vLyBOYW1lIG9mIHRoZSBuZXh0IGJyZWFrcG9pbnQsIG9yIG51bGwgZm9yIHRoZSBsYXN0IGJyZWFrcG9pbnQuXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1uZXh0KHNtKVxuLy8gICAgbWRcbi8vICAgID4+IGJyZWFrcG9pbnQtbmV4dChzbSwgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIG1kXG4vLyAgICA+PiBicmVha3BvaW50LW5leHQoc20sICRicmVha3BvaW50LW5hbWVzOiAoeHMgc20gbWQgbGcgeGwpKVxuLy8gICAgbWRcbkBmdW5jdGlvbiBicmVha3BvaW50LW5leHQoJG5hbWUsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cywgJGJyZWFrcG9pbnQtbmFtZXM6IG1hcC5rZXlzKCRicmVha3BvaW50cykpIHtcbiAgJG46IGluZGV4KCRicmVha3BvaW50LW5hbWVzLCAkbmFtZSk7XG4gIEByZXR1cm4gaWYoJG4gPCBsaXN0Lmxlbmd0aCgkYnJlYWtwb2ludC1uYW1lcyksIGxpc3QubnRoKCRicmVha3BvaW50LW5hbWVzLCAkbiArIDEpLCBudWxsKTtcbn1cblxuLy8gTWF4aW11bSBicmVha3BvaW50IHdpZHRoLiBOdWxsIGZvciB0aGUgc21hbGxlc3QgKGZpcnN0KSBicmVha3BvaW50LlxuLy8gVGhlIG1heGltdW0gdmFsdWUgaXMgcmVkdWNlZCBieSAwLjAycHggdG8gd29yayBhcm91bmQgdGhlIGxpbWl0YXRpb25zIG9mXG4vLyBgbWluLWAgYW5kIGBtYXgtYCBwcmVmaXhlcyBhbmQgdmlld3BvcnRzIHdpdGggZnJhY3Rpb25hbCB3aWR0aHMuXG4vL1xuLy8gU2VlIGh0dHBzOi8vd3d3LnczLm9yZy9UUi9tZWRpYXF1ZXJpZXMtNC8jbXEtbWluLW1heFxuLy8gVXNlcyAwLjAycHggcmF0aGVyIHRoYW4gMC4wMXB4IHRvIHdvcmsgYXJvdW5kIGEgY3VycmVudCByb3VuZGluZyBidWcgaW4gU2FmYXJpLlx0Ly8gVXNlcyAwLjAycHggcmF0aGVyIHRoYW4gMC4wMXB4IHRvIHdvcmsgYXJvdW5kIGEgY3VycmVudCByb3VuZGluZyBidWcgaW4gU2FmYXJpLlxuLy8gU2VlIGh0dHBzOi8vYnVncy53ZWJraXQub3JnL3Nob3dfYnVnLmNnaT9pZD0xNzgyNjFcdC8vIFNlZSBodHRwczovL2J1Z3Mud2Via2l0Lm9yZy9zaG93X2J1Zy5jZ2k/aWQ9MTc4MjYxXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1tYXgobWQsICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICA3NjcuOThweFxuQGZ1bmN0aW9uIGJyZWFrcG9pbnQtbWF4KCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgJG1heDogbWFwLmdldCgkYnJlYWtwb2ludHMsICRuYW1lKTtcbiAgQHJldHVybiBpZigkbWF4IGFuZCAkbWF4ID4gMCwgJG1heCAtIC4wMiwgbnVsbCk7XG59XG5cbi8vIE1lZGlhIG9mIGF0IG1vc3QgdGhlIG1heGltdW0gYnJlYWtwb2ludCB3aWR0aC4gTm8gcXVlcnkgZm9yIHRoZSBsYXJnZXN0IGJyZWFrcG9pbnQuXG4vLyBNYWtlcyB0aGUgQGNvbnRlbnQgYXBwbHkgdG8gdGhlIGdpdmVuIGJyZWFrcG9pbnQgYW5kIG5hcnJvd2VyLlxuQG1peGluIG1lZGlhLWJyZWFrcG9pbnQtZG93bigkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gICRtYXg6IGJyZWFrcG9pbnQtbWF4KCRuYW1lLCAkYnJlYWtwb2ludHMpO1xuICBAaWYgJG1heCB7XG4gICAgQG1lZGlhIChtYXgtd2lkdGg6ICRtYXgpIHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuXG4vLyBUZXh0IERpcmVjdGlvbiAtIGx0ciAvIHJ0bFxuLy9cbi8vIENTUyBkZWZhdWx0cyB0byB1c2UgdGhlIGx0ciBjc3MsIGFuZCBhZGRzIFtkaXI9cnRsXSBzZWxlY3RvcnNcbi8vIHRvIG92ZXJyaWRlIGx0ciBkZWZhdWx0cy5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQG1peGluIG11bHRpLWRpcigpIHtcbiAgQGNvbnRlbnQ7XG5cbiAgLy8gJHJvb3Q6ICN7Jn07XG4gIC8vIEBhdC1yb290IFtkaXJdIHtcbiAgLy8gICAjeyRyb290fSB7XG4gIC8vICAgICBAY29udGVudDtcbiAgLy8gICB9XG4gIC8vIH1cbn1cblxuQG1peGluIHJ0bCgpIHtcbiAgJHJvb3Q6ICN7Jn07XG5cbiAgJHJvb3RTcGxpdDogc3RyLXNwbGl0KCRyb290LCBcIixcIik7XG4gICRzZWxlY3RvcnM6ICN7YWRkLXJvb3Qtc2VsZWN0b3IoJHJvb3QsIFwiW2Rpcj1ydGxdXCIpfTtcbiAgJHNlbGVjdG9yc1NwbGl0OiBzdHItc3BsaXQoJHNlbGVjdG9ycywgXCIsXCIpO1xuXG4gICRob3N0Q29udGV4dFNlbGVjdG9yczogKCk7XG4gICRyZXN0U2VsZWN0b3JzOiAoKTtcbiAgJGRpclNlbGVjdG9yczogKCk7XG5cbiAgLy8gU2VsZWN0b3JzIG11c3QgYmUgc3BsaXQgaW50byBpbmRpdmlkdWFsIHNlbGVjdG9ycyBpbiBjYXNlIHRoZSBicm93c2VyXG4gIC8vIGRvZXNuJ3Qgc3VwcG9ydCBhIHNwZWNpZmljIHNlbGVjdG9yLlxuICAvLyBGb3IgZXhhbXBsZSwgRmlyZWZveCBhbmQgU2FmYXJpIGRvZXNuJ3Qgc3VwcG9ydCBgOmhvc3QtY29udGV4dCgpYC5cbiAgLy8gSWYgYW4gaW52YWxpZCBzZWxlY3RvciBpcyB1c2VkLCB0aGVuIHRoZSBlbnRpcmUgZ3JvdXAgb2Ygc2VsZWN0b3JzXG4gIC8vIHdpbGwgYmUgaWdub3JlZC5cbiAgLy8gQGxpbmsgaHR0cHM6Ly93d3cudzMub3JnL1RSL3NlbGVjdG9ycy0zLyNncm91cGluZ1xuICBAZWFjaCAkc2VsZWN0b3IgaW4gJHNlbGVjdG9yc1NwbGl0IHtcbiAgICAvLyBHcm91cCB0aGUgc2VsZWN0b3JzIGJhY2sgaW50byBhIHNpbmdsZSBzZWxlY3RvciB0byBvcHRpbWl6ZSB0aGUgb3V0cHV0LlxuICAgIEBpZiBzdHJpbmcuaW5kZXgoJHNlbGVjdG9yLCBcIjpob3N0LWNvbnRleHRcIikge1xuICAgICAgJGhvc3RDb250ZXh0U2VsZWN0b3JzOiBsaXN0LmFwcGVuZCgkaG9zdENvbnRleHRTZWxlY3RvcnMsICRzZWxlY3RvciwgY29tbWEpO1xuICAgIH0gQGVsc2Uge1xuICAgICAgLy8gR3JvdXAgdGhlIHNlbGVjdG9ycyBiYWNrIGludG8gYSBzaW5nbGUgc2VsZWN0b3IgdG8gb3B0aW1pemUgdGhlIG91dHB1dC5cbiAgICAgICRyZXN0U2VsZWN0b3JzOiBsaXN0LmFwcGVuZCgkcmVzdFNlbGVjdG9ycywgJHNlbGVjdG9yLCBjb21tYSk7XG4gICAgfVxuICB9XG5cbiAgLy8gU3VwcG9ydGVkIGJ5IENocm9tZS5cbiAgQGlmIGxpc3QubGVuZ3RoKCRob3N0Q29udGV4dFNlbGVjdG9ycykgPiAwIHtcbiAgICBAYXQtcm9vdCAjeyRob3N0Q29udGV4dFNlbGVjdG9yc30ge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9XG5cbiAgLy8gU3VwcG9ydGVkIGJ5IGFsbCBicm93c2Vycy5cbiAgQGlmIGxpc3QubGVuZ3RoKCRyZXN0U2VsZWN0b3JzKSA+IDAge1xuICAgIEBhdC1yb290ICN7JHJlc3RTZWxlY3RvcnN9IHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfVxuXG4gIC8vIElmIGJyb3dzZXIgY2FuIHN1cHBvcnQgYDpkaXIoKWAsIHRoZW4gYWRkIHRoZSBgOmRpcigpYCBzZWxlY3RvcnMuXG4gIEBzdXBwb3J0cyBzZWxlY3Rvcig6ZGlyKHJ0bCkpIHtcbiAgICAvLyBBZGRpbmcgOmRpcigpIGluIGNhc2UgdGhlIGJyb3dzZXIgZG9lc24ndCBzdXBwb3J0IGA6aG9zdC1jb250ZXh0KClgIGFuZCBkb2VzIHN1cHBvcnQgYDpkaXIoKWAuXG4gICAgLy8gYDpob3N0LWNvbnRleHQoKWAgaXMgYWRkZWQ6XG4gICAgLy8gLSB0aHJvdWdoIHRoZSBgYWRkLXJvb3Qtc2VsZWN0b3IoKWAgZnVuY3Rpb24uXG4gICAgLy8gLSBmaXJzdCBzbyB0aGF0IGl0IHRha2VzIHByZWNlZGVuY2Ugb3ZlciBgOmRpcigpYC5cbiAgICAvLyBGb3IgZXhhbXBsZSxcbiAgICAvLyAtIEZpcmVmb3ggZG9lc24ndCBzdXBwb3J0IGA6aG9zdC1jb250ZXh0KClgLCBidXQgZG9lcyBzdXBwb3J0IGA6ZGlyKClgLlxuICAgIC8vIC0gU2FmYXJpIGRvZXNuJ3Qgc3VwcG9ydCBgOmhvc3QtY29udGV4dCgpYCwgYnV0IFNhZmFyaSAxNi40KyBzdXBwb3J0cyBgOmRpcigpYFxuICAgIC8vIEBsaW5rIGh0dHBzOi8vd2Via2l0Lm9yZy9ibG9nLzEzOTY2L3dlYmtpdC1mZWF0dXJlcy1pbi1zYWZhcmktMTYtNC9cbiAgICAvLyAtLSBIb3dldmVyLCB0aGVyZSBpcyBhIFdlYmtpdCBidWcgb24gdjE2IHRoYXQgcHJldmVudHMgYDpkaXIoKWAgZnJvbSB3b3JraW5nIHdoZW5cbiAgICAvLyAtLSB0aGUgYXBwIGRpcmVjdGlvbiBpcyBjaGFuZ2VkIGR5bmFtaWNhbGx5LiB2MTcrIHdvcmtzIGZpbmUuXG4gICAgLy8gLS0gQGxpbmsgaHR0cHM6Ly9idWdzLndlYmtpdC5vcmcvc2hvd19idWcuY2dpP2lkPTI1NzEzM1xuXG4gICAgLy8gU3VwcG9ydGVkIGJ5IEZpcmVmb3guXG4gICAgQGF0LXJvb3QgI3thZGQtcm9vdC1zZWxlY3Rvcigkcm9vdCwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpfSB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIGx0cigpIHtcbiAgQGNvbnRlbnQ7XG59XG5cblxuLy8gU1ZHIEJhY2tncm91bmQgSW1hZ2UgTWl4aW5cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3ZnXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gc3ZnLWJhY2tncm91bmQtaW1hZ2UoJHN2ZywgJGZsaXAtcnRsOiBmYWxzZSkge1xuICAkdXJsOiB1cmwtZW5jb2RlKCRzdmcpO1xuICAkdmlld0JveDogc3RyLXNwbGl0KHN0ci1leHRyYWN0KCRzdmcsIFwidmlld0JveD0nXCIsIFwiJ1wiKSwgXCIgXCIpO1xuXG4gIEBpZiAkZmxpcC1ydGwgIT0gdHJ1ZSBvciAkdmlld0JveCA9PSBudWxsIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoXCJkYXRhOmltYWdlL3N2Zyt4bWw7Y2hhcnNldD11dGYtOCwjeyR1cmx9XCIpO1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgJHRyYW5zZm9ybTogXCJ0cmFuc2Zvcm09J3RyYW5zbGF0ZSgje2xpc3QubnRoKCR2aWV3Qm94LCAzKX0sIDApIHNjYWxlKC0xLCAxKSdcIjtcbiAgICAkZmxpcHBlZC11cmw6ICRzdmc7XG4gICAgJGZsaXBwZWQtdXJsOiBzdHItcmVwbGFjZSgkZmxpcHBlZC11cmwsIFwiPHBhdGhcIiwgXCI8cGF0aCAjeyR0cmFuc2Zvcm19XCIpO1xuICAgICRmbGlwcGVkLXVybDogc3RyLXJlcGxhY2UoJGZsaXBwZWQtdXJsLCBcIjxsaW5lXCIsIFwiPGxpbmUgI3skdHJhbnNmb3JtfVwiKTtcbiAgICAkZmxpcHBlZC11cmw6IHN0ci1yZXBsYWNlKCRmbGlwcGVkLXVybCwgXCI8cG9seWdvblwiLCBcIjxwb2x5Z29uICN7JHRyYW5zZm9ybX1cIik7XG4gICAgJGZsaXBwZWQtdXJsOiB1cmwtZW5jb2RlKCRmbGlwcGVkLXVybCk7XG5cbiAgICBAaW5jbHVkZSBsdHIgKCkge1xuICAgICAgYmFja2dyb3VuZC1pbWFnZTogdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sO2NoYXJzZXQ9dXRmLTgsI3skdXJsfVwiKTtcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgYmFja2dyb3VuZC1pbWFnZTogdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sO2NoYXJzZXQ9dXRmLTgsI3skZmxpcHBlZC11cmx9XCIpO1xuICAgIH1cbiAgfVxufVxuXG4vLyBBZGQgcHJvcGVydHkgaG9yaXpvbnRhbFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwcm9wZXJ0eS1ob3Jpem9udGFsKCRwcm9wLCAkc3RhcnQsICRlbmQ6ICRzdGFydCkge1xuICBAaWYgJHN0YXJ0ID09IDAgYW5kICRlbmQgPT0gMCB7XG4gICAgI3skcHJvcH0tbGVmdDogJHN0YXJ0O1xuICAgICN7JHByb3B9LXJpZ2h0OiAkZW5kO1xuXG4gIH0gQGVsc2Uge1xuICAgIC13ZWJraXQtI3skcHJvcH0tc3RhcnQ6ICRzdGFydDtcbiAgICAjeyRwcm9wfS1pbmxpbmUtc3RhcnQ6ICRzdGFydDtcbiAgICAtd2Via2l0LSN7JHByb3B9LWVuZDogJGVuZDtcbiAgICAjeyRwcm9wfS1pbmxpbmUtZW5kOiAkZW5kO1xuICB9XG59XG5cbi8vIEFkZCBwcm9wZXJ0eSBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkcHJvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbVxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtib29sZWFufSAkY29udGVudCBpbmNsdWRlIGNvbnRlbnQgb3IgdXNlIGRlZmF1bHRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwcm9wZXJ0eSgkcHJvcCwgJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gICN7JHByb3B9LXRvcDogJHRvcDtcbiAgI3skcHJvcH0tYm90dG9tOiAkYm90dG9tO1xuICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKCRwcm9wLCAkc3RhcnQsICRlbmQpO1xufVxuXG4vLyBBZGQgcGFkZGluZyBob3Jpem9udGFsXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHBhZGRpbmctaG9yaXpvbnRhbCgkc3RhcnQsICRlbmQ6ICRzdGFydCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKHBhZGRpbmcsICRzdGFydCwgJGVuZCk7XG59XG5cbi8vIEFkZCBwYWRkaW5nIGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbVxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHBhZGRpbmcoJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5KHBhZGRpbmcsICR0b3AsICRlbmQsICRib3R0b20sICRzdGFydCk7XG59XG5cbi8vIEFkZCBtYXJnaW4gaG9yaXpvbnRhbFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBtYXJnaW4taG9yaXpvbnRhbCgkc3RhcnQsICRlbmQ6ICRzdGFydCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKG1hcmdpbiwgJHN0YXJ0LCAkZW5kKTtcbn1cblxuLy8gQWRkIG1hcmdpbiBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBtYXJnaW4oJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5KG1hcmdpbiwgJHRvcCwgJGVuZCwgJGJvdHRvbSwgJHN0YXJ0KTtcbn1cblxuLy8gQWRkIHBvc2l0aW9uIGhvcml6b250YWxcbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnQgLSBhbW91bnQgdG8gcG9zaXRpb24gc3RhcnRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kIC0gYW1vdW50IHRvIGxlZnQ6IDA7IGVuZFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHBvc2l0aW9uLWhvcml6b250YWwoJHN0YXJ0OiBudWxsLCAkZW5kOiBudWxsKSB7XG4gIEBpZiAkc3RhcnQgPT0gJGVuZCB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgbGVmdDogJHN0YXJ0O1xuICAgICAgcmlnaHQ6ICRlbmQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAYXQtcm9vdCB7XG4gICAgICBAc3VwcG9ydHMgKGluc2V0LWlubGluZS1zdGFydDogMCkge1xuICAgICAgICAmIHtcbiAgICAgICAgICBpbnNldC1pbmxpbmUtc3RhcnQ6ICRzdGFydDtcbiAgICAgICAgICBpbnNldC1pbmxpbmUtZW5kOiAkZW5kO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVE9ETyBGVy0zNzY2XG4gICAgQGF0LXJvb3Qge1xuICAgICAgQHN1cHBvcnRzIG5vdCAoaW5zZXQtaW5saW5lLXN0YXJ0OiAwKSB7XG4gICAgICAgICYge1xuICAgICAgICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgICAgICAgIGxlZnQ6ICRzdGFydDtcbiAgICAgICAgICAgIHJpZ2h0OiAkZW5kO1xuICAgICAgICAgIH1cbiAgICAgICAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICAgICAgICBsZWZ0OiB1bnNldDtcbiAgICAgICAgICAgIHJpZ2h0OiB1bnNldDtcblxuICAgICAgICAgICAgbGVmdDogJGVuZDtcbiAgICAgICAgICAgIHJpZ2h0OiAkc3RhcnQ7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbi8vIEFkZCBwb3NpdGlvbiBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwb3NpdGlvbigkdG9wOiBudWxsLCAkZW5kOiBudWxsLCAkYm90dG9tOiBudWxsLCAkc3RhcnQ6IG51bGwpIHtcbiAgdG9wOiAkdG9wO1xuICBib3R0b206ICRib3R0b207XG4gIEBpbmNsdWRlIHBvc2l0aW9uLWhvcml6b250YWwoJHN0YXJ0LCAkZW5kKTtcbn1cblxuLy8gQWRkIGJvcmRlciBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBib3JkZXIoJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5KGJvcmRlciwgJHRvcCwgJGVuZCwgJGJvdHRvbSwgJHN0YXJ0KTtcbn1cblxuLy8gQWRkIGJvcmRlciByYWRpdXMgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcC1zdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3AtZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbS1lbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tLXN0YXJ0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gYm9yZGVyLXJhZGl1cygkdG9wLXN0YXJ0LCAkdG9wLWVuZDogJHRvcC1zdGFydCwgJGJvdHRvbS1lbmQ6ICR0b3Atc3RhcnQsICRib3R0b20tc3RhcnQ6ICR0b3AtZW5kKSB7XG4gIEBpZiAkdG9wLXN0YXJ0ID09ICR0b3AtZW5kIGFuZCAkdG9wLXN0YXJ0ID09ICRib3R0b20tZW5kIGFuZCAkdG9wLXN0YXJ0ID09ICRib3R0b20tc3RhcnQge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIGJvcmRlci1yYWRpdXM6ICR0b3Atc3RhcnQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICBib3JkZXItdG9wLWxlZnQtcmFkaXVzOiAkdG9wLXN0YXJ0O1xuICAgICAgYm9yZGVyLXRvcC1yaWdodC1yYWRpdXM6ICR0b3AtZW5kO1xuICAgICAgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6ICRib3R0b20tZW5kO1xuICAgICAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogJGJvdHRvbS1zdGFydDtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICBib3JkZXItdG9wLWxlZnQtcmFkaXVzOiAkdG9wLWVuZDtcbiAgICAgIGJvcmRlci10b3AtcmlnaHQtcmFkaXVzOiAkdG9wLXN0YXJ0O1xuICAgICAgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6ICRib3R0b20tc3RhcnQ7XG4gICAgICBib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOiAkYm90dG9tLWVuZDtcbiAgICB9XG4gIH1cbn1cblxuLy8gQWRkIGRpcmVjdGlvbiBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZGlyIC0gRGlyZWN0aW9uIG9uIExUUlxuQG1peGluIGRpcmVjdGlvbigkZGlyKSB7XG4gICRvdGhlci1kaXI6IG51bGw7XG5cbiAgQGlmICRkaXIgPT0gbHRyIHtcbiAgICAkb3RoZXItZGlyOiBydGw7XG4gIH0gQGVsc2Uge1xuICAgICRvdGhlci1kaXI6IGx0cjtcbiAgfVxuXG4gIEBpbmNsdWRlIGx0cigpIHtcbiAgICBkaXJlY3Rpb246ICRkaXI7XG4gIH1cbiAgQGluY2x1ZGUgcnRsKCkge1xuICAgIGRpcmVjdGlvbjogJG90aGVyLWRpcjtcbiAgfVxufVxuXG4vLyBBZGQgZmxvYXQgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHNpZGVcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZGVjb3JhdG9yIC0gIWltcG9ydGFudFxuQG1peGluIGZsb2F0KCRzaWRlLCAkZGVjb3JhdG9yOiBudWxsKSB7XG4gIEBpZiAkc2lkZSA9PSBzdGFydCB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgZmxvYXQ6IGxlZnQgJGRlY29yYXRvcjtcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgZmxvYXQ6IHJpZ2h0ICRkZWNvcmF0b3I7XG4gICAgfVxuICB9IEBlbHNlIGlmICRzaWRlID09IGVuZCB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgZmxvYXQ6IHJpZ2h0ICRkZWNvcmF0b3I7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGZsb2F0OiBsZWZ0ICRkZWNvcmF0b3I7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBmbG9hdDogJHNpZGUgJGRlY29yYXRvcjtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIGJhY2tncm91bmQtcG9zaXRpb24oJGhvcml6b250YWwsICRob3Jpem9udGFsLWFtb3VudDogbnVsbCwgJHZlcnRpY2FsOiBudWxsLCAkdmVydGljYWwtYW1vdW50OiBudWxsKSB7XG4gIEBpZiAkaG9yaXpvbnRhbCA9PSBzdGFydCBvciAkaG9yaXpvbnRhbCA9PSBlbmQge1xuICAgICRob3Jpem9udGFsLWx0cjogbnVsbDtcbiAgICAkaG9yaXpvbnRhbC1ydGw6IG51bGw7XG4gICAgQGlmICRob3Jpem9udGFsID09IHN0YXJ0IHtcbiAgICAgICRob3Jpem9udGFsLWx0cjogbGVmdDtcbiAgICAgICRob3Jpem9udGFsLXJ0bDogcmlnaHQ7XG4gICAgfSBAZWxzZSB7XG4gICAgICAkaG9yaXpvbnRhbC1sdHI6IHJpZ2h0O1xuICAgICAgJGhvcml6b250YWwtcnRsOiBsZWZ0O1xuICAgIH1cblxuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIGJhY2tncm91bmQtcG9zaXRpb246ICRob3Jpem9udGFsLWx0ciAkaG9yaXpvbnRhbC1hbW91bnQgJHZlcnRpY2FsICR2ZXJ0aWNhbC1hbW91bnQ7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGJhY2tncm91bmQtcG9zaXRpb246ICRob3Jpem9udGFsLXJ0bCAkaG9yaXpvbnRhbC1hbW91bnQgJHZlcnRpY2FsICR2ZXJ0aWNhbC1hbW91bnQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAkaG9yaXpvbnRhbCAkaG9yaXpvbnRhbC1hbW91bnQgJHZlcnRpY2FsICR2ZXJ0aWNhbC1hbW91bnQ7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiB0cmFuc2Zvcm0tb3JpZ2luKCR4LWF4aXMsICR5LWF4aXM6IG51bGwpIHtcbiAgQGlmICR4LWF4aXMgPT0gc3RhcnQge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IGxlZnQgJHktYXhpcztcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogcmlnaHQgJHktYXhpcztcbiAgICB9XG4gIH0gQGVsc2UgaWYgJHgtYXhpcyA9PSBlbmQge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IHJpZ2h0ICR5LWF4aXM7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IGxlZnQgJHktYXhpcztcbiAgICB9XG4gIH0gQGVsc2UgaWYgJHgtYXhpcyA9PSBsZWZ0IG9yICR4LWF4aXMgPT0gcmlnaHQge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46ICR4LWF4aXMgJHktYXhpcztcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46ICR4LWF4aXMgJHktYXhpcztcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogY2FsYygxMDAlIC0gI3skeC1heGlzfSkgJHktYXhpcztcbiAgICB9XG4gIH1cbn1cblxuLy8gQWRkIHRyYW5zZm9ybSBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdHJhbnNmb3JtcyAtIGNvbW1hIHNlcGFyYXRlZCBsaXN0IG9mIHRyYW5zZm9ybXNcbkBtaXhpbiB0cmFuc2Zvcm0oJHRyYW5zZm9ybXMuLi4pIHtcbiAgJGV4dHJhOiBudWxsO1xuXG4gICR4OiBudWxsO1xuICAkbHRyLXRyYW5zbGF0ZTogbnVsbDtcbiAgJHJ0bC10cmFuc2xhdGU6IG51bGw7XG5cbiAgQGVhY2ggJHRyYW5zZm9ybSBpbiAkdHJhbnNmb3JtcyB7XG4gICAgQGlmIChzdHJpbmcuaW5kZXgoJHRyYW5zZm9ybSwgdHJhbnNsYXRlM2QpKSB7XG4gICAgICAkdHJhbnNmb3JtOiBzdHItcmVwbGFjZSgkdHJhbnNmb3JtLCAndHJhbnNsYXRlM2QoJyk7XG4gICAgICAkdHJhbnNmb3JtOiBzdHItcmVwbGFjZSgkdHJhbnNmb3JtLCAnKScpO1xuXG4gICAgICAkY29vcmRpbmF0ZXM6IHN0ci1zcGxpdCgkdHJhbnNmb3JtLCAnLCcpO1xuXG4gICAgICAkeDogbGlzdC5udGgoJGNvb3JkaW5hdGVzLCAxKTtcbiAgICAgICR5OiBsaXN0Lm50aCgkY29vcmRpbmF0ZXMsIDIpO1xuICAgICAgJHo6IGxpc3QubnRoKCRjb29yZGluYXRlcywgMyk7XG5cbiAgICAgICRsdHItdHJhbnNsYXRlOiB0cmFuc2xhdGUzZCgkeCwgJHksICR6KTtcbiAgICAgICRydGwtdHJhbnNsYXRlOiB0cmFuc2xhdGUzZChjYWxjKC0xICogI3skeH0pLCAkeSwgJHopO1xuICAgIH0gQGVsc2Uge1xuICAgICAgQGlmICRleHRyYSA9PSBudWxsIHtcbiAgICAgICAgJGV4dHJhOiAkdHJhbnNmb3JtO1xuICAgICAgfSBAZWxzZSB7XG4gICAgICAgICRleHRyYTogJGV4dHJhICR0cmFuc2Zvcm07XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgQGlmICR4ID09ICcwJyBvciAkeCA9PSBudWxsIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICB0cmFuc2Zvcm06ICRsdHItdHJhbnNsYXRlICRleHRyYTtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybTogJGx0ci10cmFuc2xhdGUgJGV4dHJhO1xuICAgIH1cblxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIHRyYW5zZm9ybTogJHJ0bC10cmFuc2xhdGUgJGV4dHJhO1xuICAgIH1cbiAgfVxufVxuIiwiQHVzZSBcInNhc3M6bWFwXCI7XG5cbi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgbWl4aW5zIGZvciBTQ1NTIGZyb20gZGlmZmVyZW50IGNvbXBvbmVudHNcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEV4dHJhY3RlZCBmcm9tXG4gKiBodHRwczovL2dpdGh1Yi5jb20vaW9uaWMtdGVhbS9pb25pYy1mcmFtZXdvcmsvYmxvYi9tYWluL2NvcmUvc3JjL2NvbXBvbmVudHMvZ3JpZC9ncmlkLm1peGlucy5zY3NzXG4gKi9cblxuLy8gUmVzcG9uc2l2ZSBNaXhpbnNcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblxuLy8gQ3JlYXRlcyBhIGZpeGVkIHdpZHRoIGZvciB0aGUgZ3JpZCBiYXNlZCBvbiB0aGUgc2NyZWVuIHNpemVcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AbWl4aW4gbWFrZS1ncmlkLXdpZHRocygkd2lkdGhzOiAkZ3JpZC13aWR0aHMsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cykge1xuICBAZWFjaCAkYnJlYWtwb2ludCwgJHdpZHRoIGluICR3aWR0aHMge1xuICAgIEBpbmNsdWRlIG1lZGlhLWJyZWFrcG9pbnQtdXAoJGJyZWFrcG9pbnQsICRicmVha3BvaW50cykge1xuICAgICAgd2lkdGg6ICR3aWR0aDtcbiAgICB9XG4gIH1cblxuICBtYXgtd2lkdGg6IDEwMCU7XG59XG5cblxuLy8gQWRkcyBwYWRkaW5nIHRvIHRoZSBlbGVtZW50IGJhc2VkIG9uIGJyZWFrcG9pbnRzXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQG1peGluIG1ha2UtYnJlYWtwb2ludC1wYWRkaW5nKCRwYWRkaW5ncykge1xuICBAZWFjaCAkYnJlYWtwb2ludCBpbiBtYXAua2V5cygkcGFkZGluZ3MpIHtcbiAgICBAaW5jbHVkZSBtZWRpYS1icmVha3BvaW50LXVwKCRicmVha3BvaW50KSB7XG4gICAgICAkcGFkZGluZzogbWFwLmdldCgkcGFkZGluZ3MsICRicmVha3BvaW50KTtcblxuICAgICAgQGluY2x1ZGUgcGFkZGluZygkcGFkZGluZyk7XG4gICAgfVxuICB9XG59XG4iLCJAdXNlIFwic2FzczptYXRoXCI7XG5AdXNlIFwic2Fzczpjb2xvclwiO1xuQHVzZSBcInNhc3M6bWFwXCI7XG5AdXNlIFwic2FzczpsaXN0XCI7XG5cbi8qKlxuICogQXBwIGN1c3RvbSBtaXhpbnMgZm9yIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIFBsYWNlIGhlcmUgb3VyIGN1c3RvbSBtaXhpbnMuXG4gKi9cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIGJsYWNrIHRvIGNyZWF0ZSBpdHMgc2hhZGUuXG4vLyBEZWZhdWx0IHRvIGJvb3RzdHJhcCBsZXZlbCA2LlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBnZXQtY29sb3Itc2hhZGUtcGVyY2VudCgkY29sb3IsICRwZXJjZW50OiA0OCUpIHtcbiAgICBAcmV0dXJuIGNvbG9yLm1peCgjMDAwLCAkY29sb3IsICRwZXJjZW50KTtcbn1cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIHdoaXRlIHRvIGNyZWF0ZSBpdHMgdGludC5cbi8vIERlZmF1bHQgdG8gYm9vdHN0cmFwIGxldmVsIC0xMC5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gZ2V0LWNvbG9yLXRpbnQtcGVyY2VudCgkY29sb3IsICRwZXJjZW50OiA4MCUpIHtcbiAgICBAcmV0dXJuIGNvbG9yLm1peCgjZmZmLCAkY29sb3IsICRwZXJjZW50KTtcbn1cblxuLy8gSW9uaWMgQ29sb3JzXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuLy8gR2VuZXJhdGVzIHRoZSBjb2xvciBjbGFzc2VzIGFuZCB2YXJpYWJsZXMgYmFzZWQgb24gdGhlXG4vLyBjb2xvcnMgbWFwXG5cbkBtaXhpbiBnZW5lcmF0ZS1jb2xvcigkY29sb3ItbmFtZSwgJGNvbG9ycywgJHRoZW1lKSB7XG4gICAgJGNvbG9yLXRoZW1lczogbWFwLmdldCgkY29sb3JzLCAkY29sb3ItbmFtZSk7XG4gICAgJGJhc2U6IG1hcC5nZXQoJGNvbG9yLXRoZW1lcywgJHRoZW1lKTtcblxuICAgIEBpZiAkdGhlbWUgPT0gJ2RhcmsnIHtcbiAgICAgICAgJGJhc2U6IGNvbG9yLm1peChtYXAuZ2V0KCRjb2xvci10aGVtZXMsICdsaWdodCcpLCB3aGl0ZSwgODAlKSAhZGVmYXVsdDtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSBnZW5lcmF0ZS1jb2xvci12YXJpYW50cygkY29sb3ItbmFtZSwgJGJhc2UpO1xufVxuXG5AbWl4aW4gZ2VuZXJhdGUtY29sb3ItdmFyaWFudHMoJGNvbG9yLW5hbWUsICRiYXNlKSB7XG4gICAgJGNvbnRyYXN0OiBnZXRfY29udHJhc3RfY29sb3IoJGJhc2UpO1xuICAgICRzaGFkZTogZ2V0LWNvbG9yLXNoYWRlLXBlcmNlbnQoJGJhc2UpO1xuICAgICR0aW50OiBnZXQtY29sb3ItdGludC1wZXJjZW50KCRiYXNlKTtcblxuICAgIC0tI3skY29sb3ItbmFtZX06ICN7JGJhc2V9O1xuICAgIC0tI3skY29sb3ItbmFtZX0tc2hhZGU6ICN7JHNoYWRlfTtcbiAgICAtLSN7JGNvbG9yLW5hbWV9LXRpbnQ6ICN7JHRpbnR9O1xuICAgIC0tI3skY29sb3ItbmFtZX0tY29udHJhc3Q6ICN7JGNvbnRyYXN0fTtcblxuICAgIC8vIEludGVybmFsIGlvbmljIHVzZSBvbmx5LlxuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9OiB2YXIoLS0jeyRjb2xvci1uYW1lfSk7XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tYmFzZTogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9KTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1yZ2I6ICN7Y29sb3ItdG8tcmdiLWxpc3QoJGJhc2UpfTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1jb250cmFzdDogI3skY29udHJhc3R9O1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWNvbnRyYXN0LXJnYjogI3tjb2xvci10by1yZ2ItbGlzdCgkY29udHJhc3QpfTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1zaGFkZTogI3skc2hhZGV9O1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXRpbnQ6ICN7JHRpbnR9O1xuXG4gICAgLmlvbi1jb2xvci0jeyRjb2xvci1uYW1lfSB7XG4gICAgICAgIC0taW9uLWNvbG9yOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0pO1xuICAgICAgICAtLWlvbi1jb2xvci1iYXNlOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tYmFzZSk7XG4gICAgICAgIC0taW9uLWNvbG9yLXJnYjogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXJnYik7XG4gICAgICAgIC0taW9uLWNvbG9yLWNvbnRyYXN0OiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tY29udHJhc3QpO1xuICAgICAgICAtLWlvbi1jb2xvci1jb250cmFzdC1yZ2I6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1jb250cmFzdC1yZ2IpO1xuICAgICAgICAtLWlvbi1jb2xvci1zaGFkZTogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXNoYWRlKTtcbiAgICAgICAgLS1pb24tY29sb3ItdGludDogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXRpbnQpO1xuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtb3ZlcigpIHtcbiAgICAmOmZvY3VzLXZpc2libGUge1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW92ZXItaW50ZXJuYWwoKTtcbiAgICB9XG5cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3Zlci1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1vdXRsaW5lKCkge1xuICAgICY6Zm9jdXMtdmlzaWJsZSB7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgIH1cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1pbnNldC1vdXRsaW5lKCkge1xuICAgICY6Zm9jdXMtdmlzaWJsZSB7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtaW5zZXQtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgIH1cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtaW5zZXQtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1iYWNrZ3JvdW5kKCkge1xuICAgICY6Zm9jdXMtdmlzaWJsZSB7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtYmFja2dyb3VuZC1pbnRlcm5hbCgpO1xuICAgIH1cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtYmFja2dyb3VuZC1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5cbkBtaXhpbiBjb3JlLWZvY3VzLW92ZXItaW50ZXJuYWwoKSB7XG4gICAgb3V0bGluZTogbm9uZTtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG5cbiAgICAmOjphZnRlciB7XG4gICAgICAgIEBpbmNsdWRlIHBvc2l0aW9uKDBweCwgMHB4LCAwcHgsIDBweCk7XG4gICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgY29udGVudDogXCJcIjtcbiAgICAgICAgei1pbmRleDogMTtcbiAgICAgICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gICAgICAgIHVzZXItc2VsZWN0OiBub25lO1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWJhY2tncm91bmQtaW50ZXJuYWwoKTtcbiAgICB9XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLW91dGxpbmUtaW50ZXJuYWwoKSB7XG4gICAgb3V0bGluZTogdmFyKC0tYTExeS1zaGFkb3ctZm9jdXMtb3V0bGluZSk7XG4gICAgLy8gVXNlIHByaW1hcnkgZm9yIHRleHQgaW5wdXQgY29udHJvbHMuXG4gICAgJjppcyhcbiAgICAgICAgaW5wdXQ6bm90KFt0eXBlXSksXG4gICAgICAgIGlucHV0W3R5cGVePWRhdGVdLFxuICAgICAgICBpbnB1dFt0eXBlPWVtYWlsXSxcbiAgICAgICAgaW5wdXRbdHlwZT1tb250aF0sXG4gICAgICAgIGlucHV0W3R5cGU9bnVtYmVyXSxcbiAgICAgICAgaW5wdXRbdHlwZT1wYXNzd29yZF0sXG4gICAgICAgIGlucHV0W3R5cGU9c2VhcmNoXSxcbiAgICAgICAgaW5wdXRbdHlwZT10ZWxdLFxuICAgICAgICBpbnB1dFt0eXBlPXRleHRdLFxuICAgICAgICBpbnB1dFt0eXBlPXRpbWVdLFxuICAgICAgICBpbnB1dFt0eXBlPXVybF0sXG4gICAgICAgIGlucHV0W3R5cGU9d2Vla11cbiAgICApIHtcbiAgICAgICAgb3V0bGluZS1jb2xvcjogdmFyKC0tcHJpbWFyeSk7XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1pbnNldC1vdXRsaW5lLWludGVybmFsKCkge1xuICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgIG91dGxpbmUtb2Zmc2V0OiBjYWxjKHZhcigtLWExMXktc2hhZG93LWZvY3VzLWJvcmRlcldpZHRoKSAqIC0xKTtcbn1cblxuQG1peGluIGNvcmUtZm9jdXMtYmFja2dyb3VuZC1pbnRlcm5hbCgpIHtcbiAgICAtLWJhY2tncm91bmQtZm9jdXNlZDogdmFyKC0tYmFja2dyb3VuZC1mb2N1c2VkLCB2YXIoLS1hMTF5LWJhY2tncm91bmQtZm9jdXMtYmFja2dyb3VuZCkpO1xuICAgIC0tYmFja2dyb3VuZC1mb2N1c2VkLW9wYWNpdHk6IHZhcigtLWExMXktYmFja2dyb3VuZC1mb2N1cy1vcGFjaXR5KTtcbiAgICAtLWJhY2tncm91bmQ6IHZhcigtLWExMXktYmFja2dyb3VuZC1mb2N1cy1iYWNrZ3JvdW5kLXJnYik7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tYmFja2dyb3VuZCk7XG4gICAgb3V0bGluZTogbm9uZTtcbn1cblxuQG1peGluIGNvcmUtdHJhbnNpdGlvbigkcHJvcGVydGllczogYWxsLCAkZHVyYXRpb246IDUwMG1zLCAkdGltaW5nLWZ1bmN0aW9uOiBlYXNlLWluLW91dCkge1xuICAgICR0cmFuc2l0aW9uczogKCk7XG4gICAgQGVhY2ggJHByb3BlcnR5IGluICRwcm9wZXJ0aWVzIHtcbiAgICAgICR0cmFuc2l0aW9uczogbGlzdC5hcHBlbmQoJHRyYW5zaXRpb25zLCAkcHJvcGVydHkgJGR1cmF0aW9uICR0aW1pbmctZnVuY3Rpb24sIGNvbW1hKTtcbiAgICB9XG5cbiAgICAtd2Via2l0LXRyYW5zaXRpb246ICR0cmFuc2l0aW9ucztcbiAgICB0cmFuc2l0aW9uOiAkdHJhbnNpdGlvbnM7XG59XG5cbkBtaXhpbiBzci1vbmx5KCkge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB3aWR0aDogMXB4O1xuICAgIGhlaWdodDogMXB4O1xuICAgIHBhZGRpbmc6IDA7XG4gICAgbWFyZ2luOiAtMXB4O1xuICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgY2xpcDogcmVjdCgwLCAwLCAwLCAwKTtcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgIGJvcmRlcjogMDtcbn1cblxuQG1peGluIGVsbGlwc2lzKCRsaW5lczogMSkge1xuICAgIEBpZiAoJGxpbmVzID09IDEpIHtcbiAgICAgICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICAgICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gICAgfSBAZWxzZSB7XG4gICAgICAgIC8vIE9ubHkgc3VwcG9ydGVkIG9uIEFuZHJvaWQgMTI0KywgaU9zIDExKy4gaHR0cHM6Ly9jYW5pdXNlLmNvbS9jc3MtbGluZS1jbGFtcFxuICAgICAgICBAc3VwcG9ydHMgKC13ZWJraXQtbGluZS1jbGFtcDogMikge1xuICAgICAgICAgICAgLXdlYmtpdC1saW5lLWNsYW1wOiAkbGluZXM7XG4gICAgICAgICAgICAtd2Via2l0LWJveC1vcmllbnQ6IHZlcnRpY2FsO1xuICAgICAgICAgICAgZGlzcGxheTogLXdlYmtpdC1ib3g7XG4gICAgICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgICAgICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gICAgICAgICAgICB3aGl0ZS1zcGFjZTogbm9ybWFsO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gcG9pbnRlci1ldmVudHMtb24tYnV0dG9ucygpIHtcbiAgICBhLFxuICAgIGlvbi1idXR0b24sXG4gICAgYnV0dG9uLFxuICAgIGF1ZGlvLFxuICAgIHZpZGVvLFxuICAgIHNlbGVjdCxcbiAgICBpbnB1dCxcbiAgICBpZnJhbWUsXG4gICAgW3JvbGU9XCJidXR0b25cIl0ge1xuICAgICAgICBwb2ludGVyLWV2ZW50czogdmlzaWJsZTtcbiAgICB9XG59XG5cbi8qKlxuICogU2FtZSBhcyBpdGVtLXB1c2gtc3ZnLXVybCBidXQgYWRtaXRzIGZsaXAtcnRsXG4gKi9cbkBtaXhpbiBwdXNoLWFycm93LWNvbG9yKCRmaWxsOiA2MjYyNjIsICRmbGlwLXJ0bDogZmFsc2UpIHtcbiAgICAkaXRlbS1kZXRhaWwtcHVzaC1zdmc6IFwiPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAxMiAyMCc+PHBhdGggZD0nTTIsMjBsLTItMmw4LThMMCwybDItMmwxMCwxMEwyLDIweicgZmlsbD0nI3skZmlsbH0nLz48L3N2Zz5cIjtcblxuICAgIEBpbmNsdWRlIHN2Zy1iYWNrZ3JvdW5kLWltYWdlKCRpdGVtLWRldGFpbC1wdXNoLXN2ZywgJGZsaXAtcnRsKTtcbn1cblxuQG1peGluIGJvcmRlci1zdGFydCgkcHgsICR0eXBlOiBudWxsLCAkY29sb3I6IG51bGwpIHtcbiAgICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKGJvcmRlciwgJHB4ICR0eXBlICRjb2xvciwgbnVsbCk7XG59XG5cbkBtaXhpbiBib3JkZXItZW5kKCRweCwgJHR5cGU6IG51bGwsICRjb2xvcjogbnVsbCkge1xuICAgIEBpbmNsdWRlIHByb3BlcnR5LWhvcml6b250YWwoYm9yZGVyLCBudWxsLCAkcHggJHR5cGUgJGNvbG9yKTtcbn1cblxuQG1peGluIHNhZmUtYXJlYS1wYWRkaW5nLXN0YXJ0KCkge1xuICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1sZWZ0KTtcbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICAgIHBhZGRpbmctbGVmdDogMHB4O1xuICAgICAgICBwYWRkaW5nLXJpZ2h0OiB2YXIoLS1pb24tc2FmZS1hcmVhLXJpZ2h0KTtcbiAgICB9XG59XG5cbkBtaXhpbiBzYWZlLWFyZWEtcGFkZGluZy1lbmQoKSB7XG4gICAgcGFkZGluZy1yaWdodDogdmFyKC0taW9uLXNhZmUtYXJlYS1yaWdodCk7XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgICBwYWRkaW5nLXJpZ2h0OiAwcHg7XG4gICAgICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1sZWZ0KTtcbiAgICB9XG59XG5cbkBtaXhpbiBzYWZlLWFyZWEtcGFkZGluZy1ob3Jpem9udGFsKCkge1xuICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1sZWZ0KTtcbiAgICBwYWRkaW5nLXJpZ2h0OiB2YXIoLS1pb24tc2FmZS1hcmVhLXJpZ2h0KTtcbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1yaWdodCk7XG4gICAgICAgIHBhZGRpbmctcmlnaHQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtbGVmdCk7XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1oZWFkaW5ncygpIHtcbiAgICBoMSB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmcxLWZvbnQpO1xuICAgIH1cbiAgICBoMiwgLml0ZW0taGVhZGluZyB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmcyLWZvbnQpO1xuICAgIH1cbiAgICBoMyB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmczLWZvbnQpO1xuICAgIH1cbiAgICBoNCB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmc0LWZvbnQpO1xuICAgIH1cbiAgICBoNSB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmc1LWZvbnQpO1xuICAgIH1cbiAgICBoNiB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmc2LWZvbnQpO1xuICAgIH1cbn1cblxuQG1peGluIGRhcmttb2RlKCkge1xuICAgIEBhdC1yb290IDpyb290LmRhcmsgJiB7XG4gICAgICAgIEBjb250ZW50O1xuICAgIH1cbn1cblxuQG1peGluIGhvcml6b250YWxfc2Nyb2xsX2l0ZW0oJHdpZHRoLCAkbWluLXdpZHRoLCAkbWF4LXdpZHRoKSB7XG4gICAgZmxleDogMCAwICR3aWR0aDtcbiAgICBtaW4td2lkdGg6ICRtaW4td2lkdGg7XG4gICAgbWF4LXdpZHRoOiAkbWF4LXdpZHRoO1xuICAgIGFsaWduLXNlbGY6IHN0cmV0Y2g7XG4gICAgZGlzcGxheTogYmxvY2s7XG5cbiAgICBpb24tY2FyZCB7XG4gICAgICAgIC0tdmVydGljYWwtc3BhY2luZzogMTBweDtcbiAgICAgICAgLS1ob3Jpem9udGFsLXNwYWNpbmc6IDEwcHg7XG5cbiAgICAgICAgd2lkdGg6IGNhbGMoMTAwJSAtIHZhcigtLWhvcml6b250YWwtc3BhY2luZykgLSB2YXIoLS1ob3Jpem9udGFsLXNwYWNpbmcpKTtcbiAgICAgICAgaGVpZ2h0OiBjYWxjKDEwMCUgLSB2YXIoLS12ZXJ0aWNhbC1zcGFjaW5nKSAtIHZhcigtLXZlcnRpY2FsLXNwYWNpbmcpKTtcbiAgICAgICAgbWFyZ2luOiB2YXIoLS12ZXJ0aWNhbC1zcGFjaW5nKSB2YXIoLS1ob3Jpem9udGFsLXNwYWNpbmcpO1xuXG4gICAgICAgIEBtZWRpYSAobWF4LXdpZHRoOiAzNjBweCkge1xuICAgICAgICAgICAgLS1ob3Jpem9udGFsLXNwYWNpbmc6IDZweDtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuLy8gQ29sb3IgbWl4aW5zLlxuQGZ1bmN0aW9uIGdldF9icmlnaHRuZXNzKCRjb2xvcikge1xuICAgIEByZXR1cm4gbWF0aC5kaXYocmVkKCRjb2xvcikgKyBncmVlbigkY29sb3IpICsgYmx1ZSgkY29sb3IpLCAzKTtcbn1cblxuLy8gR2V0IHRoZSBiZXR0ZXIgY29sb3IgY29udHJhc3QgdXNpbmcgV0NBRyBhbGdvcnl0aG0uXG5AZnVuY3Rpb24gZ2V0X2NvbnRyYXN0X2NvbG9yKCRjb2xvcikge1xuICAgICRsdW1pYW5jZTogbHVtaW5hbmNlKCRjb2xvcik7XG5cbiAgICAvLyBXaGl0ZSBsdW1pYW5jZSBpcyAxLlxuICAgICR3aGl0ZUNvbnRyYXN0OiBtYXRoLmRpdigkbHVtaWFuY2UgKyAwLjA1LCAxICsgMC4wNSk7XG4gICAgLy8gV2hpdGUgbHVtaWFuY2UgaXMgMC5cbiAgICAkYmxhY2tDb250cmFzdDogbWF0aC5kaXYoMC4wNSwgJGx1bWlhbmNlICsgMC4wNSk7XG5cbiAgICBAcmV0dXJuIGlmKCR3aGl0ZUNvbnRyYXN0IDwgJGJsYWNrQ29udHJhc3QsIHdoaXRlLCBibGFjayk7XG59XG5cbi8vIENvbG9yIGNvbnRyYXN0IHVzaW5nIHlpcSBhcHJveGltYXRpb24gd2l0aCAxNTAgdGhyZXNob2xkLlxuQGZ1bmN0aW9uIGdldF9jb250cmFzdF9jb2xvcl95aXEoJGNvbG9yLCAkZGFyazogYmxhY2ssICRsaWdodDogd2hpdGUpIHtcbiAgICAkcjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwicmVkXCIpO1xuICAgICRnOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJncmVlblwiKTtcbiAgICAkYjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiYmx1ZVwiKTtcblxuICAgICR5aXE6IG1hdGguZGl2KCgkciAqIDI5OSkgKyAoJGcgKiA1ODcpICsgKCRiICogMTE0KSwgMTAwMCk7XG5cbiAgICBAcmV0dXJuIGlmKCR5aXEgPj0gMTI4LCAkZGFyaywgJGxpZ2h0KTtcbn1cblxuLy8gV0NBRyBjb250cmFzdCBhbGdvcml0aG1cbkBmdW5jdGlvbiBjaGVjay1jb250cmFzdCgkZm9yZWdyb3VuZCwgJGJhY2tncm91bmQpIHtcbiAgICAkZm9yZWdyb3VuZEx1bWlhbmNlOiBsdW1pbmFuY2UoJGZvcmVncm91bmQpO1xuICAgICRiYWNrZ3JvdW5kTHVtaW5hbmNlOiBsdW1pbmFuY2UoJGJhY2tncm91bmQpO1xuXG4gICAgQGlmICgkYmFja2dyb3VuZEx1bWluYW5jZSA8ICRmb3JlZ3JvdW5kTHVtaWFuY2UpIHtcbiAgICAgICAgQHJldHVybiBtYXRoLmRpdigkYmFja2dyb3VuZEx1bWluYW5jZSArIDAuMDUsICRmb3JlZ3JvdW5kTHVtaWFuY2UgKyAwLjA1KTtcbiAgICB9IEBlbHNlIHtcbiAgICAgICAgQHJldHVybiBtYXRoLmRpdigkZm9yZWdyb3VuZEx1bWlhbmNlICsgMC4wNSwgJGJhY2tncm91bmRMdW1pbmFuY2UgKyAwLjA1KTtcbiAgICB9XG59XG5cbkBmdW5jdGlvbiBsdW1pbmFuY2UoJGNvbG9yKSB7XG4gICAgJHI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcInJlZFwiKTtcbiAgICAkZzogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiZ3JlZW5cIik7XG4gICAgJGI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImJsdWVcIik7XG5cbiAgICAkcjogY29tcG9uZW50LWx1bWluYW5jZSgkcik7XG4gICAgJGc6IGNvbXBvbmVudC1sdW1pbmFuY2UoJGcpO1xuICAgICRiOiBjb21wb25lbnQtbHVtaW5hbmNlKCRiKTtcblxuICAgIEByZXR1cm4gJHIgKiAwLjIxMjYgKyAkZyAqIDAuNzE1MiArICRiICogMC4wNzIyO1xufVxuXG5AZnVuY3Rpb24gY29tcG9uZW50LWx1bWluYW5jZSgkdmFsdWUpIHtcbiAgICAkdmFsdWU6IG1hdGguZGl2KCR2YWx1ZSwgMjU1KTtcblxuICAgIEBpZiAoJHZhbHVlIDw9IDAuMDM5MjgpIHtcbiAgICAgICAgQHJldHVybiBtYXRoLmRpdigkdmFsdWUsIDEyLjkyKTtcbiAgICB9IEBlbHNlIHtcbiAgICAgICAgQHJldHVybiBtYXRoLnBvdyhtYXRoLmRpdigkdmFsdWUgKyAwLjA1NSwgMS4wNTUpLCAyLjQpO1xuICAgIH1cbn1cbiIsIi8qXG4gKiBBcHAgQ3VzdG9tIEFwcCB2YXJpYWJsZXMgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogUGxhY2UgaGVyZSBhbGwgY3VzdG9tIGFwcCB2YXJpYWJsZXMuXG4gKi9cbiIsIi8qXG4gKiBBcHAgR2xvYmFsIHZhcmlhYmxlcyBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBQbGFjZSBoZXJlIGFsbCBnbG9iYWwgdmFyaWFibGVzLlxuICovXG5cbkB1c2UgXCJzYXNzOmNvbG9yXCI7XG5cbiR3aGl0ZTogICAgICAgI2ZmZmZmZiAhZGVmYXVsdDtcbiRncmF5LTEwMDogICAgI2Y4ZjlmYSAhZGVmYXVsdDtcbiRncmF5LTIwMDogICAgI2U5ZWNlZiAhZGVmYXVsdDtcbiRncmF5LTMwMDogICAgI2RlZTJlNiAhZGVmYXVsdDsgLy8gU3Ryb2tlXG4kZ3JheS00MDA6ICAgICNjZWQ0ZGEgIWRlZmF1bHQ7XG4kZ3JheS01MDA6ICAgICM4Zjk1OWUgIWRlZmF1bHQ7IC8vIFN0cm9rZSBvbiBpbnB1dHNcbiRncmF5LTYwMDogICAgIzZhNzM3YiAhZGVmYXVsdDtcbiRncmF5LTcwMDogICAgIzQ5NTA1NyAhZGVmYXVsdDtcbiRncmF5LTgwMDogICAgIzM0M2E0MCAhZGVmYXVsdDtcbiRncmF5LTkwMDogICAgIzI4MjgyOCAhZGVmYXVsdDsgLy8gQ29weSB0ZXh0XG4kYmxhY2s6ICAgICAgICMwMDAwMDAgIWRlZmF1bHQ7IC8vIEF2b2lkIHVzYWdlXG5cbiRibHVlOiAgICAgICAgIzBmNmNiZiAhZGVmYXVsdDtcbiRjeWFuOiAgICAgICAgIzAwODE5NiAhZGVmYXVsdDsgLy8gTm90IHVzZWQuXG4kZ3JlZW46ICAgICAgICMzNTdhMzIgIWRlZmF1bHQ7XG4kcmVkOiAgICAgICAgICNjYTMxMjAgIWRlZmF1bHQ7XG4keWVsbG93OiAgICAgICNmMGFkNGUgIWRlZmF1bHQ7XG5cbiRicmFuZC1jb2xvcjogI2Y5ODAxMiAhZGVmYXVsdDtcblxuJHRleHQtY29sb3I6ICAgICAgICAgICAgICAgJGdyYXktOTAwICFkZWZhdWx0O1xuJHRleHQtY29sb3ItcmdiOiAgICAgICAgICAgY29sb3ItdG8tcmdiLWxpc3QoJHRleHQtY29sb3IpICFkZWZhdWx0O1xuJHRleHQtY29sb3ItZGFyazogICAgICAgICAgJHdoaXRlICFkZWZhdWx0O1xuJHRleHQtY29sb3ItZGFyay1yZ2I6ICAgICAgY29sb3ItdG8tcmdiLWxpc3QoJHRleHQtY29sb3ItZGFyaykgIWRlZmF1bHQ7XG5cbiRiYWNrZ3JvdW5kLWNvbG9yOiAgICAgICAgICAkd2hpdGUgIWRlZmF1bHQ7XG4kYmFja2dyb3VuZC1jb2xvci1yZ2I6ICAgICAgY29sb3ItdG8tcmdiLWxpc3QoJGJhY2tncm91bmQtY29sb3IpICFkZWZhdWx0O1xuJGJhY2tncm91bmQtY29sb3ItZGFyazogICAgICRncmF5LTkwMCAhZGVmYXVsdDsgLy8gIzFhMWExYVxuJGJhY2tncm91bmQtY29sb3ItZGFyay1yZ2I6IGNvbG9yLXRvLXJnYi1saXN0KCRiYWNrZ3JvdW5kLWNvbG9yLWRhcmspICFkZWZhdWx0O1xuXG4kaW9uLWl0ZW0tYmFja2dyb3VuZDogICAgICAkd2hpdGUgIWRlZmF1bHQ7XG4kaW9uLWl0ZW0tYmFja2dyb3VuZC1yZ2I6ICBjb2xvci10by1yZ2ItbGlzdCgkaW9uLWl0ZW0tYmFja2dyb3VuZCkgIWRlZmF1bHQ7XG4kaW9uLWl0ZW0tYmFja2dyb3VuZC1kYXJrOiAkZ3JheS05MDAgIWRlZmF1bHQ7XG4kaW9uLWl0ZW0tYmFja2dyb3VuZC1kYXJrLXJnYjogY29sb3ItdG8tcmdiLWxpc3QoJGlvbi1pdGVtLWJhY2tncm91bmQtZGFyaykgIWRlZmF1bHQ7XG5cbiRwcmltYXJ5OiAgICAgICRicmFuZC1jb2xvciAhZGVmYXVsdDtcbiRwcmltYXJ5LWRhcms6ICRicmFuZC1jb2xvciAhZGVmYXVsdDtcbiRzZWNvbmRhcnk6ICAgICRncmF5LTMwMCAhZGVmYXVsdDtcbiRkYW5nZXI6ICAgICAgICRyZWQgIWRlZmF1bHQ7XG4kd2FybmluZzogICAgICAkeWVsbG93ICFkZWZhdWx0O1xuJHN1Y2Nlc3M6ICAgICAgJGdyZWVuICFkZWZhdWx0O1xuJGluZm86ICAgICAgICAgJGJsdWUgIWRlZmF1bHQ7XG4kbGlnaHQ6ICAgICAgICAkZ3JheS0xMDAgIWRlZmF1bHQ7XG4kbWVkaXVtOiAgICAgICAkZ3JheS03MDAgIWRlZmF1bHQ7XG4kZGFyazogICAgICAgICAkZ3JheS05MDAgIWRlZmF1bHQ7XG5cbiRjb2xvcnM6ICAoXG4gICAgcHJpbWFyeTogKGxpZ2h0OiAkcHJpbWFyeSwgZGFyazogJHByaW1hcnktZGFyayksXG4gICAgc2Vjb25kYXJ5OiAobGlnaHQ6ICRzZWNvbmRhcnksIGRhcms6ICRncmF5LTcwMCksXG4gICAgc3VjY2VzczogKGxpZ2h0OiAkc3VjY2VzcyksXG4gICAgd2FybmluZzogKGxpZ2h0OiAkd2FybmluZyksXG4gICAgZGFuZ2VyOiAgKGxpZ2h0OiAkZGFuZ2VyKSxcbiAgICBpbmZvOiAobGlnaHQ6ICRpbmZvKSxcbiAgICBsaWdodDogKGxpZ2h0OiAkbGlnaHQsIGRhcms6ICRkYXJrKSxcbiAgICBtZWRpdW06IChsaWdodDogJG1lZGl1bSwgZGFyazogJGdyYXktMjAwKSxcbiAgICBkYXJrOiAobGlnaHQ6ICRkYXJrLCBkYXJrOiAkbGlnaHQpLFxuKSAhZGVmYXVsdDtcblxuLyoqXG4gKiBMYXlvdXQgQnJlYWtwb2ludHNcbiAqXG4gKiBodHRwczovL2lvbmljZnJhbWV3b3JrLmNvbS9kb2NzL2xheW91dC9ncmlkI2RlZmF1bHQtYnJlYWtwb2ludHNcbiAqL1xuXG4vLyBUaGUgbWluaW11bSBkaW1lbnNpb25zIGF0IHdoaWNoIHlvdXIgbGF5b3V0IHdpbGwgY2hhbmdlLFxuLy8gYWRhcHRpbmcgdG8gZGlmZmVyZW50IHNjcmVlbiBzaXplcywgZm9yIHVzZSBpbiBtZWRpYSBxdWVyaWVzXG4kc2NyZWVuLWJyZWFrcG9pbnRzOiAoXG4gICAgeHM6IDBweCxcbiAgICBzbTogNTc2cHgsXG4gICAgbWQ6IDc2OHB4LFxuICAgIGxnOiA5OTJweCxcbiAgICB0YWJsZXQ6IDk5MnB4LFxuICAgIHhsOiAxMjAwcHhcbikgIWRlZmF1bHQ7XG5cbiRjb3JlLWNvdXJzZS1pbWFnZS1iYWNrZ3JvdW5kOiAjODFlY2VjLCAjNzRiOWZmLCAjYTI5YmZlLCAjZGZlNmU5LCAjMDBiODk0LCAjMDk4NGUzLCAjYjJiZWMzLCAjZmRjYjZlLCAjZmQ3OWE4LCAjNmM1Y2U3ICFkZWZhdWx0O1xuJGNvcmUtZGQtcXVlc3Rpb24tY29sb3JzOiAjRkZGRkZGLCAjQjBDNERFLCAjRENEQ0RDLCAjRDhCRkQ4LCAjODdDRUZBLCAjREFBNTIwLCAjRkZENzAwLCAjRjBFNjhDICFkZWZhdWx0O1xuJGNvcmUtdGV4dC1oaWdodGxpZ2h0LWJhY2tncm91bmQtY29sb3I6IGNvbG9yLmFkanVzdCgkYmx1ZSwgJGxpZ2h0bmVzczogNDAlKSAhZGVmYXVsdDtcblxuJGNvcmUtZml4ZWQtdXJsOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWFsd2F5cy1zaG93LW1haW4tbWVudTogZmFsc2UgIWRlZmF1bHQ7XG4vLyBEZXByZWNhdGVkIGluIDUuMywgdXNlIHRoZSBuZXcgcGVyLXNpdGUgZGlzYWJsZWQgZmVhdHVyZSBpbnN0ZWFkLlxuJGNvcmUtZm9ybWF0LXRleHQtbmV2ZXItc2hvcnRlbjogZmFsc2UgIWRlZmF1bHQ7XG5cbiRjb3JlLWhpZGUtY291cnNlaW1hZ2Utb24tY291cnNlOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWhpZGUtcHJvZ3Jlc3Mtb24tY291cnNlOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWhpZGUtcHJvZ3Jlc3Mtb24tc2VjdGlvbi1zZWxlY3RvcjogZmFsc2UgIWRlZmF1bHQ7XG5cbiRjb3JlLWNvdXJzZS1oaWRlLXByb2dyZXNzLW9uLWxpc3QtaXRlbXM6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtY291cnNlLWhpZGUtdGh1bWItb24tY2FyZHM6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtY291cnNlLXRodW1iLW9uLWNhcmRzLWJhY2tncm91bmQ6IG51bGwgIWRlZmF1bHQ7XG4kY29yZS1jb3Vyc2UtaGlkZS1wcm9ncmVzcy1vbi1jYXJkczogZmFsc2UgIWRlZmF1bHQ7XG5cbi8vIENvbmZpZ3VyYXRpb24gb3B0aW9ucyBmb3IgbG9naW4gcGFnZS5cbiRjb3JlLWxvZ2luLWJ1dHRvbi1vdXRsaW5lOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWxvZ2luLWJ1dHRvbi1vdXRsaW5lLWRhcms6ICRjb3JlLWxvZ2luLWJ1dHRvbi1vdXRsaW5lICFkZWZhdWx0O1xuJGNvcmUtbG9naW4tbG9hZGluZy1jb2xvcjogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1sb2FkaW5nLWNvbG9yLWRhcms6ICR0ZXh0LWNvbG9yLWRhcmsgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1oaWRlLWZvcmdvdC1wYXNzd29yZDogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1oaWRlLW5lZWQtaGVscDogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1oaWRlLXFyY29kZTogZmFsc2UgIWRlZmF1bHQ7XG5cbi8vIENvbmZpZ3VyYXRpb24gb3B0aW9ucyBmb3IgbW9yZSBwYWdlLiAoZGVwcmVjYXRlZCBvbiA0LjApXG4kY29yZS1tb3JlLWhpZGUtc2l0ZWluZm86IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbW9yZS1oaWRlLXNpdGVuYW1lOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLW1vcmUtaGlkZS1zaXRldXJsOiBmYWxzZSAhZGVmYXVsdDtcblxuLy8gQ29uZmlndXJhdGlvbiBvcHRpb25zIGZvciB1c2VyIHBhZ2UuXG4kY29yZS11c2VyLWhpZGUtc2l0ZWluZm86ICRjb3JlLW1vcmUtaGlkZS1zaXRlaW5mbyAhZGVmYXVsdDtcbiRjb3JlLXVzZXItaGlkZS1zaXRlbmFtZTogJGNvcmUtbW9yZS1oaWRlLXNpdGVuYW1lICFkZWZhdWx0O1xuJGNvcmUtdXNlci1oaWRlLXNpdGV1cmw6ICRjb3JlLW1vcmUtaGlkZS1zaXRldXJsICFkZWZhdWx0O1xuXG4vLyBBY3Rpdml0eSBpY29uIGJhY2tncm91bmQgY29sb3JzLiBPbmx5IHVzZWQgb24gNC4wLTQuMy4gQGRlcHJlY2F0ZWRvbm1vb2RsZSBzaW5jZSA0LjQuXG4kYWN0aXZpdHktaWNvbi1iYWNrZ3JvdW5kLWNvbG9yczogKFxuICAgIGFkbWluaXN0cmF0aW9uOiAjNWQ2M2Y2LFxuICAgIGFzc2Vzc21lbnQ6ICNlYjY2YTIsXG4gICAgY29sbGFib3JhdGlvbjogI2Y3NjM0ZCxcbiAgICBjb21tdW5pY2F0aW9uOiAjMTFhNjc2LFxuICAgIGNvbnRlbnQ6ICMzOTliZTIsXG4gICAgaW50ZXJmYWNlOiAjYTM3OGZmXG4pICFkZWZhdWx0O1xuXG4vLyBNb29kbGUgNC40IG9ud2FyZHMuXG4kYWN0aXZpdHktaWNvbi1jb2xvcnM6IChcbiAgICBhZG1pbmlzdHJhdGlvbjogI2RhNThlZixcbiAgICBhc3Nlc3NtZW50OiAjZjkwMDg2LFxuICAgIGNvbGxhYm9yYXRpb246ICM1YjQwZmYsXG4gICAgY29tbXVuaWNhdGlvbjogI2ViNjIwMCxcbiAgICBjb250ZW50OiAjMDA5OWFkLFxuICAgIGludGVyYWN0aXZlY29udGVudDogIzhkM2QxYlxuKSAhZGVmYXVsdDtcblxuJGFjdGl2aXR5LWljb24tY29sb3ItZmlsdGVyczogKFxuICAgIGFkbWluaXN0cmF0aW9uOiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoNDUlKSBzZXBpYSg0NiUpIHNhdHVyYXRlKDM4MTklKSBodWUtcm90YXRlKDI2MGRlZykgYnJpZ2h0bmVzcygxMDElKSBjb250cmFzdCg4NyUpLFxuICAgIGFzc2Vzc21lbnQ6IGJyaWdodG5lc3MoMCUpIGludmVydCgzNiUpIHNlcGlhKDk4JSkgc2F0dXJhdGUoNjk2OSUpIGh1ZS1yb3RhdGUoMzE1ZGVnKSBicmlnaHRuZXNzKDkwJSkgY29udHJhc3QoMTE5JSksXG4gICAgY29sbGFib3JhdGlvbjogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDI1JSkgc2VwaWEoNTQlKSBzYXR1cmF0ZSg2MjI2JSkgaHVlLXJvdGF0ZSgyNDVkZWcpIGJyaWdodG5lc3MoMTAwJSkgY29udHJhc3QoMTAyJSksXG4gICAgY29tbXVuaWNhdGlvbjogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDQ4JSkgc2VwaWEoNzQlKSBzYXR1cmF0ZSg0ODg3JSkgaHVlLXJvdGF0ZSgxMWRlZykgYnJpZ2h0bmVzcygxMDIlKSBjb250cmFzdCgxMDElKSxcbiAgICBjb250ZW50OiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoNDklKSBzZXBpYSg1MiUpIHNhdHVyYXRlKDQ2NzUlKSBodWUtcm90YXRlKDE1NmRlZykgYnJpZ2h0bmVzcyg4OSUpIGNvbnRyYXN0KDEwMiUpLFxuICAgIGludGVyYWN0aXZlY29udGVudDogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDI1JSkgc2VwaWEoNjMlKSBzYXR1cmF0ZSgxMTUyJSkgaHVlLXJvdGF0ZSgzNDRkZWcpIGJyaWdodG5lc3MoOTQlKSBjb250cmFzdCg5MSUpXG4pICFkZWZhdWx0O1xuXG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY2F0ZWdvcnk6ICM4ZTI0YWEgIWRlZmF1bHQ7XG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY291cnNlOiAkcmVkICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWdyb3VwOiAkeWVsbG93ICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LXVzZXI6ICRibHVlICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LXNpdGU6ICRncmVlbiAhZGVmYXVsdDtcblxuLy8gQ2FsZW5kYXIgZXZlbnQgY2F0ZWdvcnkgYmFja2dyb3VuZCBjb2xvcnMuXG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY29sb3JzOiAoXG4gICAgY2F0ZWdvcnk6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1jYXRlZ29yeSxcbiAgICBjb3Vyc2U6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1jb3Vyc2UsXG4gICAgZ3JvdXA6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1ncm91cCxcbiAgICB1c2VyOiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktdXNlcixcbiAgICBzaXRlOiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktc2l0ZSxcbikgIWRlZmF1bHQ7XG4iLCJAdXNlIFwic3JjL3RoZW1lL2dsb2JhbHNcIiBhcyAqO1xuXG5oMyB7XG4gICAgZm9udDogdmFyKC0tbWRsLXR5cG9ncmFwaHktaGVhZGluZzUtZm9udCk7XG59XG5cbmg0IHtcbiAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nNi1mb250KTtcbn1cblxuLmFkZG9uLWJsb2NrLXRpbWVsaW5lLWFjdGl2aXR5IHtcbiAgICAtLWJhY2tncm91bmQ6ICNmZmZmZmY7XG4gICAgLS1ib3JkZXItY29sb3I6ICNlNWVjZWE7XG4gICAgLS1wYWRkaW5nLXN0YXJ0OiAxNHB4O1xuICAgIC0taW5uZXItcGFkZGluZy1lbmQ6IDE0cHg7XG4gICAgbWFyZ2luOiA2cHggOHB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNlNWVjZWE7XG4gICAgYm9yZGVyLXJhZGl1czogMTZweDtcbiAgICBib3gtc2hhZG93OiAwIDNweCAxMHB4IHJnYmEoMjQsIDQ5LCA0NywgMC4wNCk7XG5cbiAgICBpb24tYmFkZ2Uge1xuICAgICAgICBAaW5jbHVkZSBtYXJnaW4taG9yaXpvbnRhbCgwLjI1cmVtLCAwLjVyZW0pO1xuICAgICAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgICAgIGZvbnQtc2l6ZTogMTBweDtcbiAgICB9XG5cbiAgICBzbWFsbCB7XG4gICAgICAgIEBpbmNsdWRlIG1hcmdpbi1ob3Jpem9udGFsKG51bGwsIDAuNXJlbSk7XG4gICAgfVxuXG4gICAgY29yZS1tb2QtaWNvbiB7XG4gICAgICAgIC0tbW9kdWxlLWxlZ2FjeS1pY29uLXBhZGRpbmc6IDhweDtcbiAgICAgICAgLS1tYXJnaW4tZW5kOiAwLjVyZW07XG4gICAgICAgIC0tbWFyZ2luLXZlcnRpY2FsOiAwcHg7XG4gICAgfVxuXG4gICAgaW9uLWxhYmVsIHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgICAgICAgZmxleC13cmFwOiB3cmFwO1xuICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG5cbiAgICAgICAgLmFkZG9uLWJsb2NrLXRpbWVsaW5lLWFjdGl2aXR5LWFjdGlvbiB7XG4gICAgICAgICAgICBhbGlnbi1zZWxmOiBmbGV4LWVuZDtcbiAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICBmbGV4LWdyb3c6IDE7XG4gICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLml0ZW0taGVhZGluZyB7XG4gICAgICAgIGNvbG9yOiAjMTgzMTJmO1xuICAgICAgICBmb250LXNpemU6IDEzcHg7XG4gICAgICAgIGZvbnQtd2VpZ2h0OiA4MDA7XG4gICAgfVxuXG4gICAgLmFkZG9uLWJsb2NrLXRpbWVsaW5lLWFjdGl2aXR5LW5hbWUgPiBwOm5vdCguaXRlbS1oZWFkaW5nKSB7XG4gICAgICAgIGNvbG9yOiAjNmM3Yjc5O1xuICAgICAgICBmb250LXNpemU6IDExcHg7XG4gICAgfVxuXG4gICAgaW9uLXJpcHBsZS1lZmZlY3Qge1xuICAgICAgICB6LWluZGV4OiAxO1xuICAgIH1cbn1cblxuLmFkZG9uLWJsb2NrLXRpbWVsaW5lLWFjdGl2aXR5LXRpbWUge1xuICAgIGZsZXgtZ3JvdzogMDtcbiAgICBjb2xvcjogIzA4N2Y2YTtcbn1cblxuLmFkZG9uLWJsb2NrLXRpbWVsaW5lLWFjdGl2aXR5LW5hbWUge1xuICAgIGZsZXgtZ3JvdzogMTtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuXG4gICAgJiA+IHAge1xuICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICBmbGV4LXdyYXA6IHdyYXA7XG5cbiAgICAgICAgJiA+IHNwYW4ge1xuICAgICAgICAgICAgQGluY2x1ZGUgZWxsaXBzaXMoKTtcbiAgICAgICAgfVxuXG4gICAgfVxuXG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 90602
/*!*******************************************************************!*\
  !*** ./src/addons/block/timeline/components/timeline/timeline.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBlockTimelineComponent: () => (/* binding */ AddonBlockTimelineComponent),
/* harmony export */   AddonBlockTimelineSort: () => (/* binding */ AddonBlockTimelineSort)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/block/classes/base-block-component */ 3484);
/* harmony import */ var _services_timeline__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/timeline */ 3374);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_courses_services_courses_helper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/courses/services/courses-helper */ 83219);
/* harmony import */ var _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/courses/services/courses */ 66110);
/* harmony import */ var _features_course_services_course_options_delegate__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/course/services/course-options-delegate */ 78765);
/* harmony import */ var _addons_block_timeline_classes_section__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @addons/block/timeline/classes/section */ 57296);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _events_events__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../events/events */ 92818);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @features/search/components/search-box/search-box */ 75357);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_combobox_combobox__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/components/combobox/combobox */ 7570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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























const _forTrack0 = ($index, $item) => $item.value;
const _forTrack1 = ($index, $item) => ($item.course == null ? null : $item.course.id) || $item.dateRange.from;
function AddonBlockTimelineComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-row", 2)(1, "ion-col")(2, "core-search-box", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayListener"]("searchTextChange", function AddonBlockTimelineComponent_Conditional_6_Template_core_search_box_searchTextChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayBindingSet"](ctx_r1.search, $event) || (ctx_r1.search = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayProperty"]("searchText", ctx_r1.search);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](3, 4, "addon.block_timeline.searchevents"))("spellcheck", false)("lengthCheck", 2);
  }
}
function AddonBlockTimelineComponent_For_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-select-option", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r3 = ctx.$implicit;
    const ɵ$index_26_r4 = ctx.$index;
    const ɵ$count_26_r5 = ctx.$count;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵclassProp"]("core-select-option-border-bottom", ɵ$index_26_r4 === ɵ$count_26_r5 - 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("value", option_r3.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 4, option_r3.name), " ");
  }
}
function AddonBlockTimelineComponent_For_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-select-option", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("value", option_r6.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 2, option_r6.name), " ");
  }
}
function AddonBlockTimelineComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-col", 9)(1, "core-search-box", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayListener"]("searchTextChange", function AddonBlockTimelineComponent_Conditional_18_Template_core_search_box_searchTextChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayBindingSet"](ctx_r1.search, $event) || (ctx_r1.search = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayProperty"]("searchText", ctx_r1.search);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 4, "addon.block_timeline.searchevents"))("spellcheck", false)("lengthCheck", 2);
  }
}
function AddonBlockTimelineComponent_For_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-select-option", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("value", option_r8.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 2, option_r8.name), " ");
  }
}
function AddonBlockTimelineComponent_For_25_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "addon-block-timeline-events", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("loadMore", function AddonBlockTimelineComponent_For_25_Conditional_0_Template_addon_block_timeline_events_loadMore_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r9);
      const section_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](section_r10.loadMore());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const section_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("events", section_r10.events())("showInlineCourse", ctx_r1.sort() === ctx_r1.AddonBlockTimelineSort.ByDates)("canLoadMore", section_r10.canLoadMore())("loadingMore", section_r10.loadingMore())("course", section_r10.course);
  }
}
function AddonBlockTimelineComponent_For_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](0, AddonBlockTimelineComponent_For_25_Conditional_0_Template, 1, 5, "addon-block-timeline-events", 13);
  }
  if (rf & 2) {
    const section_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](section_r10 ? 0 : -1);
  }
}
function AddonBlockTimelineComponent_ForEmpty_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](0, "core-empty-box", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](1, 1, "addon.block_timeline.noevents"));
  }
}
/**
 * Component to render a timeline block.
 */
class AddonBlockTimelineComponent extends _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_4__.CoreBlockBaseComponent {
  constructor() {
    var _this;
    super();
    _this = this;
    this.sortFormControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(AddonBlockTimelineSort.ByDates, {
      nonNullable: true
    });
    this.sort = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(this.sortFormControl.value, ...(ngDevMode ? [{
      debugName: "sort"
    }] : []));
    this.filterFormControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl("next30days" /* AddonBlockTimelineFilter.Next30Days */, {
      nonNullable: true
    });
    this.filter = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(this.filterFormControl.value, ...(ngDevMode ? [{
      debugName: "filter"
    }] : []));
    this.statusFilterOptions = [{
      value: "all" /* AddonBlockTimelineFilter.All */,
      name: 'core.all'
    }, {
      value: "overdue" /* AddonBlockTimelineFilter.Overdue */,
      name: 'addon.block_timeline.overdue'
    }];
    this.search = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)('', ...(ngDevMode ? [{
      debugName: "search"
    }] : []));
    this.courses = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)([], ...(ngDevMode ? [{
      debugName: "courses"
    }] : []));
    this.sections = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)([], ...(ngDevMode ? [{
      debugName: "sections"
    }] : []));
    this.init = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "init"
    }] : []));
    // Will prevent toast from showing the first time it loads.
    this.showUpdateToast = false;
    this.loaded = false;
    this.fetchContentDefaultError = 'Error getting timeline data.';
    this.sortOptions = Object.values(AddonBlockTimelineSort).map(value => ({
      value,
      name: `addon.block_timeline.${value}`
    }));
    this.dateFilterOptions = ["next7days" /* AddonBlockTimelineFilter.Next7Days */, "next30days" /* AddonBlockTimelineFilter.Next30Days */, "next3months" /* AddonBlockTimelineFilter.Next3Months */, "next6months" /* AddonBlockTimelineFilter.Next6Months */].map(value => ({
      value,
      name: `addon.block_timeline.${value}`
    }));
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.effect)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const filter = _this.filter();
      const search = _this.search();
      const sort = _this.sort();
      // This is probably not the best way to do this, but we need to wait for the sort and filters to be loaded
      // otherwise the effect is run twice since the formcontrols are initialized with default values.
      if (!_this.init()) {
        return;
      }
      (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.untracked)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        yield _this.loadSections(filter, sort, search ?? '');
      }));
    }));
  }
  get AddonBlockTimelineSort() {
    return AddonBlockTimelineSort;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getRequiredCurrentSite();
      const [sort, filter] = yield Promise.all([currentSite.getLocalSiteConfig(AddonBlockTimelineComponent.SORT_CONFIG_KEY, AddonBlockTimelineSort.ByDates), currentSite.getLocalSiteConfig(AddonBlockTimelineComponent.FILTER_CONFIG_KEY, "next30days" /* AddonBlockTimelineFilter.Next30Days */)]);
      _this2.sortFormControl.setValue(sort);
      _this2.filterFormControl.setValue(filter);
      // Null means search is not available.
      const search = currentSite.isVersionGreaterEqualThan('4.0') ? '' : null;
      _this2.search.set(search);
      _this2.init.set(true);
    })();
  }
  /**
   * Sort changed.
   *
   * @param sort New sort.
   */
  sortChanged(sort) {
    this.sort.set(sort);
    _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getRequiredCurrentSite().setLocalSiteConfig(AddonBlockTimelineComponent.SORT_CONFIG_KEY, sort);
  }
  /**
   * Filter changed.
   *
   * @param filter New filter.
   */
  filterChanged(filter) {
    this.filter.set(filter);
    _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getRequiredCurrentSite().setLocalSiteConfig(AddonBlockTimelineComponent.FILTER_CONFIG_KEY, filter);
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const courseIds = _this3.courses().map(course => course.id);
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.allPromises([_services_timeline__WEBPACK_IMPORTED_MODULE_5__.AddonBlockTimeline.invalidateActionEventsByTimesort(), _services_timeline__WEBPACK_IMPORTED_MODULE_5__.AddonBlockTimeline.invalidateActionEventsByCourses(), _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_8__.CoreCourses.invalidateUserCourses(), _features_course_services_course_options_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreCourseOptionsDelegate.clearAndInvalidateCoursesOptions(), _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_8__.CoreCourses.invalidateCoursesByField('ids', courseIds.join(','))]);
      _this3.courses.set([]);
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this4.loadSections(_this4.filter(), _this4.sort(), _this4.search() ?? '');
    })();
  }
  /**
   * Load sections using search parameters.
   *
   * @param filter Filter.
   * @param sort Sort.
   * @param search Search.
   */
  loadSections(filter, sort, search) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this5.loaded = false;
      const includeOverdue = filter === "overdue" /* AddonBlockTimelineFilter.Overdue */;
      const dateRange = AddonBlockTimelineComponent.FILTER_RANGES[filter];
      try {
        let sections = [];
        switch (sort) {
          case AddonBlockTimelineSort.ByDates:
            sections = yield _this5.getSectionsByDates(search, includeOverdue, dateRange);
            break;
          case AddonBlockTimelineSort.ByCourses:
            sections = yield _this5.getSectionsByCourse(search, includeOverdue, dateRange);
            break;
        }
        _this5.sections.set(sections);
        if (_this5.showUpdateToast) {
          const events = sections.reduce((acc, section) => acc + section.events().length, 0);
          _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_16__.CoreToasts.show({
            cssClass: 'sr-only',
            message: _singletons__WEBPACK_IMPORTED_MODULE_17__.Translate.instant('core.resultsfound', {
              $a: events
            })
          });
        }
      } catch (error) {
        // An error ocurred in the function, log the error and just resolve the observable so the workflow continues.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.showError(error, {
          default: _this5.fetchContentDefaultError
        });
        _this5.sections.set([]);
      } finally {
        _this5.loaded = true;
        _this5.showUpdateToast = true;
      }
    })();
  }
  /**
   * Get sections sorted by dates.
   *
   * @param search Search string.
   * @param overdue Whether to filter overdue events or not.
   * @param dateRange Date range to filter events by.
   * @returns Sections.
   */
  getSectionsByDates(search, overdue, dateRange) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const section = new _addons_block_timeline_classes_section__WEBPACK_IMPORTED_MODULE_10__.AddonBlockTimelineSection(search, overdue, dateRange);
      yield section.loadMore();
      return section.events().length > 0 ? [section] : [];
    })();
  }
  /**
   * Get sections sorted by courses.
   *
   * @param search Search string.
   * @param overdue Whether to filter overdue events or not.
   * @param dateRange Date range to filter events by.
   * @returns Sections.
   */
  getSectionsByCourse(search, overdue, dateRange) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let courses = _this6.courses();
      if (courses.length === 0) {
        // Load courses when sorting by courses unless they are already loaded and no empty.
        courses = yield _features_courses_services_courses_helper__WEBPACK_IMPORTED_MODULE_7__.CoreCoursesHelper.getUserCoursesWithOptions();
        _this6.courses.set(courses);
      }
      if (!courses || courses.length === 0) {
        return [];
      }
      // Do not filter courses by date because they can contain activities due.
      const courseIds = courses.map(course => course.id);
      const gracePeriod = yield _this6.getCoursesGracePeriod();
      const courseEvents = yield _services_timeline__WEBPACK_IMPORTED_MODULE_5__.AddonBlockTimeline.getActionEventsByCourses(courseIds, search);
      const sections = yield Promise.all(courses.filter(course => !course.hidden && !_features_courses_services_courses_helper__WEBPACK_IMPORTED_MODULE_7__.CoreCoursesHelper.isFutureCourse(course, gracePeriod.after, gracePeriod.before) && courseEvents[course.id].events.length > 0).map(/*#__PURE__*/function () {
        var _ref3 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (course) {
          const section = new _addons_block_timeline_classes_section__WEBPACK_IMPORTED_MODULE_10__.AddonBlockTimelineSection(search, overdue, dateRange, course);
          yield section.addEvents(courseEvents[course.id]);
          return section.events().length > 0 ? section : null;
        });
        return function (_x) {
          return _ref3.apply(this, arguments);
        };
      }()));
      return sections.filter(section => !!section);
    })();
  }
  /**
   * Get courses grace period for the current site.
   *
   * @returns Courses grace period.
   */
  getCoursesGracePeriod() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getRequiredCurrentSite();
        return {
          before: parseInt(yield currentSite.getConfig('coursegraceperiodbefore'), 10),
          after: parseInt(yield currentSite.getConfig('coursegraceperiodafter'), 10)
        };
      } catch {
        return {
          before: 0,
          after: 0
        };
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.SORT_CONFIG_KEY = 'AddonBlockTimelineSort', this.FILTER_CONFIG_KEY = 'AddonBlockTimelineFilter', this.FILTER_RANGES = {
    all: {
      from: -14
    },
    overdue: {
      from: -14,
      to: 1
    },
    next7days: {
      from: 0,
      to: 7
    },
    next30days: {
      from: 0,
      to: 30
    },
    next3months: {
      from: 0,
      to: 90
    },
    next6months: {
      from: 0,
      to: 180
    }
  }, this.ɵfac = function AddonBlockTimelineComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonBlockTimelineComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵdefineComponent"]({
    type: AddonBlockTimelineComponent,
    selectors: [["addon-block-timeline"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵInheritDefinitionFeature"]],
    decls: 27,
    vars: 20,
    consts: [[3, "sticky"], ["placeholderType", "column", "placeholderHeight", "120px", 3, "hideUntil", "placeholderLimit"], [1, "ion-hide-md-up", "addon-block-timeline-filter"], [1, "ion-justify-content-between", "ion-align-items-center", "addon-block-timeline-filter"], ["size", "auto"], [3, "selectionChange", "formControl", "label"], [1, "ion-text-wrap", 3, "core-select-option-border-bottom", "value"], ["disabled", "", "value", "disabled", 1, "ion-text-wrap", "core-select-option-title"], [1, "ion-text-wrap", 3, "value"], [1, "ion-hide-md-down"], ["icon", "fas-arrow-down-short-wide", 1, "no-border", 3, "selectionChange", "label", "formControl"], ["image", "assets/img/icons/courses.svg", 3, "message"], ["autocorrect", "off", "searchArea", "AddonBlockTimeline", 3, "searchTextChange", "searchText", "placeholder", "spellcheck", "lengthCheck"], [3, "events", "showInlineCourse", "canLoadMore", "loadingMore", "course"], [3, "loadMore", "events", "showInlineCourse", "canLoadMore", "loadingMore", "course"]],
    template: function AddonBlockTimelineComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item-divider", 0)(1, "ion-label")(2, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](5, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](6, AddonBlockTimelineComponent_Conditional_6_Template, 4, 6, "ion-row", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](7, "ion-row", 3)(8, "ion-col", 4)(9, "core-combobox", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](10, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("selectionChange", function AddonBlockTimelineComponent_Template_core_combobox_selectionChange_9_listener($event) {
          return ctx.filterChanged($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](11, AddonBlockTimelineComponent_For_12_Template, 3, 6, "ion-select-option", 6, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](13, "ion-select-option", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](14);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](15, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](16, AddonBlockTimelineComponent_For_17_Template, 3, 4, "ion-select-option", 8, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](18, AddonBlockTimelineComponent_Conditional_18_Template, 3, 6, "ion-col", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](19, "ion-col", 4)(20, "core-combobox", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](21, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("selectionChange", function AddonBlockTimelineComponent_Template_core_combobox_selectionChange_20_listener($event) {
          return ctx.sortChanged($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](22, AddonBlockTimelineComponent_For_23_Template, 3, 4, "ion-select-option", 8, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](24, AddonBlockTimelineComponent_For_25_Template, 1, 1, null, null, _forTrack1, false, AddonBlockTimelineComponent_ForEmpty_26_Template, 2, 3, "core-empty-box", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("sticky", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](4, 12, "addon.block_timeline.pluginname"));
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("hideUntil", ctx.loaded)("placeholderLimit", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx.search() !== null ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("formControl", ctx.filterFormControl)("label", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](10, 14, "addon.block_timeline.ariadayfilter"));
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](ctx.statusFilterOptions);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](15, 16, "addon.block_timeline.duedate"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](ctx.dateFilterOptions);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx.search() !== null ? 18 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](21, 18, "core.sortby"))("formControl", ctx.sortFormControl);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](ctx.sortOptions);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](ctx.sections());
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatus, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_19__.IonSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControlDirective, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_20__.CoreEmptyBoxComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_21__.CoreLoadingComponent, _core_components_combobox_combobox__WEBPACK_IMPORTED_MODULE_22__.CoreComboboxComponent, _features_search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_15__.CoreSearchBoxComponent, _events_events__WEBPACK_IMPORTED_MODULE_13__.AddonBlockTimelineEventsComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n[_nghost-%COMP%]   ion-item-divider[_ngcontent-%COMP%] {\n  --background: transparent;\n  --padding-start: 0;\n  --inner-padding-end: 0;\n}\n[_nghost-%COMP%]   ion-item-divider[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #18312f;\n  font-size: 18px;\n  font-weight: 800;\n}\n[_nghost-%COMP%]   ion-row.addon-block-timeline-filter[_ngcontent-%COMP%] {\n  margin: 10px 8px 6px;\n  padding: 0;\n}\n[_nghost-%COMP%]   ion-row.addon-block-timeline-filter[_ngcontent-%COMP%]   ion-col[_ngcontent-%COMP%] {\n  padding: 0;\n  margin-right: 2px;\n  margin-left: 2px;\n}\n[_nghost-%COMP%]   ion-row.addon-block-timeline-filter[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%], \n[_nghost-%COMP%]   ion-row.addon-block-timeline-filter[_ngcontent-%COMP%]   core-combobox[_ngcontent-%COMP%]     ion-button {\n  --border-width: 0;\n  --a11y-sizing-minTargetSize: 40px;\n  margin: 0;\n}\n[_nghost-%COMP%]   ion-row.addon-block-timeline-filter[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%]   .select-icon[_ngcontent-%COMP%], \n[_nghost-%COMP%]   ion-row.addon-block-timeline-filter[_ngcontent-%COMP%]   core-combobox[_ngcontent-%COMP%]     ion-button .select-icon {\n  display: none;\n}\n[_nghost-%COMP%]   ion-row.addon-block-timeline-filter[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%], \n[_nghost-%COMP%]   ion-row.addon-block-timeline-filter[_ngcontent-%COMP%]   core-combobox[_ngcontent-%COMP%]     ion-button ion-icon {\n  font-size: var(--mdl-typography-icon-fontSize-md);\n}\n[_nghost-%COMP%]   ion-row.addon-block-timeline-filter[_ngcontent-%COMP%]   core-combobox[_ngcontent-%COMP%]     ion-select {\n  margin: 0;\n  --a11y-sizing-minTargetSize: 40px;\n}\n[_nghost-%COMP%]   ion-row.addon-block-timeline-filter[_ngcontent-%COMP%]   core-search-box[_ngcontent-%COMP%] {\n  padding: 0;\n  margin: 0;\n  --height: 40px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvYmxvY2svdGltZWxpbmUvY29tcG9uZW50cy90aW1lbGluZS90aW1lbGluZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksY0FBQTtBQUNKO0FBQ0k7RUFDSSx5QkFBQTtFQUNBLGtCQUFBO0VBQ0Esc0JBQUE7QUFDUjtBQUNRO0VBQ0ksY0FBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtBQUNaO0FBR0k7RUFDSSxvQkFBQTtFQUNBLFVBQUE7QUFEUjtBQUdRO0VBQ0ksVUFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7QUFEWjtBQUlROztFQUVJLGlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxTQUFBO0FBRlo7QUFJWTs7RUFDSSxhQUFBO0FBRGhCO0FBR1k7O0VBQ0ksaURBQUE7QUFBaEI7QUFJUTtFQUNJLFNBQUE7RUFDQSxpQ0FBQTtBQUZaO0FBS087RUFDSyxVQUFBO0VBQ0EsU0FBQTtFQUNBLGNBQUE7QUFIWiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICBkaXNwbGF5OiBibG9jaztcblxuICAgIGlvbi1pdGVtLWRpdmlkZXIge1xuICAgICAgICAtLWJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICAgICAgICAtLXBhZGRpbmctc3RhcnQ6IDA7XG4gICAgICAgIC0taW5uZXItcGFkZGluZy1lbmQ6IDA7XG5cbiAgICAgICAgaDIge1xuICAgICAgICAgICAgY29sb3I6ICMxODMxMmY7XG4gICAgICAgICAgICBmb250LXNpemU6IDE4cHg7XG4gICAgICAgICAgICBmb250LXdlaWdodDogODAwO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgaW9uLXJvdy5hZGRvbi1ibG9jay10aW1lbGluZS1maWx0ZXIge1xuICAgICAgICBtYXJnaW46IDEwcHggOHB4IDZweDtcbiAgICAgICAgcGFkZGluZzogMDtcblxuICAgICAgICBpb24tY29sIHtcbiAgICAgICAgICAgIHBhZGRpbmc6IDA7XG4gICAgICAgICAgICBtYXJnaW4tcmlnaHQ6IDJweDtcbiAgICAgICAgICAgIG1hcmdpbi1sZWZ0OiAycHg7XG4gICAgICAgIH1cblxuICAgICAgICBpb24tYnV0dG9uLFxuICAgICAgICBjb3JlLWNvbWJvYm94IDo6bmctZGVlcCBpb24tYnV0dG9uIHtcbiAgICAgICAgICAgIC0tYm9yZGVyLXdpZHRoOiAwO1xuICAgICAgICAgICAgLS1hMTF5LXNpemluZy1taW5UYXJnZXRTaXplOiA0MHB4O1xuICAgICAgICAgICAgbWFyZ2luOiAwO1xuXG4gICAgICAgICAgICAuc2VsZWN0LWljb24ge1xuICAgICAgICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpb24taWNvbiB7XG4gICAgICAgICAgICAgICAgZm9udC1zaXplOiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1pY29uLWZvbnRTaXplLW1kKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGNvcmUtY29tYm9ib3ggOjpuZy1kZWVwIGlvbi1zZWxlY3Qge1xuICAgICAgICAgICAgbWFyZ2luOiAwO1xuICAgICAgICAgICAgLS1hMTF5LXNpemluZy1taW5UYXJnZXRTaXplOiA0MHB4O1xuICAgICAgICB9XG5cbiAgICAgICBjb3JlLXNlYXJjaC1ib3gge1xuICAgICAgICAgICAgcGFkZGluZzogMDtcbiAgICAgICAgICAgIG1hcmdpbjogMDtcbiAgICAgICAgICAgIC0taGVpZ2h0OiA0MHB4O1xuICAgICAgICB9XG4gICAgfVxuXG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"],
    changeDetection: 0
  })))();
}
/**
 * Sort options.
 */
_staticBlock();
var AddonBlockTimelineSort;
(function (AddonBlockTimelineSort) {
  AddonBlockTimelineSort["ByDates"] = "sortbydates";
  AddonBlockTimelineSort["ByCourses"] = "sortbycourses";
})(AddonBlockTimelineSort || (AddonBlockTimelineSort = {}));

/***/ },

/***/ 3374
/*!********************************************************!*\
  !*** ./src/addons/block/timeline/services/timeline.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBlockTimeline: () => (/* binding */ AddonBlockTimeline),
/* harmony export */   AddonBlockTimelineProvider: () => (/* binding */ AddonBlockTimelineProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _core_utils_dayjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/utils/dayjs */ 94339);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;




/**
 * Service that provides some features regarding course overview.
 */
class AddonBlockTimelineProvider {
  // Cache key was maintained from block myoverview when blocks were splitted.

  /**
   * Get calendar action events for the given course.
   *
   * @param courseId Only events in this course.
   * @param afterEventId The last seen event id.
   * @param searchValue The value a user wishes to search against.
   * @param siteId Site ID. If not defined, use current site.
   * @returns Promise resolved when the info is retrieved.
   */
  getActionEventsByCourse(_x, _x2) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (courseId, afterEventId, searchValue = '', siteId) {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getSite(siteId);
      const time = _this.getDayStart(-14); // Check two weeks ago.
      const data = {
        timesortfrom: time,
        courseid: courseId,
        limitnum: AddonBlockTimelineProvider.EVENTS_LIMIT_PER_COURSE
      };
      if (afterEventId) {
        data.aftereventid = afterEventId;
      }
      const preSets = {
        cacheKey: _this.getActionEventsByCourseCacheKey(courseId)
      };
      if (searchValue != '') {
        data.searchvalue = searchValue;
        preSets.getFromCache = false;
      }
      const courseEvents = yield site.read('core_calendar_get_action_events_by_course', data, preSets);
      return _this.treatCourseEvents(courseEvents, time);
    }).apply(this, arguments);
  }
  /**
   * Get cache key for get calendar action events for the given course value WS call.
   *
   * @param courseId Only events in this course.
   * @returns Cache key.
   */
  getActionEventsByCourseCacheKey(courseId) {
    return `${this.getActionEventsByCoursesCacheKey()}:${courseId}`;
  }
  /**
   * Get calendar action events for a given list of courses.
   *
   * @param courseIds Course IDs.
   * @param searchValue The value a user wishes to search against.
   * @param siteId Site ID. If not defined, use current site.
   * @returns Promise resolved when the info is retrieved.
   */
  getActionEventsByCourses(_x3) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (courseIds, searchValue = '', siteId) {
      if (courseIds.length === 0) {
        return {};
      }
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getSite(siteId);
      const time = _this2.getDayStart(-14); // Check two weeks ago.
      const data = {
        timesortfrom: time,
        courseids: courseIds,
        limitnum: AddonBlockTimelineProvider.EVENTS_LIMIT_PER_COURSE
      };
      const preSets = {
        cacheKey: _this2.getActionEventsByCoursesCacheKey()
      };
      if (searchValue != '') {
        data.searchvalue = searchValue;
        preSets.getFromCache = false;
      }
      const events = yield site.read('core_calendar_get_action_events_by_courses', data, preSets);
      const courseEvents = {};
      events.groupedbycourse.forEach(course => {
        courseEvents[course.courseid] = _this2.treatCourseEvents(course, time);
      });
      return courseEvents;
    }).apply(this, arguments);
  }
  /**
   * Get cache key for get calendar action events for a given list of courses value WS call.
   *
   * @returns Cache key.
   */
  getActionEventsByCoursesCacheKey() {
    return `${AddonBlockTimelineProvider.ROOT_CACHE_KEY}bycourse`;
  }
  /**
   * Get calendar action events based on the timesort value.
   *
   * @param afterEventId The last seen event id.
   * @param searchValue The value a user wishes to search against.
   * @param siteId Site ID. If not defined, use current site.
   * @returns Promise resolved when the info is retrieved.
   */
  getActionEventsByTimesort(_x4) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (afterEventId, searchValue = '', siteId) {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getSite(siteId);
      const timesortfrom = _this3.getDayStart(-14); // Check two weeks ago.
      const limitnum = AddonBlockTimelineProvider.EVENTS_LIMIT;
      const data = {
        timesortfrom,
        limitnum,
        limittononsuspendedevents: true
      };
      if (afterEventId) {
        data.aftereventid = afterEventId;
      }
      const preSets = {
        cacheKey: _this3.getActionEventsByTimesortCacheKey(afterEventId, limitnum),
        getCacheUsingCacheKey: true,
        uniqueCacheKey: true
      };
      if (searchValue != '') {
        data.searchvalue = searchValue;
        preSets.getFromCache = false;
        preSets.cacheKey += `:${searchValue}`;
      }
      const result = yield site.read('core_calendar_get_action_events_by_timesort', data, preSets);
      const lastEventId = result.events.length >= limitnum ? result.lastid : undefined;
      // Filter events by time in case it uses cache.
      const events = result.events.filter(element => element.timesort >= timesortfrom);
      return {
        events,
        lastEventId,
        canLoadMore: lastEventId !== undefined
      };
    }).apply(this, arguments);
  }
  /**
   * Get prefix cache key for calendar action events based on the timesort value WS calls.
   *
   * @returns Cache key.
   */
  getActionEventsByTimesortPrefixCacheKey() {
    return `${AddonBlockTimelineProvider.ROOT_CACHE_KEY}bytimesort:`;
  }
  /**
   * Get cache key for get calendar action events based on the timesort value WS call.
   *
   * @param afterEventId The last seen event id.
   * @param limit Limit num of the call.
   * @returns Cache key.
   */
  getActionEventsByTimesortCacheKey(afterEventId, limit) {
    afterEventId = afterEventId || 0;
    limit = limit || 0;
    return `${this.getActionEventsByTimesortPrefixCacheKey() + afterEventId}:${limit}`;
  }
  /**
   * Invalidates get calendar action events for a given list of courses WS call.
   *
   * @param siteId Site ID to invalidate. If not defined, use current site.
   */
  invalidateActionEventsByCourses(siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getSite(siteId);
      yield site.invalidateWsCacheForKeyStartingWith(_this4.getActionEventsByCoursesCacheKey());
    })();
  }
  /**
   * Invalidates get calendar action events based on the timesort value WS call.
   *
   * @param siteId Site ID to invalidate. If not defined, use current site.
   */
  invalidateActionEventsByTimesort(siteId) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getSite(siteId);
      yield site.invalidateWsCacheForKeyStartingWith(_this5.getActionEventsByTimesortPrefixCacheKey());
    })();
  }
  /**
   * Handles course events, filtering and treating if more can be loaded.
   *
   * @param course Object containing response course events info.
   * @param timeFrom Current time to filter events from.
   * @returns Object with course events and whether more events can be loaded.
   */
  treatCourseEvents(course, timeFrom) {
    const lastEventId = course.events.length >= AddonBlockTimelineProvider.EVENTS_LIMIT_PER_COURSE ? course.lastid : undefined;
    const canLoadMore = lastEventId !== undefined;
    // Filter events by time in case it uses cache.
    course.events = course.events.filter(element => element.timesort >= timeFrom);
    return {
      events: course.events,
      lastEventId,
      canLoadMore
    };
  }
  /**
   * Returns the timestamp at the start of the day with an optional offset.
   *
   * @param daysOffset Offset days to add or substract.
   * @returns timestamp.
   */
  getDayStart(daysOffset = 0) {
    return (0,_core_utils_dayjs__WEBPACK_IMPORTED_MODULE_2__.dayjs)().startOf('day').add(daysOffset, 'days').unix();
  }
  static #_ = (() => _staticBlock = () => (this.ROOT_CACHE_KEY = 'myoverview:', this.EVENTS_LIMIT = 20, this.EVENTS_LIMIT_PER_COURSE = 10, this.ɵfac = function AddonBlockTimelineProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonBlockTimelineProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
    token: AddonBlockTimelineProvider,
    factory: AddonBlockTimelineProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonBlockTimeline = (0,_singletons__WEBPACK_IMPORTED_MODULE_3__.makeSingleton)(AddonBlockTimelineProvider);

/***/ }

}]);
//# sourceMappingURL=src_addons_block_timeline_components_timeline_timeline_ts.js.map