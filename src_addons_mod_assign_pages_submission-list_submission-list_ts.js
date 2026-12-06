"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_assign_pages_submission-list_submission-list_ts"],{

/***/ 91005
/*!************************************************************************!*\
  !*** ./src/addons/mod/assign/pages/submission-list/submission-list.ts ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModAssignSubmissionListPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../core/components/split-view/split-view */ 29492);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _classes_submissions_source__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../classes/submissions-source */ 65045);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../constants */ 66016);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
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























const _forTrack0 = ($index, $item) => $item.id;
function AddonModAssignSubmissionListPage_For_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](0, "core-user-avatar", 11);
  }
  if (rf & 2) {
    const submission_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("user", submission_r2)("linkProfile", false);
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](0, "core-user-avatar", 12);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("linkProfile", false);
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](0);
  }
  if (rf & 2) {
    const submission_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", submission_r2.userfullname, " ");
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const submission_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](1, 2, "addon.mod_assign.hiddenuser"), " ", submission_r2.blindid, " ");
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](1, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const submission_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2).$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("text", submission_r2.groupname)("contextInstanceId", ctx_r2.courseId);
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_7_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.noteam"), " ");
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_7_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.multipleteams"), " ");
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionListPage_For_18_Conditional_7_Conditional_2_Conditional_0_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionListPage_For_18_Conditional_7_Conditional_2_Conditional_1_Template, 3, 3, "span", 16);
  }
  if (rf & 2) {
    const submission_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](submission_r2.noGroups && !submission_r2.blindid ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](submission_r2.manyGroups && !submission_r2.blindid ? 1 : -1);
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.defaultteam"), " ");
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionListPage_For_18_Conditional_7_Conditional_1_Template, 2, 2, "span", 14)(2, AddonModAssignSubmissionListPage_For_18_Conditional_7_Conditional_2_Template, 2, 2)(3, AddonModAssignSubmissionListPage_For_18_Conditional_7_Conditional_3_Template, 3, 3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const submission_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](submission_r2.groupname ? 1 : ctx_r2.assign.preventsubmissionnotingroup ? 2 : 3);
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "p")(1, "ion-badge", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const submission_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("color", submission_r2.statusColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", submission_r2.statusTranslated, " ");
  }
}
function AddonModAssignSubmissionListPage_For_18_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "p")(1, "ion-badge", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const submission_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("color", submission_r2.gradingColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 2, submission_r2.gradingStatusTranslationId), " ");
  }
}
function AddonModAssignSubmissionListPage_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function AddonModAssignSubmissionListPage_For_18_Template_ion_item_click_0_listener() {
      const submission_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵresetView"](ctx_r2.submissions.select(submission_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionListPage_For_18_Conditional_1_Template, 1, 2, "core-user-avatar", 11)(2, AddonModAssignSubmissionListPage_For_18_Conditional_2_Template, 1, 1, "core-user-avatar", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](3, "ion-label")(4, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](5, AddonModAssignSubmissionListPage_For_18_Conditional_5_Template, 1, 1)(6, AddonModAssignSubmissionListPage_For_18_Conditional_6_Template, 2, 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](7, AddonModAssignSubmissionListPage_For_18_Conditional_7_Template, 4, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](8, AddonModAssignSubmissionListPage_For_18_Conditional_8_Template, 3, 2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](9, AddonModAssignSubmissionListPage_For_18_Conditional_9_Template, 4, 4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const submission_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵattribute"]("aria-current", ctx_r2.submissions.getItemAriaCurrent(submission_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](submission_r2.userfullname ? 1 : 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](submission_r2.userfullname ? 5 : 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx_r2.assign && ctx_r2.assign.teamsubmission ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](submission_r2.statusTranslated ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](submission_r2.gradingStatusTranslationId ? 9 : -1);
  }
}
function AddonModAssignSubmissionListPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](0, "core-empty-box", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](1, 1, "addon.mod_assign.submissionstatus_"));
  }
}
/**
 * Page that displays a list of submissions of an assignment.
 */
