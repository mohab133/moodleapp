"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_assign_pages_submission-review_submission-review_ts-src_core_classes_items-man-a31a22"],{

/***/ 16837
/*!****************************************************************************!*\
  !*** ./src/addons/mod/assign/pages/submission-review/submission-review.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModAssignSubmissionReviewPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/items-management/swipe-navigation-items-manager */ 52266);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _classes_submissions_source__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../classes/submissions-source */ 65045);
/* harmony import */ var _components_submission_submission__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/submission/submission */ 81679);
/* harmony import */ var _services_assign__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../services/assign */ 5505);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../constants */ 66016);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/directives/swipe-navigation */ 28988);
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






















function AddonModAssignSubmissionReviewPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](0, "addon-mod-assign-submission", 8);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("courseId", ctx_r0.courseId)("moduleId", ctx_r0.moduleId)("submitId", ctx_r0.submitId)("blindId", ctx_r0.blindId);
  }
}
/**
 * Page that displays a submission.
 */
class AddonModAssignSubmissionReviewPage {
  constructor() {
    this.submissionComponent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_submission_submission__WEBPACK_IMPORTED_MODULE_9__.AddonModAssignSubmissionComponent, ...(ngDevMode ? [{
      debugName: "submissionComponent"
    }] : []));
    this.title = ''; // Title to display.
    this.loaded = false; // Whether data has been loaded.
    this.canSaveGrades = false; // Whether the user can save grades.
    this.blindMarking = false; // Whether it uses blind marking.
    this.forceLeave = false; // To allow leaving the page without checking for changes.
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_3__.ActivatedRoute);
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_11__.CoreTime.once(() => {
      if (!this.assign) {
        return;
      }
      const id = this.blindMarking ? this.blindId : this.submitId;
      const paramName = this.blindMarking ? 'blindid' : 'userid';
      _services_analytics__WEBPACK_IMPORTED_MODULE_12__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_12__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'mod_assign_get_submission_status',
        name: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.mod_assign.subpagetitle', {
          contextname: this.assign.name,
          subpage: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.mod_assign.grading')
        }),
        data: {
          id,
          assignid: this.assign.id,
          category: _constants__WEBPACK_IMPORTED_MODULE_16__.ADDON_MOD_ASSIGN_MODNAME
        },
        url: `/mod/assign/view.php?id=${this.assign.cmid}&action=grader&${paramName}=${id}`
      });
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.routeSubscription = this.route.queryParams.subscribe(() => {
      try {
        this.moduleId = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRequiredRouteNumberParam('cmId');
        this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        this.submitId = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteNumberParam('submitId') || 0;
        this.blindId = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteNumberParam('blindId');
        const groupId = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRequiredRouteNumberParam('groupId');
        const selectedStatus = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteParam('selectedStatus');
        const submissionsSource = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_4__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_classes_submissions_source__WEBPACK_IMPORTED_MODULE_8__.AddonModAssignSubmissionsSource, [this.courseId, this.moduleId, selectedStatus]);
        this.submissions?.destroy();
        submissionsSource.groupId = groupId;
        this.submissions = new AddonModAssignSubmissionSwipeItemsManager(submissionsSource);
        this.submissions.start();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.back();
        return;
      }
      this.fetchSubmission().finally(() => {
        this.logView();
        this.loaded = true;
      });
    });
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.submissions?.destroy();
    this.routeSubscription?.unsubscribe();
  }
  /**
   * Get the submission.
   *
   * @returns Promise resolved when done.
   */
  fetchSubmission() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.assign = yield _services_assign__WEBPACK_IMPORTED_MODULE_10__.AddonModAssign.getAssignment(_this.courseId, _this.moduleId);
      _this.title = _this.assign.name;
      _this.blindMarking = !!_this.assign.blindmarking && !_this.assign.revealidentities;
      const gradeInfo = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getModuleBasicGradeInfo(_this.moduleId);
      if (!gradeInfo) {
        return;
      }
      // Grades can be saved if simple grading.
      if (gradeInfo.advancedgrading && gradeInfo.advancedgrading[0] && gradeInfo.advancedgrading[0].method !== undefined) {
        const method = gradeInfo.advancedgrading[0].method || 'simple';
        _this.canSaveGrades = method === 'simple';
      } else {
        _this.canSaveGrades = true;
      }
    })();
  }
  /**
   * Refresh all the data.
   *
   * @returns Promise resolved when done.
   */
  refreshAllData() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_10__.AddonModAssign.invalidateAssignmentData(_this2.courseId));
      if (_this2.assign) {
        promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_10__.AddonModAssign.invalidateSubmissionData(_this2.assign.id));
        promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_10__.AddonModAssign.invalidateAssignmentUserMappingsData(_this2.assign.id));
        promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_10__.AddonModAssign.invalidateSubmissionStatusData(_this2.assign.id, _this2.submitId, undefined, _this2.blindMarking));
      }
      try {
        yield Promise.all(promises);
      } finally {
        _this2.submissionComponent()?.invalidateAndRefresh(true);
        yield _this2.fetchSubmission();
      }
    })();
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   */
  refreshSubmission(refresher) {
    this.refreshAllData().finally(() => {
      refresher?.complete();
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignSubmissionReviewPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignSubmissionReviewPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵdefineComponent"]({
    type: AddonModAssignSubmissionReviewPage,
    selectors: [["page-addon-mod-assign-submission-review"]],
    viewQuery: function AddonModAssignSubmissionReviewPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵviewQuerySignal"](ctx.submissionComponent, _components_submission_submission__WEBPACK_IMPORTED_MODULE_9__.AddonModAssignSubmissionComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵqueryAdvance"]();
      }
    },
    decls: 15,
    vars: 14,
    consts: [["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], [3, "core-swipe-navigation"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [3, "courseId", "moduleId", "submitId", "blindId"]],
    template: function AddonModAssignSubmissionReviewPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](7, "core-format-text", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](8, "ion-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](9, "ion-content", 4)(10, "ion-refresher", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵlistener"]("ionRefresh", function AddonModAssignSubmissionReviewPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          return ctx.refreshSubmission($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](11, "ion-refresher-content", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](13, "core-loading", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditionalCreate"](14, AddonModAssignSubmissionReviewPage_Conditional_14_Template, 1, 4, "addon-mod-assign-submission", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.moduleId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("core-swipe-navigation", ctx.submissions);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](12, 12, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditional"](ctx.loaded ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_15__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonBackButton, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_19__.CoreLoadingComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_20__.CoreFormatTextDirective, _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_21__.CoreSwipeNavigationDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_22__.CoreContentDirective, _components_submission_submission__WEBPACK_IMPORTED_MODULE_9__.AddonModAssignSubmissionComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__.TranslatePipe],
    encapsulation: 2
  })))();
}
/**
 * Helper to manage swiping within a collection of submissions.
 */
_staticBlock();
class AddonModAssignSubmissionSwipeItemsManager extends _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_5__.CoreSwipeNavigationItemsManager {
  /**
   * @inheritdoc
   */
  getSelectedItemPathFromRoute(route) {
    return _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteParams(route).submitId;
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
//# sourceMappingURL=src_addons_mod_assign_pages_submission-review_submission-review_ts-src_core_classes_items-man-a31a22.js.map