class AddonModAssignSubmissionListPage {
  constructor() {
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent);
    this.title = '';
    // Update data if some grade changes.
    this.gradedObserver = _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_11__.ADDON_MOD_ASSIGN_GRADED_EVENT, data => {
      if (this.submissions.loaded && this.submissions.getSource().assign && data.assignmentId == this.submissions.getSource().assign?.id && data.userId == _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteUserId()) {
        // Grade changed, refresh the data.
        this.refreshAllData(true);
      }
    }, _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId());
    // Refresh data if this assign is synchronized.
    const events = [_constants__WEBPACK_IMPORTED_MODULE_11__.ADDON_MOD_ASSIGN_AUTO_SYNCED, _constants__WEBPACK_IMPORTED_MODULE_11__.ADDON_MOD_ASSIGN_MANUAL_SYNCED];
    this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.onMultiple(events, data => {
      if (!this.submissions.loaded || 'context' in data && data.context === 'submission-list') {
        return;
      }
      this.refreshAllData(false);
    }, _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId());
    try {
      const moduleId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRequiredRouteNumberParam('cmId');
      const courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      const groupId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRouteNumberParam('groupId') || 0;
      const selectedStatus = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRouteParam('status');
      const submissionsSource = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_classes_submissions_source__WEBPACK_IMPORTED_MODULE_9__.AddonModAssignSubmissionsSource, [courseId, moduleId, selectedStatus]);
      submissionsSource.groupId = groupId;
      this.sourceUnsubscribe = submissionsSource.addListener({
        onItemsUpdated: () => {
          this.title = this.submissions.getSource().assign?.name || this.title;
        }
      });
      this.submissions = new _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_2__.CoreListItemsManager(submissionsSource, AddonModAssignSubmissionListPage);
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.back();
      return;
    }
  }
  get assign() {
    return this.submissions.getSource().assign;
  }
  get groupInfo() {
    return this.submissions.getSource().groupInfo;
  }
  get moduleId() {
    return this.submissions.getSource().moduleId;
  }
  get courseId() {
    return this.submissions.getSource().courseId;
  }
  get groupId() {
    return this.submissions.getSource().groupId;
  }
  set groupId(value) {
    this.submissions.getSource().groupId = value;
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    const selectedStatus = this.submissions.getSource().selectedStatus;
    this.title = _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant(selectedStatus ? selectedStatus === "needgrading" /* AddonModAssignListFilterName.NEED_GRADING */ ? 'addon.mod_assign.numberofsubmissionsneedgrading' : `addon.mod_assign.submissionstatus_${selectedStatus}` : 'addon.mod_assign.numberofparticipants');
    this.fetchAssignment(true).finally(() => {
      this.submissions.start(this.splitView());
    });
  }
  /**
   * Fetch assignment data.
   *
   * @param sync Whether to try to synchronize data.
   * @returns Promise resolved when done.
   */
  fetchAssignment() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false) {
      try {
        yield _this.submissions.getSource().loadAssignment(sync);
        if (!_this.assign) {
          return;
        }
        _services_analytics__WEBPACK_IMPORTED_MODULE_10__.CoreAnalytics.logEvent({
          type: _services_analytics__WEBPACK_IMPORTED_MODULE_10__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
          ws: 'mod_assign_get_submissions',
          name: _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('addon.mod_assign.subpagetitle', {
            contextname: _this.assign.name,
            subpage: _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('addon.mod_assign.grading')
          }),
          data: {
            assignid: _this.assign.id,
            category: _constants__WEBPACK_IMPORTED_MODULE_11__.ADDON_MOD_ASSIGN_MODNAME
          },
          url: `/mod/assign/view.php?id=${_this.assign.cmid}&action=grading`
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error, {
          default: 'Error getting assigment data.'
        });
      }
    }).apply(this, arguments);
  }
  /**
   * Refresh all the data.
   *
   * @param sync Whether to try to synchronize data.
   * @returns Promise resolved when done.
   */
  refreshAllData(sync) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this2.submissions.getSource().invalidateCache();
      } finally {
        _this2.fetchAssignment(sync);
      }
    })();
  }
  /**
   * Refresh the list.
   *
   * @param refresher Refresher.
   */
  refreshList(refresher) {
    this.refreshAllData(true).finally(() => {
      refresher?.complete();
    });
  }
  /**
   * Reload submissions list.
   */
  reloadSubmissions() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this3.submissions.reload();
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.gradedObserver?.off();
    this.syncObserver?.off();
    this.submissions.destroy();
    this.sourceUnsubscribe && this.sourceUnsubscribe();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignSubmissionListPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignSubmissionListPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineComponent"]({
    type: AddonModAssignSubmissionListPage,
    selectors: [["page-addon-mod-assign-submission-list"]],
    viewQuery: function AddonModAssignSubmissionListPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵqueryAdvance"]();
      }
    },
    decls: 20,
    vars: 16,
    consts: [["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [3, "selectedChange", "groupInfo", "selected", "courseId"], ["button", "", 1, "ion-text-wrap", 3, "detail"], ["icon", "fas-file-signature", 3, "message"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["slot", "start", 3, "user", "linkProfile"], ["slot", "start", 3, "linkProfile"], [1, "item-heading"], [1, "core-groupname"], ["contextLevel", "course", 3, "text", "contextInstanceId"], [1, "text-danger"], [1, "ion-text-start", "ion-text-wrap", 3, "color"]],
    template: function AddonModAssignSubmissionListPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](7, "core-format-text", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](8, "ion-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](9, "ion-content")(10, "core-split-view")(11, "ion-refresher", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("ionRefresh", function AddonModAssignSubmissionListPage_Template_ion_refresher_ionRefresh_11_listener($event) {
          return ctx.refreshList($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](12, "ion-refresher-content", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](14, "core-loading", 6)(15, "ion-list")(16, "core-group-selector", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtwoWayListener"]("selectedChange", function AddonModAssignSubmissionListPage_Template_core_group_selector_selectedChange_16_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtwoWayBindingSet"](ctx.groupId, $event) || (ctx.groupId = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("selectedChange", function AddonModAssignSubmissionListPage_Template_core_group_selector_selectedChange_16_listener() {
          return ctx.reloadSubmissions();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrepeaterCreate"](17, AddonModAssignSubmissionListPage_For_18_Template, 10, 7, "ion-item", 8, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](19, AddonModAssignSubmissionListPage_Conditional_19_Template, 2, 3, "core-empty-box", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](4, 12, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.moduleId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("disabled", !ctx.submissions.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](13, 14, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("hideUntil", ctx.submissions.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("groupInfo", ctx.groupInfo);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtwoWayProperty"]("selected", ctx.groupId);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrepeater"](ctx.submissions.items);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](!ctx.submissions || ctx.submissions.empty ? 19 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_13__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonBackButton, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_17__.CoreEmptyBoxComponent, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_18__.CoreGroupSelectorComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_19__.CoreLoadingComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_20__.CoreUserAvatarComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_21__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_22__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_assign_pages_submission-list_submission-list_ts.js.map