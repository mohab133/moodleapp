"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["common"],{

/***/ 57648
/*!*********************************************************!*\
  !*** ./src/addons/badges/classes/user-badges-source.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBadgesUserBadgesSource: () => (/* binding */ AddonBadgesUserBadgesSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _services_badges__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/badges */ 70548);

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
 * Provides a collection of user badges.
 */
class AddonBadgesUserBadgesSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  constructor(courseId, userId) {
    super();
    this.courseId = courseId;
    this.userId = userId;
  }
  /**
   * @inheritdoc
   */
  getItemPath(badge) {
    return badge.uniquehash;
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams() {
    return {
      courseId: this.courseId,
      userId: this.userId
    };
  }
  /**
   * @inheritdoc
   */
  loadPageItems() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const badges = yield _services_badges__WEBPACK_IMPORTED_MODULE_2__.AddonBadges.getUserBadges(_this.courseId, _this.userId);
      return {
        items: badges
      };
    })();
  }
}

/***/ },

/***/ 90137
/*!******************************************************!*\
  !*** ./src/addons/calendar/classes/events-source.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonCalendarEventsSource: () => (/* binding */ AddonCalendarEventsSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);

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
 * Provides a collection of calendar events.
 */
class AddonCalendarEventsSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  constructor(date) {
    super();
    this.events = [];
    this.date = date;
  }
  /**
   * Set events.
   *
   * @param events Events.
   */
  setEvents(events) {
    this.events = events;
  }
  /**
   * @inheritdoc
   */
  loadPageItems() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return {
        items: _this.events.slice(0)
      };
    })();
  }
  /**
   * @inheritdoc
   */
  getItemPath(event) {
    return event.id.toString();
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams() {
    return {
      date: this.date
    };
  }
}

/***/ },

/***/ 74094
/*!********************************************************************************!*\
  !*** ./src/addons/competency/classes/competency-course-competencies-source.ts ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonCompetencyCourseCompetenciesSource: () => (/* binding */ AddonCompetencyCourseCompetenciesSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_competency__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/competency */ 41140);
/* harmony import */ var _services_competency_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/competency-helper */ 8657);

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
 * Provides a collection of course competencies.
 */
class AddonCompetencyCourseCompetenciesSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  /**
   * @inheritdoc
   */
  static getSourceId(courseId, userId) {
    return `${courseId}-${userId || 'current-user'}`;
  }
  constructor(courseId, userId) {
    super();
    this.courseId = courseId;
    this.userId = userId;
  }
  /**
   * @inheritdoc
   */
  getItemPath(competency) {
    return String(competency.competency.id);
  }
  /**
   * @inheritdoc
   */
  load() {
    var _superprop_getLoad = () => super.load,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.dirty || !_this.courseCompetencies) {
        yield _this.loadCourseCompetencies();
      }
      yield _superprop_getLoad().call(_this);
    })();
  }
  /**
   * Invalidate course cache.
   */
  invalidateCache() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_2__.CorePromiseUtils.ignoreErrors(_services_competency__WEBPACK_IMPORTED_MODULE_3__.AddonCompetency.invalidateCourseCompetencies(_this2.courseId, _this2.userId));
    })();
  }
  /**
   * @inheritdoc
   */
  loadPageItems() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.courseCompetencies) {
        throw new Error('Can\'t load competencies without course data');
      }
      return {
        items: _this3.courseCompetencies.competencies
      };
    })();
  }
  /**
   * Load competencies.
   */
  loadCourseCompetencies() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      [_this4.courseCompetencies, _this4.user] = yield Promise.all([_services_competency__WEBPACK_IMPORTED_MODULE_3__.AddonCompetency.getCourseCompetencies(_this4.courseId, _this4.userId), _services_competency_helper__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyHelper.getProfile(_this4.userId)]);
    })();
  }
}

/***/ },

/***/ 71852
/*!******************************************************************************!*\
  !*** ./src/addons/competency/classes/competency-plan-competencies-source.ts ***!
  \******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonCompetencyPlanCompetenciesSource: () => (/* binding */ AddonCompetencyPlanCompetenciesSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_competency__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/competency */ 41140);
/* harmony import */ var _services_competency_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/competency-helper */ 8657);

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
 * Provides a collection of plan competencies.
 */
class AddonCompetencyPlanCompetenciesSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  constructor(planId) {
    super();
    this.planId = planId;
  }
  /**
   * @inheritdoc
   */
  getItemPath(competency) {
    return String(competency.competency.id);
  }
  /**
   * @inheritdoc
   */
  load() {
    var _superprop_getLoad = () => super.load,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.dirty || !_this.plan) {
        yield _this.loadLearningPlan();
      }
      yield _superprop_getLoad().call(_this);
    })();
  }
  /**
   * Invalidate plan cache.
   */
  invalidateCache() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_2__.CorePromiseUtils.ignoreErrors(_services_competency__WEBPACK_IMPORTED_MODULE_3__.AddonCompetency.invalidateLearningPlan(_this2.planId));
    })();
  }
  /**
   * @inheritdoc
   */
  loadPageItems() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.plan) {
        throw new Error('Can\'t load competencies without plan!');
      }
      return {
        items: _this3.plan.competencies
      };
    })();
  }
  /**
   * Load learning plan.
   */
  loadLearningPlan() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this4.plan = yield _services_competency__WEBPACK_IMPORTED_MODULE_3__.AddonCompetency.getLearningPlan(_this4.planId);
      _this4.plan.plan.statusname = _services_competency_helper__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyHelper.getPlanStatusName(_this4.plan.plan.status);
      // Get the user profile image.
      _this4.user = yield _services_competency_helper__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyHelper.getProfile(_this4.plan.plan.userid);
    })();
  }
}

/***/ },

/***/ 19193
/*!******************************************************************!*\
  !*** ./src/addons/competency/classes/competency-plans-source.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonCompetencyPlansSource: () => (/* binding */ AddonCompetencyPlansSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../constants */ 49697);
/* harmony import */ var _services_competency__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/competency */ 41140);
/* harmony import */ var _services_competency_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/competency-helper */ 8657);
/* harmony import */ var _static_colors__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/colors */ 5463);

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
 * Provides a collection of learning plans.
 */
class AddonCompetencyPlansSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  /**
   * @inheritdoc
   */
  static getSourceId(userId) {
    return userId ? String(userId) : 'current-user';
  }
  constructor(userId) {
    super();
    this.userId = userId;
  }
  /**
   * @inheritdoc
   */
  getItemPath(plan) {
    return `${plan.id}/${_constants__WEBPACK_IMPORTED_MODULE_2__.ADDON_COMPETENCY_COMPETENCIES_PAGE}`;
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams() {
    if (this.userId) {
      return {
        userId: this.userId
      };
    }
    return {};
  }
  /**
   * Invalidate learning plans cache.
   */
  invalidateCache() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _services_competency__WEBPACK_IMPORTED_MODULE_3__.AddonCompetency.invalidateLearningPlans(_this.userId);
    })();
  }
  /**
   * @inheritdoc
   */
  loadPageItems() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const plans = yield _services_competency__WEBPACK_IMPORTED_MODULE_3__.AddonCompetency.getLearningPlans(_this2.userId);
      plans.forEach(plan => {
        plan.statusname = _services_competency_helper__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyHelper.getPlanStatusName(plan.status);
        switch (plan.status) {
          case _constants__WEBPACK_IMPORTED_MODULE_2__.AddonCompetencyLearningPlanStatus.ACTIVE:
            plan.statuscolor = _static_colors__WEBPACK_IMPORTED_MODULE_5__.CoreIonicColorNames.SUCCESS;
            break;
          case _constants__WEBPACK_IMPORTED_MODULE_2__.AddonCompetencyLearningPlanStatus.COMPLETE:
            plan.statuscolor = _static_colors__WEBPACK_IMPORTED_MODULE_5__.CoreIonicColorNames.DANGER;
            break;
          default:
            plan.statuscolor = _static_colors__WEBPACK_IMPORTED_MODULE_5__.CoreIonicColorNames.WARNING;
            break;
        }
      });
      return {
        items: plans
      };
    })();
  }
}

/***/ },

/***/ 8657
/*!*************************************************************!*\
  !*** ./src/addons/competency/services/competency-helper.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonCompetencyHelper: () => (/* binding */ AddonCompetencyHelper),
/* harmony export */   AddonCompetencyHelperProvider: () => (/* binding */ AddonCompetencyHelperProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../constants */ 49697);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;





/**
 * Service that provides some features regarding learning plans.
 */
class AddonCompetencyHelperProvider {
  /**
   * Convenient helper to get the user profile image.
   *
   * @param userId User Id
   * @returns User profile Image URL or true if default icon.
   */
  getProfile(userId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!userId || userId == _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSiteUserId()) {
        return;
      }
      // Get the user profile to retrieve the user image.
      return _features_user_services_user__WEBPACK_IMPORTED_MODULE_2__.CoreUser.getProfile(userId, undefined, true);
    })();
  }
  /**
   * Get the review status name translated.
   *
   * @param status Competency Status name.
   * @returns The status name translated.
   * @todo Move statutes into an enum.
   */
  getCompetencyStatusName(status) {
    let statusTranslateName;
    switch (status) {
      case _constants__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyReviewStatus.IDLE:
        statusTranslateName = 'idle';
        break;
      case _constants__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyReviewStatus.IN_REVIEW:
        statusTranslateName = 'inreview';
        break;
      case _constants__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyReviewStatus.WAITING_FOR_REVIEW:
        statusTranslateName = 'waitingforreview';
        break;
      default:
        // We can use the current status name.
        return String(status);
    }
    return _singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant(`addon.competency.usercompetencystatus_${statusTranslateName}`);
  }
  /**
   * Get the status name translated.
   *
   * @param status Plan Status name.
   * @returns The status name translated.
   * @todo Move statutes into an enum.
   */
  getPlanStatusName(status) {
    let statusTranslateName;
    switch (status) {
      case _constants__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyLearningPlanStatus.DRAFT:
        statusTranslateName = 'draft';
        break;
      case _constants__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyLearningPlanStatus.ACTIVE:
        statusTranslateName = 'active';
        break;
      case _constants__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyLearningPlanStatus.COMPLETE:
        statusTranslateName = 'complete';
        break;
      case _constants__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyLearningPlanStatus.WAITING_FOR_REVIEW:
        statusTranslateName = 'waitingforreview';
        break;
      case _constants__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyLearningPlanStatus.IN_REVIEW:
        statusTranslateName = 'inreview';
        break;
      default:
        // We can use the current status name.
        return String(status);
    }
    return _singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant(`addon.competency.planstatus${statusTranslateName}`);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCompetencyHelperProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCompetencyHelperProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
    token: AddonCompetencyHelperProvider,
    factory: AddonCompetencyHelperProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonCompetencyHelper = (0,_singletons__WEBPACK_IMPORTED_MODULE_3__.makeSingleton)(AddonCompetencyHelperProvider);

/***/ },

/***/ 95867
/*!*************************************************************************!*\
  !*** ./src/addons/mod/assign/classes/base-feedback-plugin-component.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignFeedbackPluginBaseComponent: () => (/* binding */ AddonModAssignFeedbackPluginBaseComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _classes_errors_cancelederror__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/errors/cancelederror */ 63508);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);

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
 * Base class for component to render a feedback plugin.
 */
class AddonModAssignFeedbackPluginBaseComponent {
  constructor() {
    this.canEdit = false; // Whether the user can edit.
    this.edit = false; // Whether the user is editing.
    this.markerFeedbacks = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "markerFeedbacks"
    }] : [])); // The marker feedbacks for the plugin.
  }
  /**
   * Open a modal to edit the feedback plugin.
   *
   * @returns Promise resolved with the input data, rejected if cancelled.
   * @deprecated since 5.0.0. Use inline forms instead.
   */
  editFeedback() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.canEdit) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_3__.CoreError('Cannot edit feedback');
      }
      // eslint-disable-next-line @typescript-eslint/no-deprecated
      const {
        AddonModAssignEditPluginFeedbackModalComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_assign_components_edit-feedback-plugin-modal_edit-feedback-plugin-modal_ts").then(__webpack_require__.bind(__webpack_require__, /*! @addons/mod/assign/components/edit-feedback-plugin-modal/edit-feedback-plugin-modal */ 75251));
      // Create the navigation modal.
      const modalData = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_4__.CoreModals.openModal({
        component: AddonModAssignEditPluginFeedbackModalComponent,
        componentProps: {
          assign: _this.assign,
          submission: _this.submission,
          plugin: _this.plugin,
          userId: _this.userId
        }
      });
      if (modalData === undefined) {
        throw new _classes_errors_cancelederror__WEBPACK_IMPORTED_MODULE_2__.CoreCanceledError(); // User cancelled.
      }
      return modalData;
    })();
  }
  /**
   * @inheritdoc
   */
  invalidate() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignFeedbackPluginBaseComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignFeedbackPluginBaseComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: AddonModAssignFeedbackPluginBaseComponent,
    selectors: [["ng-component"]],
    inputs: {
      assign: "assign",
      submission: "submission",
      plugin: "plugin",
      userId: "userId",
      configs: "configs",
      canEdit: [2, "canEdit", "canEdit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_5__.toBoolean],
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_5__.toBoolean],
      markerFeedbacks: [1, "markerFeedbacks"]
    },
    decls: 0,
    vars: 0,
    template: function AddonModAssignFeedbackPluginBaseComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 65045
/*!*************************************************************!*\
  !*** ./src/addons/mod/assign/classes/submissions-source.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignSubmissionsSource: () => (/* binding */ AddonModAssignSubmissionsSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_colors__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/colors */ 5463);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_assign__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../services/assign */ 5505);
/* harmony import */ var _services_assign_helper__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../services/assign-helper */ 20218);
/* harmony import */ var _services_assign_offline__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../services/assign-offline */ 4175);
/* harmony import */ var _services_assign_sync__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../services/assign-sync */ 75217);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../constants */ 66016);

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
 * Provides a collection of assignment submissions.
 */
class AddonModAssignSubmissionsSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  /**
   * @inheritdoc
   */
  static getSourceId(courseId, moduleId, selectedStatus) {
    const statusId = selectedStatus ?? '__empty__';
    return `submissions-${courseId}-${moduleId}-${statusId}`;
  }
  constructor(courseId, moduleId, selectedStatus) {
    super();
    this.groupId = 0;
    this.groupInfo = {
      groups: [],
      separateGroups: false,
      visibleGroups: false,
      defaultGroupId: 0,
      canAccessAllGroups: false
    };
    this.submissionsData = {
      canviewsubmissions: false
    };
    this.courseId = courseId;
    this.moduleId = moduleId;
    this.selectedStatus = selectedStatus;
  }
  /**
   * @inheritdoc
   */
  getItemPath(submission) {
    return String(submission.submitid);
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams(submission) {
    return {
      blindId: submission.blindid,
      groupId: this.groupId,
      selectedStatus: this.selectedStatus
    };
  }
  /**
   * Invalidate assignment cache.
   */
  invalidateCache() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield Promise.all([_services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.invalidateAssignmentData(_this.courseId), _this.assign && _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.invalidateAllSubmissionData(_this.assign.id), _this.assign && _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.invalidateAssignmentUserMappingsData(_this.assign.id), _this.assign && _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.invalidateAssignmentGradesData(_this.assign.id), _this.assign && _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.invalidateListParticipantsData(_this.assign.id)]);
    })();
  }
  /**
   * Load assignment.
   *
   * @param sync Whether to try to synchronize data.
   */
  loadAssignment() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false) {
      // Get assignment data.
      _this2.assign = yield _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.getAssignment(_this2.courseId, _this2.moduleId);
      if (sync) {
        try {
          // Try to synchronize data.
          const result = yield _services_assign_sync__WEBPACK_IMPORTED_MODULE_11__.AddonModAssignSync.syncAssign(_this2.assign.id);
          if (result && result.updated) {
            _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_ASSIGN_MANUAL_SYNCED, {
              assignId: _this2.assign.id,
              warnings: result.warnings,
              gradesBlocked: result.gradesBlocked,
              context: 'submission-list'
            }, _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteId());
          }
        } catch {
          // Ignore errors, probably user is offline or sync is blocked.
        }
      }
      // Get assignment submissions.
      _this2.submissionsData = yield _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.getSubmissions(_this2.assign.id, {
        cmId: _this2.assign.cmid
      });
      if (!_this2.submissionsData.canviewsubmissions) {
        // User shouldn't be able to reach here.
        throw new Error('Cannot view submissions.');
      }
      // Check if groupmode is enabled to avoid showing wrong numbers.
      _this2.groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_2__.CoreGroups.getActivityGroupInfo(_this2.assign.cmid, false);
      _this2.groupId = _services_groups__WEBPACK_IMPORTED_MODULE_2__.CoreGroups.validateGroupId(_this2.groupId, _this2.groupInfo);
      yield _this2.reload();
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  loadPageItems() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const assign = _this3.assign;
      if (!assign) {
        throw new Error('Can\'t load submissions without assignment');
      }
      // Fetch submissions and grades.
      let submissions = yield _services_assign_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModAssignHelper.getSubmissionsUserData(assign, _this3.submissionsData.submissions, _this3.groupId);
      // Get assignment grades only if workflow is not enabled to check grading date.
      let grades = !assign.markingworkflow ? yield _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.getAssignmentGrades(assign.id, {
        cmId: assign.cmid
      }) : [];
      // Remove grades (not graded) and sort by timemodified DESC to allow finding quicker.
      grades = grades.filter(grade => parseInt(grade.grade, 10) >= 0).sort((a, b) => b.timemodified - a.timemodified);
      // Filter the submissions to get only the ones with the right status and add some extra data.
      if (_this3.selectedStatus == "needgrading" /* AddonModAssignListFilterName.NEED_GRADING */) {
        const promises = submissions.map(/*#__PURE__*/function () {
          var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (submission) {
            // Only show the submissions that need to be graded.
            submission.needsGrading = yield _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.needsSubmissionToBeGraded(submission, assign);
          });
          return function (_x) {
            return _ref.apply(this, arguments);
          };
        }());
        yield Promise.all(promises);
        submissions = submissions.filter(submission => submission.needsGrading);
      } else if (_this3.selectedStatus) {
        const searchStatus = _this3.selectedStatus == "draft" /* AddonModAssignListFilterName.DRAFT */ ? "draft" /* AddonModAssignSubmissionStatusValues.DRAFT */ : "submitted" /* AddonModAssignSubmissionStatusValues.SUBMITTED */;
        submissions = submissions.filter(submission => submission.status == searchStatus);
      }
      const showSubmissions = yield Promise.all(submissions.map(/*#__PURE__*/function () {
        var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (submission) {
          const gradeData = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__.CorePromiseUtils.ignoreErrors(_services_assign_offline__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignOffline.getSubmissionGrade(assign.id, submission.userid));
          // Load offline grades.
          const notSynced = !!gradeData && submission.timemodified < gradeData.timemodified;
          if (!assign.markingworkflow) {
            // Get the last grade of the submission.
            const grade = grades.find(grade => grade.userid == submission.userid);
            if (grade) {
              // Override status if grade is found.
              submission.gradingstatus = grade.timemodified < submission.timemodified ? "gradedfollowupsubmit" /* AddonModAssignGradingStates.GRADED_FOLLOWUP_SUBMIT */ : "graded" /* AddonModAssignGradingStates.GRADED */;
            }
          } else if (assign.teamsubmission) {
            // Try to use individual grading status instead of the group one.
            const individualSubmission = _this3.submissionsData.submissions?.find(subm => submission.userid === subm.userid);
            submission.gradingstatus = individualSubmission?.gradingstatus ?? submission.gradingstatus;
          }
          submission.statusColor = _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.getSubmissionStatusColor(submission.status);
          submission.gradingColor = _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.getSubmissionGradingStatusColor(submission.gradingstatus);
          submission.statusTranslated = _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant(`addon.mod_assign.submissionstatus_${submission.status}`);
          if (notSynced) {
            submission.gradingStatusTranslationId = 'addon.mod_assign.gradenotsynced';
            submission.gradingColor = '';
          } else if (submission.statusColor != _static_colors__WEBPACK_IMPORTED_MODULE_6__.CoreIonicColorNames.DANGER || submission.gradingColor != _static_colors__WEBPACK_IMPORTED_MODULE_6__.CoreIonicColorNames.DANGER) {
            // Show grading status if one of the statuses is not done.
            submission.gradingStatusTranslationId = _services_assign__WEBPACK_IMPORTED_MODULE_8__.AddonModAssign.getSubmissionGradingStatusTranslationId(submission.gradingstatus);
          } else {
            submission.gradingStatusTranslationId = '';
          }
          return submission;
        });
        return function (_x2) {
          return _ref2.apply(this, arguments);
        };
      }()));
      return {
        items: showSubmissions
      };
    })();
  }
}

/***/ },

/***/ 50638
/*!*****************************************************!*\
  !*** ./src/addons/mod/chat/services/chat-helper.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModChatHelper: () => (/* binding */ AddonModChatHelper),
/* harmony export */   AddonModChatHelperProvider: () => (/* binding */ AddonModChatHelperProvider)
/* harmony export */ });
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_utils_dayjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/utils/dayjs */ 94339);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
var _staticBlock;



const patternTo = new RegExp(/^To\s([^:]+):(.*)/);
/**
 * Helper service that provides some features for chat.
 */
class AddonModChatHelperProvider {
  formatMessage(currentUserId, message, prevMessage) {
    const formattedMessage = message;
    formattedMessage.message = formattedMessage.message.trim();
    formattedMessage.showDate = this.showDate(message, prevMessage);
    formattedMessage.beep = message.message.substring(0, 5) === 'beep ' && message.message.substring(5).trim() || undefined;
    if (formattedMessage.beep && !isNaN(Number(formattedMessage.beep))) {
      formattedMessage.beep = Number(formattedMessage.beep);
    }
    formattedMessage.special = !!formattedMessage.beep || message.issystem || message.system;
    if (formattedMessage.message.substring(0, 4) === '/me ') {
      formattedMessage.special = true;
      formattedMessage.message = formattedMessage.message.substring(4).trim();
    }
    if (!formattedMessage.special && formattedMessage.message.match(patternTo)) {
      const matches = formattedMessage.message.match(patternTo);
      formattedMessage.message = `<em>
                <strong>${_singletons__WEBPACK_IMPORTED_MODULE_0__.Translate.instant('addon.mod_chat.saidto')} </strong>
                ${matches[1]}</em>: ${matches[2]}`;
    }
    formattedMessage.showUserData = this.showUserData(currentUserId, message, prevMessage);
    if (prevMessage) {
      prevMessage.showTail = this.showTail(prevMessage, message);
    }
    return formattedMessage;
  }
  /**
   * Check if the user info should be displayed for the current message.
   * User data is only displayed if the previous message was from another user.
   *
   * @param currentUserId Current User Id.
   * @param message Current message where to show the user info.
   * @param prevMessage Previous message.
   * @returns Whether user data should be shown.
   */
  showUserData(currentUserId, message, prevMessage) {
    return message.userid != currentUserId && (!prevMessage || prevMessage.userid != message.userid || !!message.showDate || !!prevMessage.special);
  }
  /**
   * Check if a css tail should be shown.
   *
   * @param message Current message where to show the user info.
   * @param nextMessage Next message.
   * @returns Whether user data should be shown.
   */
  showTail(message, nextMessage) {
    return !nextMessage || nextMessage.userid != message.userid || !!nextMessage.showDate || !!nextMessage.special;
  }
  /**
   * Check if the date should be displayed between messages (when the day changes at midnight for example).
   *
   * @param message New message object.
   * @param prevMessage Previous message object.
   * @returns True if messages are from diferent days, false othetwise.
   */
  showDate(message, prevMessage) {
    if (!prevMessage) {
      return true;
    }
    // Check if day has changed.
    return !(0,_core_utils_dayjs__WEBPACK_IMPORTED_MODULE_1__.dayjs)(message.timestamp * 1000).isSame(prevMessage.timestamp * 1000, 'day');
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModChatHelperProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModChatHelperProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: AddonModChatHelperProvider,
    factory: AddonModChatHelperProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModChatHelper = (0,_singletons__WEBPACK_IMPORTED_MODULE_0__.makeSingleton)(AddonModChatHelperProvider);

/***/ },

/***/ 10093
/*!********************************************************************!*\
  !*** ./src/addons/mod/data/classes/base-field-plugin-component.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataFieldPluginBaseComponent: () => (/* binding */ AddonModDataFieldPluginBaseComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../constants */ 95209);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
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
 * Base class for component to render a field.
 */
class AddonModDataFieldPluginBaseComponent {
  constructor() {
    this.recordHasOffline = false; // Whether the record this field belongs to has offline data.
    this.gotoEntry = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter(); // Action to perform.
    // Output called when the field is initialized with a value and it didn't have one already.
    this.onFieldInit = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormBuilder);
  }
  /**
   * Add the form control for the search mode.
   *
   * @param fieldName Control field name.
   * @param value Initial set value.
   */
  addControl(fieldName, value) {
    if (!this.form) {
      return;
    }
    if (this.searchMode) {
      this.form.addControl(fieldName, this.fb.control(this.searchFields?.[fieldName] || undefined));
    }
    if (this.editMode) {
      this.form.addControl(fieldName, this.fb.control(value, this.field.required ? _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required : null));
    }
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.init();
  }
  /**
   * Initialize field.
   */
  init() {
    return;
  }
  /**
   * @inheritdoc
   */
  ngOnChanges(changes) {
    if ((this.showMode || this.listMode) && changes.value) {
      this.updateValue(changes.value.currentValue);
    }
  }
  /**
   * Update value being shown.
   *
   * @param value New value.
   */
  updateValue(value) {
    this.value = value;
  }
  /* Magic mode getters */
  get listMode() {
    return this.mode === _constants__WEBPACK_IMPORTED_MODULE_3__.AddonModDataTemplateMode.LIST;
  }
  get showMode() {
    return this.mode === _constants__WEBPACK_IMPORTED_MODULE_3__.AddonModDataTemplateMode.SHOW;
  }
  get displayMode() {
    return this.listMode || this.showMode;
  }
  get editMode() {
    return this.mode === _constants__WEBPACK_IMPORTED_MODULE_3__.AddonModDataTemplateMode.EDIT;
  }
  get searchMode() {
    return this.mode === _constants__WEBPACK_IMPORTED_MODULE_3__.AddonModDataTemplateMode.SEARCH;
  }
  get inputMode() {
    return this.searchMode || this.editMode;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModDataFieldPluginBaseComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModDataFieldPluginBaseComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: AddonModDataFieldPluginBaseComponent,
    selectors: [["ng-component"]],
    inputs: {
      mode: "mode",
      field: "field",
      value: "value",
      database: "database",
      error: "error",
      form: "form",
      searchFields: "searchFields",
      recordHasOffline: [2, "recordHasOffline", "recordHasOffline", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_4__.toBoolean]
    },
    outputs: {
      gotoEntry: "gotoEntry",
      onFieldInit: "onFieldInit"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵNgOnChangesFeature"]],
    decls: 0,
    vars: 0,
    template: function AddonModDataFieldPluginBaseComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 4856
/*!*********************************************************************!*\
  !*** ./src/addons/mod/feedback/classes/feedback-attempts-source.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModFeedbackAttemptsSource: () => (/* binding */ AddonModFeedbackAttemptsSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_feedback__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/feedback */ 4593);
/* harmony import */ var _services_feedback_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/feedback-helper */ 2538);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../constants */ 19634);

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
 * Feedback attempts.
 */
class AddonModFeedbackAttemptsSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  constructor(courseId, cmId) {
    super();
    this.courseId = courseId;
    this.cmId = cmId;
  }
  /**
   * @inheritdoc
   */
  getItemPath(attempt) {
    return attempt.id.toString();
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams() {
    return {
      groupId: this.selectedGroup
    };
  }
  /**
   * @inheritdoc
   */
  getPagesLoaded() {
    if (!this.identifiable || !this.anonymous) {
      return 0;
    }
    const pageLength = this.getPageLength();
    return Math.ceil(Math.max(this.anonymous.length, this.identifiable.length) / pageLength);
  }
  /**
   * Type guard to infer AddonModFeedbackWSAttempt objects.
   *
   * @param attempt Attempt to check.
   * @returns Whether the item is an identifieable attempt.
   */
  isIdentifiableAttempt(attempt) {
    return 'fullname' in attempt;
  }
  /**
   * Type guard to infer AddonModFeedbackWSAnonAttempt objects.
   *
   * @param attempt Attempt to check.
   * @returns Whether the item is an anonymous attempt.
   */
  isAnonymousAttempt(attempt) {
    return 'number' in attempt;
  }
  /**
   * Invalidate feedback cache.
   */
  invalidateCache() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield Promise.all([_services_groups__WEBPACK_IMPORTED_MODULE_2__.CoreGroups.invalidateActivityGroupInfo(_this.cmId), _this.feedback && _services_feedback__WEBPACK_IMPORTED_MODULE_3__.AddonModFeedback.invalidateResponsesAnalysisData(_this.feedback.id)]);
    })();
  }
  /**
   * Load feedback.
   */
  loadFeedback() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.feedback = yield _services_feedback__WEBPACK_IMPORTED_MODULE_3__.AddonModFeedback.getFeedback(_this2.courseId, _this2.cmId);
      _this2.groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_2__.CoreGroups.getActivityGroupInfo(_this2.cmId);
      _this2.selectedGroup = _services_groups__WEBPACK_IMPORTED_MODULE_2__.CoreGroups.validateGroupId(_this2.selectedGroup, _this2.groupInfo);
    })();
  }
  /**
   * @inheritdoc
   */
  getPageLength() {
    return _constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_FEEDBACK_PER_PAGE;
  }
  /**
   * @inheritdoc
   */
  loadPageItems(page) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.feedback) {
        throw new Error('Can\'t load attempts without feeback');
      }
      const result = yield _services_feedback_helper__WEBPACK_IMPORTED_MODULE_4__.AddonModFeedbackHelper.getResponsesAnalysis(_this3.feedback.id, {
        page,
        groupId: _this3.selectedGroup,
        cmId: _this3.cmId
      });
      if (page === 0) {
        _this3.identifiableTotal = result.totalattempts;
        _this3.anonymousTotal = result.totalanonattempts;
      }
      const totalItemsLoaded = _this3.getPageLength() * (page + 1);
      const pageAttempts = [
      // The page argument is ignored in the webservice when there is only one page,
      // so we should ignore the responses of pages beyond the first if that's the case.
      ...(page === 0 || result.totalattempts > _constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_FEEDBACK_PER_PAGE ? result.attempts : []), ...(page === 0 || result.totalanonattempts > _constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_FEEDBACK_PER_PAGE ? result.anonattempts : [])];
      return {
        items: pageAttempts,
        hasMoreItems: result.totalattempts > totalItemsLoaded || result.totalanonattempts > totalItemsLoaded
      };
    })();
  }
  /**
   * @inheritdoc
   */
  setItems(attempts, hasMoreItems) {
    this.identifiable = attempts.filter(this.isIdentifiableAttempt);
    this.anonymous = attempts.filter(this.isAnonymousAttempt);
    super.setItems(this.identifiable.concat(this.anonymous), hasMoreItems);
  }
}

/***/ },

/***/ 16450
/*!*************************************************************************!*\
  !*** ./src/addons/mod/forum/classes/forum-discussions-swipe-manager.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModForumDiscussionsSwipeManager: () => (/* binding */ AddonModForumDiscussionsSwipeManager)
/* harmony export */ });
/* harmony import */ var _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @classes/items-management/swipe-navigation-items-manager */ 52266);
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
 * Helper to manage swiping within a collection of discussions.
 */
class AddonModForumDiscussionsSwipeManager extends _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_0__.CoreSwipeNavigationItemsManager {
  /**
   * @inheritdoc
   */
  skipItemInSwipe(item) {
    return this.getSource().isNewDiscussionForm(item);
  }
}

/***/ },

/***/ 65377
/*!***********************************************************************!*\
  !*** ./src/addons/mod/quiz/components/question-card/question-card.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModQuizQuestionCardComponent: () => (/* binding */ AddonModQuizQuestionCardComponent)
/* harmony export */ });
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
var _staticBlock;




const _c0 = ["*"];
const _c1 = a0 => ({
  $a: a0
});
function AddonModQuizQuestionCardComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "h2", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind2"](2, 1, "core.question.questionno", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpureFunction1"](4, _c1, ctx_r0.question.questionnumber)), " ");
  }
}
function AddonModQuizQuestionCardComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "h2", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](2, 1, "core.question.information"), " ");
  }
}
function AddonModQuizQuestionCardComponent_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r0.question.status);
  }
}
function AddonModQuizQuestionCardComponent_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "p", 4);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("innerHTML", ctx_r0.question.readableMark, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeHtml"]);
  }
}
function AddonModQuizQuestionCardComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](1, AddonModQuizQuestionCardComponent_Conditional_5_Conditional_1_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](2, AddonModQuizQuestionCardComponent_Conditional_5_Conditional_2_Template, 1, 1, "p", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx_r0.question.status ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx_r0.question.readableMark ? 2 : -1);
  }
}
/**
 * Component that displays a question card.
 */
class AddonModQuizQuestionCardComponent {
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModQuizQuestionCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModQuizQuestionCardComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: AddonModQuizQuestionCardComponent,
    selectors: [["addon-mod-quiz-question-card"]],
    inputs: {
      question: "question"
    },
    ngContentSelectors: _c0,
    decls: 7,
    vars: 4,
    consts: [[3, "id"], [1, "ion-text-wrap"], [1, "inline"], ["slot", "end", 1, "ion-text-wrap", "ion-margin-start", "addon-mod_quiz-question-note"], [3, "innerHTML"]],
    template: function AddonModQuizQuestionCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵprojectionDef"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-card", 0)(1, "ion-item-divider")(2, "ion-label", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](3, AddonModQuizQuestionCardComponent_Conditional_3_Template, 3, 6, "h2", 2)(4, AddonModQuizQuestionCardComponent_Conditional_4_Template, 3, 3, "h2", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](5, AddonModQuizQuestionCardComponent_Conditional_5_Template, 3, 2, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵprojection"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("id", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinterpolate1"]("addon-mod_quiz-question-", ctx.question.slot));
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.question.type !== "description" && ctx.question.questionnumber ? 3 : 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.question.status || ctx.question.readableMark ? 5 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_0__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonLabel, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_3__.TranslatePipe],
    styles: [".addon-mod_quiz-question-note[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  margin-bottom: 2px;\n  text-align: end;\n  font-weight: normal;\n  font-size: var(--mdl-typography-fontSize-md);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL3F1aXovY29tcG9uZW50cy9xdWVzdGlvbi1jYXJkL3F1ZXN0aW9uLWNhcmQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGVBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7RUFDQSxtQkFBQTtFQUNBLDRDQUFBO0FBQ0oiLCJzb3VyY2VzQ29udGVudCI6WyIuYWRkb24tbW9kX3F1aXotcXVlc3Rpb24tbm90ZSBwIHtcbiAgICBtYXJnaW4tdG9wOiAycHg7XG4gICAgbWFyZ2luLWJvdHRvbTogMnB4O1xuICAgIHRleHQtYWxpZ246IGVuZDtcbiAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICAgIGZvbnQtc2l6ZTogdmFyKC0tbWRsLXR5cG9ncmFwaHktZm9udFNpemUtbWQpO1xufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 10332
/*!**************************************************************************!*\
  !*** ./src/addons/mod/workshop/classes/assessment-strategy-component.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopAssessmentStrategyBaseComponent: () => (/* binding */ AddonModWorkshopAssessmentStrategyBaseComponent)
/* harmony export */ });
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
var _staticBlock;


/**
 * Base class for component to render an assessment strategy.
 */
class AddonModWorkshopAssessmentStrategyBaseComponent {
  constructor() {
    this.edit = false;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWorkshopAssessmentStrategyBaseComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWorkshopAssessmentStrategyBaseComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: AddonModWorkshopAssessmentStrategyBaseComponent,
    selectors: [["ng-component"]],
    inputs: {
      workshopId: "workshopId",
      assessment: "assessment",
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_0__.toBoolean],
      selectedValues: "selectedValues",
      fieldErrors: "fieldErrors",
      strategy: "strategy",
      moduleId: "moduleId",
      courseId: "courseId"
    },
    decls: 0,
    vars: 0,
    template: function AddonModWorkshopAssessmentStrategyBaseComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 59639
/*!*************************************************************************!*\
  !*** ./src/addons/notifications/classes/legacy-notifications-source.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonLegacyNotificationsNotificationsSource: () => (/* binding */ AddonLegacyNotificationsNotificationsSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_notifications_classes_notifications_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/notifications/classes/notifications-source */ 61340);
/* harmony import */ var _addons_notifications_services_notifications__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/notifications/services/notifications */ 98320);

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
 * Provides a list of notifications using legacy web services.
 */
class AddonLegacyNotificationsNotificationsSource extends _addons_notifications_classes_notifications_source__WEBPACK_IMPORTED_MODULE_1__.AddonNotificationsNotificationsSource {
  /**
   * @inheritdoc
   */
  loadPageItems(page) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let items = [];
      let hasMoreItems = false;
      let pageUnreadCount = 0;
      const pageLength = _this.getPageLength();
      const totalUnread = () => _this.totals[_addons_notifications_services_notifications__WEBPACK_IMPORTED_MODULE_2__.AddonNotificationsGetReadType.UNREAD] ?? Number.MAX_VALUE;
      // Load unread notifications first.
      if (totalUnread() > page * pageLength) {
        const pageResults = yield _this.loadNotifications(_addons_notifications_services_notifications__WEBPACK_IMPORTED_MODULE_2__.AddonNotificationsGetReadType.UNREAD, page * pageLength);
        items = items.concat(pageResults.notifications);
        hasMoreItems = pageResults.hasMoreNotifications;
        pageUnreadCount = pageResults.notifications.length;
      }
      // If all unread notifications have been fetched, load read notifications first.
      if (totalUnread() < (page + 1) * pageLength) {
        const offset = Math.max(0, page * pageLength - totalUnread());
        const pageResults = yield _this.loadNotifications(_addons_notifications_services_notifications__WEBPACK_IMPORTED_MODULE_2__.AddonNotificationsGetReadType.READ, offset, pageLength - pageUnreadCount);
        items = items.concat(pageResults.notifications);
        hasMoreItems = pageResults.hasMoreNotifications;
      }
      return {
        items,
        hasMoreItems
      };
    })();
  }
}

/***/ },

/***/ 61340
/*!******************************************************************!*\
  !*** ./src/addons/notifications/classes/notifications-source.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonNotificationsNotificationsSource: () => (/* binding */ AddonNotificationsNotificationsSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_notifications_services_notifications__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/notifications/services/notifications */ 98320);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../constants */ 30494);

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
 * Provides a list of notifications.
 */
class AddonNotificationsNotificationsSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_2__.CoreRoutedItemsManagerSource {
  constructor() {
    super(...arguments);
    this.totals = {};
  }
  /**
   * @inheritdoc
   */
  getItemPath(notification) {
    return notification.id.toString();
  }
  /**
   * @inheritdoc
   */
  reset() {
    this.totals = {};
    super.reset();
  }
  /**
   * @inheritdoc
   */
  loadPageItems(page) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const results = yield _this.loadNotifications(_addons_notifications_services_notifications__WEBPACK_IMPORTED_MODULE_1__.AddonNotificationsGetReadType.BOTH, page * _this.getPageLength());
      return {
        items: results.notifications,
        hasMoreItems: results.hasMoreNotifications
      };
    })();
  }
  /**
   * Load notifications of the given type.
   *
   * @param type Type.
   * @param offset Offset.
   * @param limit Limit.
   * @returns Notifications and whether there are any more.
   */
  loadNotifications(type, offset, limit) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      limit = limit ?? _this2.getPageLength();
      if (type in _this2.totals && _this2.totals[type] <= offset) {
        return {
          notifications: [],
          hasMoreNotifications: false
        };
      }
      const notifications = yield _addons_notifications_services_notifications__WEBPACK_IMPORTED_MODULE_1__.AddonNotifications.getNotificationsWithStatus(type, {
        offset,
        limit
      });
      if (notifications.length < limit) {
        _this2.totals[type] = offset + notifications.length;
      }
      return {
        notifications,
        hasMoreNotifications: (_this2.totals[type] ?? Number.MAX_VALUE) > offset + limit
      };
    })();
  }
  /**
   * @inheritdoc
   */
  setItems(notifications, hasMoreItems) {
    const sortedNotifications = notifications.slice(0);
    sortedNotifications.sort((a, b) => a.timecreated < b.timecreated ? 1 : -1);
    super.setItems(sortedNotifications, hasMoreItems);
  }
  /**
   * @inheritdoc
   */
  getPageLength() {
    return _constants__WEBPACK_IMPORTED_MODULE_3__.ADDONS_NOTIFICATIONS_LIST_LIMIT;
  }
}

/***/ },

/***/ 91029
/*!*****************************************************************!*\
  !*** ./src/addons/privatefiles/services/privatefiles-helper.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonPrivateFilesHelper: () => (/* binding */ AddonPrivateFilesHelper),
/* harmony export */   AddonPrivateFilesHelperProvider: () => (/* binding */ AddonPrivateFilesHelperProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _features_fileuploader_services_fileuploader_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader-helper */ 64847);
/* harmony import */ var _privatefiles__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./privatefiles */ 62960);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;








/**
 * Service that provides some helper functions regarding private and site files.
 */
class AddonPrivateFilesHelperProvider {
  /**
   * Select a file, upload it and move it to private files.
   *
   * @param info Private files info. See AddonPrivateFilesProvider.getPrivateFilesInfo.
   * @returns Promise resolved when a file is uploaded, rejected otherwise.
   */
  uploadPrivateFile(info) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Calculate the max size.
      const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSite();
      let maxSize = currentSite?.getInfo()?.usermaxuploadfilesize || -1;
      let userQuota = currentSite?.getInfo()?.userquota;
      if (userQuota === 0) {
        // 0 means ignore user quota. In the app it is -1.
        userQuota = -1;
      } else if (userQuota !== undefined && userQuota > 0 && info !== undefined) {
        userQuota = userQuota - info.filesizewithoutreferences;
      }
      if (userQuota !== undefined) {
        // Use the minimum value.
        maxSize = Math.min(maxSize, userQuota);
      }
      // Select and upload the file.
      const result = yield _features_fileuploader_services_fileuploader_helper__WEBPACK_IMPORTED_MODULE_3__.CoreFileUploaderHelper.selectAndUploadFile(maxSize);
      if (!result) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_6__.Translate.instant('core.fileuploader.errorwhileuploading'));
      }
      // File uploaded. Move it to private files.
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_2__.CoreLoadings.show('core.fileuploader.uploading', true);
      try {
        yield _privatefiles__WEBPACK_IMPORTED_MODULE_4__.AddonPrivateFiles.moveFromDraftToPrivate(result.itemid);
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_7__.CoreToasts.show({
          message: 'core.fileuploader.fileuploaded',
          translateMessage: true,
          cssClass: 'core-toast-success'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonPrivateFilesHelperProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonPrivateFilesHelperProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineInjectable"]({
    token: AddonPrivateFilesHelperProvider,
    factory: AddonPrivateFilesHelperProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonPrivateFilesHelper = (0,_singletons__WEBPACK_IMPORTED_MODULE_6__.makeSingleton)(AddonPrivateFilesHelperProvider);

/***/ },

/***/ 52266
/*!*****************************************************************************!*\
  !*** ./src/core/classes/items-management/swipe-navigation-items-manager.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSwipeNavigationItemsManager: () => (/* binding */ CoreSwipeNavigationItemsManager)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _routed_items_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./routed-items-manager */ 95990);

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
 * Helper class to manage the state and routing of a swipeable page.
 */
class CoreSwipeNavigationItemsManager extends _routed_items_manager__WEBPACK_IMPORTED_MODULE_2__.CoreRoutedItemsManager {
  /**
   * Process page started operations.
   */
  start() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.updateSelectedItem();
    })();
  }
  /**
   * Navigate to the next item.
   */
  navigateToNextItem() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.navigateToItemBy(1, 'forward');
    })();
  }
  /**
   * Navigate to the previous item.
   */
  navigateToPreviousItem() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this3.navigateToItemBy(-1, 'back');
    })();
  }
  /**
   * Has a next item.
   *
   * @returns If has next item.
   */
  hasNextItem() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const item = yield _this4.getItemBy(1);
      return !!item;
    })();
  }
  /**
   * Has a previous item.
   *
   * @returns If has previous item.
   */
  hasPreviousItem() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const item = yield _this5.getItemBy(-1);
      return !!item;
    })();
  }
  /**
   * @inheritdoc
   */
  getCurrentPageRoute() {
    return _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getCurrentRoute();
  }
  /**
   * @inheritdoc
   */
  getSelectedItemPathFromRoute(route) {
    const segments = [];
    while (route) {
      segments.push(..._services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteUrl(route));
      if (!route.firstChild) {
        break;
      }
      route = route.firstChild;
    }
    return segments.map(segment => segment.path).join('/').replace(/\/+/, '/').trim() || null;
  }
  /**
   * Navigate to an item by an offset.
   *
   * @param delta Index offset.
   * @param animationDirection Animation direction.
   */
  navigateToItemBy(delta, animationDirection) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const item = yield _this6.getItemBy(delta);
      if (!item) {
        return;
      }
      yield _this6.navigateToItem(item, {
        animationDirection,
        replace: true
      });
    })();
  }
  /**
   * Get item by an offset.
   *
   * @param delta Index offset.
   * @returns The item or null if none.
   */
  getItemBy(delta) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const items = _this7.getSource().getItems();
      const selectedIndex = (_this7.selectedItem && items?.indexOf(_this7.selectedItem)) ?? -1;
      if (selectedIndex === -1 || items === null) {
        return null;
      }
      const deltaStep = delta > 0 ? 1 : -1;
      let nextIndex = selectedIndex;
      let deltaMoved = 0;
      while (deltaMoved !== delta) {
        nextIndex += deltaStep;
        if (nextIndex < 0) {
          return null;
        }
        if (nextIndex >= items.length) {
          break;
        }
        if (_this7.skipItemInSwipe(items[nextIndex])) {
          continue;
        }
        deltaMoved += deltaStep;
      }
      if (deltaMoved === delta) {
        return items[nextIndex];
      }
      if (!_this7.getSource().isCompleted()) {
        yield _this7.getSource().load();
        return _this7.getItemBy(delta);
      }
      return null;
    })();
  }
  /**
   * Check if an item should be skipped during swipe navigation.
   *
   * @param item Item.
   * @returns Whether to skip this item during swipe navigation.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  skipItemInSwipe(item) {
    return false;
  }
}

/***/ },

/***/ 23676
/*!*********************************************!*\
  !*** ./src/core/classes/modal-component.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreModalComponent: () => (/* binding */ CoreModalComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _static_directives_registry__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/directives-registry */ 52057);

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
 * Helper class to build modals.
 */
class CoreModalComponent {
  constructor() {
    this.result = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_3__.CorePromisedValue();
    const element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_2__.ElementRef).nativeElement;
    _static_directives_registry__WEBPACK_IMPORTED_MODULE_4__.CoreDirectivesRegistry.register(element, this);
  }
  /**
   * Close the modal.
   *
   * @param result Result data, or error instance if the modal was closed with a failure.
   */
  close(result) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (result instanceof Error) {
        _this.result.reject(result);
        return;
      }
      _this.result.resolve(result);
    })();
  }
}

/***/ },

/***/ 8356
/*!***********************************************!*\
  !*** ./src/core/classes/page-load-watcher.ts ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PageLoadWatcher: () => (/* binding */ PageLoadWatcher)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _promised_value__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./promised-value */ 25124);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/wait */ 48610);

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
 * Class to watch requests from a page load (including requests from page sub-components).
 */
class PageLoadWatcher {
  constructor(loadsManager, updateInBackground) {
    this.loadsManager = loadsManager;
    this.updateInBackground = updateInBackground;
    this.hasChanges = false;
    this.ongoingRequests = 0;
    this.components = new Set();
    this.hasChangesPromises = [];
  }
  /**
   * Whether this load watcher can update data in background.
   *
   * @returns Whether this load watcher can update data in background.
   */
  canUpdateInBackground() {
    return this.updateInBackground;
  }
  /**
   * Whether this load watcher had meaningful changes received in background.
   *
   * @returns Whether this load watcher had meaningful changes received in background.
   */
  hasMeaningfulChanges() {
    return this.hasChanges;
  }
  /**
   * Set has meaningful changes to true.
   */
  markMeaningfulChanges() {
    this.hasChanges = true;
  }
  /**
   * Watch a component, waiting for it to be ready.
   *
   * @param component Component instance.
   */
  watchComponent(component) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.components.add(component);
      clearTimeout(_this.loadedTimeout);
      try {
        yield component.ready();
      } finally {
        _this.components.delete(component);
        _this.checkHasLoaded();
      }
    })();
  }
  /**
   * Get the reading strategy to use.
   *
   * @returns Reading strategy to use.
   */
  getReadingStrategy() {
    return this.updateInBackground ? 4 /* CoreSitesReadingStrategy.STALE_WHILE_REVALIDATE */ : undefined;
  }
  /**
   * Watch a WS request, handling the different values it can return, calling the hasMeaningfulChanges callback if needed to
   * detect if there are new meaningful changes in the page load, and completing the page load when all requests have
   * finished and all components are ready.
   *
   * @param observable Observable of the request.
   * @param hasMeaningfulChanges Callback to check if there are meaningful changes if data was updated in background.
   * @returns First value of the observable.
   */
  watchRequest(observable, hasMeaningfulChanges) {
    var _this2 = this;
    const promisedValue = new _promised_value__WEBPACK_IMPORTED_MODULE_2__.CorePromisedValue();
    let subscription = null;
    let firstValue;
    this.ongoingRequests++;
    clearTimeout(this.loadedTimeout);
    const complete = /*#__PURE__*/function () {
      var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        _this2.ongoingRequests--;
        _this2.checkHasLoaded();
        // Subscription variable might not be set because the observable completed immediately. Wait for next tick.
        yield _static_wait__WEBPACK_IMPORTED_MODULE_3__.CoreWait.nextTick();
        subscription?.unsubscribe();
      });
      return function complete() {
        return _ref.apply(this, arguments);
      };
    }();
    subscription = observable.subscribe({
      next: value => {
        if (!firstValue) {
          firstValue = value;
          promisedValue.resolve(value);
          return;
        }
        // Second value, it means data was updated in background. Compare data.
        if (!hasMeaningfulChanges) {
          return;
        }
        this.hasChangesPromises.push(_static_promise_utils__WEBPACK_IMPORTED_MODULE_1__.CorePromiseUtils.ignoreErrors(hasMeaningfulChanges(firstValue, value), false));
      },
      error: error => {
        promisedValue.reject(error);
        complete();
      },
      complete: () => complete()
    });
    return promisedValue;
  }
  /**
   * Check if the load has finished.
   */
  checkHasLoaded() {
    var _this3 = this;
    if (this.ongoingRequests !== 0 || this.components.size !== 0) {
      // Load not finished.
      return;
    }
    // It seems load has finished. Wait to make sure no new component has been rendered and started loading.
    // If a new component or a new request starts the timeout will be cancelled, no need to double check it.
    clearTimeout(this.loadedTimeout);
    this.loadedTimeout = window.setTimeout(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Loading finished. Calculate has changes.
      const values = yield Promise.all(_this3.hasChangesPromises);
      _this3.hasChanges = _this3.hasChanges || values.includes(true);
      _this3.loadsManager.onPageLoaded(_this3);
    }), 100);
  }
}

/***/ },

/***/ 19310
/*!************************************************!*\
  !*** ./src/core/classes/page-loads-manager.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PageLoadsManager: () => (/* binding */ PageLoadsManager)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 10819);
/* harmony import */ var _page_load_watcher__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./page-load-watcher */ 8356);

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
 * Class to manage requests in a page and its components.
 */
class PageLoadsManager {
  constructor() {
    this.onRefreshPage = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
    this.ongoingLoadWatchers = new Set();
  }
  /**
   * Start a page load, creating a new load watcher and watching the page.
   *
   * @param page Page instance.
   * @param staleWhileRevalidate Whether to use stale while revalidate strategy.
   * @returns Load watcher to use.
   */
  startPageLoad(page, staleWhileRevalidate) {
    this.initialPath = this.initialPath ?? _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getCurrentPath();
    this.currentLoadWatcher = new _page_load_watcher__WEBPACK_IMPORTED_MODULE_4__.PageLoadWatcher(this, staleWhileRevalidate);
    this.ongoingLoadWatchers.add(this.currentLoadWatcher);
    this.currentLoadWatcher.watchComponent(page);
    return this.currentLoadWatcher;
  }
  /**
   * Start a component load, adding it to currrent load watcher (if it exists) and watching the component.
   *
   * @param component Component instance.
   * @returns Load watcher to use.
   */
  startComponentLoad(component) {
    // If a component is loading data without the page loading data, probably the component is reloading/refreshing.
    // In that case, create a load watcher instance but don't store it in currentLoadWatcher because it's not a page load.
    const loadWatcher = this.currentLoadWatcher ?? new _page_load_watcher__WEBPACK_IMPORTED_MODULE_4__.PageLoadWatcher(this, false);
    loadWatcher.watchComponent(component);
    return loadWatcher;
  }
  /**
   * A load has finished, remove its watcher from ongoing watchers and notify if needed.
   *
   * @param loadWatcher Load watcher related to the load that finished.
   */
  onPageLoaded(loadWatcher) {
    if (!this.ongoingLoadWatchers.has(loadWatcher)) {
      // Watcher not in list, it probably finished already.
      return;
    }
    this.removeLoadWatcher(loadWatcher);
    if (!loadWatcher.hasMeaningfulChanges()) {
      // No need to notify.
      return;
    }
    // Check if there is another ongoing load watcher using update in background.
    // If so, wait for the other one to finish before notifying to prevent being notified twice.
    const ongoingLoadWatcher = this.getAnotherOngoingUpdateInBackgroundWatcher(loadWatcher);
    if (ongoingLoadWatcher) {
      ongoingLoadWatcher.markMeaningfulChanges();
      return;
    }
    if (this.initialPath === _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getCurrentPath()) {
      // User hasn't changed page, notify them.
      this.notifyUser();
    } else {
      // User left the page, just update the data.
      this.onRefreshPage.next();
    }
  }
  /**
   * Get an ongoing load watcher that supports updating in background and is not the one passed as a parameter.
   *
   * @param loadWatcher Load watcher to ignore.
   * @returns Ongoing load watcher, undefined if none found.
   */
  getAnotherOngoingUpdateInBackgroundWatcher(loadWatcher) {
    for (const ongoingLoadWatcher of this.ongoingLoadWatchers) {
      if (ongoingLoadWatcher.canUpdateInBackground() && loadWatcher !== ongoingLoadWatcher) {
        return ongoingLoadWatcher;
      }
    }
  }
  /**
   * Remove a load watcher from the list.
   *
   * @param loadWatcher Load watcher to remove.
   */
  removeLoadWatcher(loadWatcher) {
    this.ongoingLoadWatchers.delete(loadWatcher);
    if (loadWatcher === this.currentLoadWatcher) {
      delete this.currentLoadWatcher;
    }
  }
  /**
   * Notify the user, asking him if he wants to update the data.
   */
  notifyUser() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        CoreRefreshButtonModalComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_components_refresh-button-modal_refresh-button-modal_ts").then(__webpack_require__.bind(__webpack_require__, /*! @components/refresh-button-modal/refresh-button-modal */ 30252));
      yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_2__.CoreModals.openModal({
        component: CoreRefreshButtonModalComponent,
        cssClass: 'core-modal-no-background core-modal-fullscreen',
        closeOnNavigate: true,
        showBackdrop: false
      });
      _this.onRefreshPage.next();
    })();
  }
}

/***/ },

/***/ 3484
/*!*****************************************************************!*\
  !*** ./src/core/features/block/classes/base-block-component.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreBlockBaseComponent: () => (/* binding */ CoreBlockBaseComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _static_array__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/array */ 16406);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;







/**
 * Template class to easily create components for blocks.
 */
class CoreBlockBaseComponent {
  constructor() {
    this.loaded = false; // If false, the UI should display a loading.
    this.fetchContentDefaultError = ''; // Default error to show when loading contents.
    this.onReadyPromise = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_4__.CorePromisedValue();
    const loggerName = this.constructor.name ?? 'AddonBlockComponent';
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_1__.CoreLogger.getInstance(loggerName);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.fetchContentDefaultError) {
        _this.fetchContentDefaultError = `Error getting block data: ${_this.title}`;
      }
      yield _this.loadContent();
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnChanges(changes) {
    if (changes.block) {
      this.parseConfigs();
    }
  }
  /**
   * Parse configs if needed.
   */
  parseConfigs() {
    if (!this.block.configs?.length || this.block.configsRecord) {
      return;
    }
    this.block.configs.forEach(config => {
      config.value = _static_text__WEBPACK_IMPORTED_MODULE_3__.CoreText.parseJSON(config.value);
    });
    this.block.configsRecord = _static_array__WEBPACK_IMPORTED_MODULE_2__.CoreArray.toObject(this.block.configs, 'name');
  }
  /**
   * Perform the refresh content function.
   *
   * @param showLoading Whether to show loading.
   */
  refreshContent(showLoading) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (showLoading) {
        _this2.loaded = false;
      }
      // Wrap the call in a try/catch so the workflow isn't interrupted if an error occurs.
      try {
        yield _this2.invalidateContent();
      } catch (ex) {
        // An error occurred in the function, log the error and just resolve the promise so the workflow continues.
        _this2.logger.error(ex);
      }
      yield _this2.loadContent();
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return;
    })();
  }
  /**
   * Loads the component contents and shows the corresponding error.
   */
  loadContent() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Wrap the call in a try/catch so the workflow isn't interrupted if an error occurs.
      try {
        yield _this3.fetchContent();
      } catch (error) {
        // An error occurred in the function, log the error and just resolve the promise so the workflow continues.
        _this3.logger.error(error);
        // Error getting data, fail.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_5__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_6__.Translate.instant(_this3.fetchContentDefaultError)
        });
      }
      _this3.loaded = true;
      _this3.onReadyPromise.resolve();
    })();
  }
  /**
   * Download the component contents.
   */
  fetchContent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return;
    })();
  }
  /**
   * Reload content without invalidating data.
   */
  reloadContent() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.loaded) {
        // Content being loaded, don't do anything.
        return;
      }
      _this4.loaded = false;
      yield _this4.loadContent();
    })();
  }
  /**
   * @inheritdoc
   */
  ready() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return yield _this5.onReadyPromise;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreBlockBaseComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreBlockBaseComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreBlockBaseComponent,
    selectors: [["ng-component"]],
    inputs: {
      title: "title",
      block: "block",
      contextLevel: "contextLevel",
      instanceId: "instanceId",
      link: "link",
      linkParams: "linkParams",
      navOptions: "navOptions"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵNgOnChangesFeature"]],
    decls: 0,
    vars: 0,
    template: function CoreBlockBaseComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 44666
/*!***********************************************************!*\
  !*** ./src/core/features/block/components/block/block.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreBlockComponent: () => (/* binding */ CoreBlockComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _services_block_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/block-delegate */ 87126);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 21507);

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







function CoreBlockComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ion-card", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](1, "core-dynamic-component", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵclassMap"](ctx_r0.class());
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵattribute"]("aria-labelledby", ctx_r0.labelledBy() ? ctx_r0.labelledBy() : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("component", ctx_r0.componentClass())("data", ctx_r0.data());
  }
}
/**
 * Component to render a block.
 */
class CoreBlockComponent {
  constructor() {
    this.dynamicComponent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_5__.CoreDynamicComponent, ...(ngDevMode ? [{
      debugName: "dynamicComponent"
    }] : []));
    this.block = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "block"
    }] : [])); // The block to render.
    this.contextLevel = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "contextLevel"
    }] : [])); // The context where the block will be used.
    this.instanceId = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "instanceId"
    }] : [])); // The instance ID associated with the context level.
    this.labelledBy = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "labelledBy"
    }] : []));
    /**
     * @deprecated since 5.1. Not used anymore.
     */
    this.extraData = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "extraData"
    }] : [])); // Any extra data to be passed to the block.
    this.componentClass = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "componentClass"
    }] : [])); // The class of the component to render.
    this.data = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)({}, ...(ngDevMode ? [{
      debugName: "data"
    }] : [])); // Data to pass to the component.
    this.class = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('', ...(ngDevMode ? [{
      debugName: "class"
    }] : [])); // CSS class to apply to the block.
    this.loaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "loaded"
    }] : []));
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.effect)(() => {
      if (this.block()?.visible) {
        this.updateBlock();
      }
    });
  }
  /**
   * Get block display data and initialises or updates the block. If the block is not supported at the moment, try again if the
   * available blocks are updated (because it comes from a site plugin).
   */
  updateBlock() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const block = _this.block();
      const contextLevel = _this.contextLevel();
      const instanceId = _this.instanceId();
      try {
        const data = yield _services_block_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreBlockDelegate.getBlockDisplayData(block, contextLevel, instanceId);
        if (!data) {
          // Block not supported, don't render it. But, site plugins might not have finished loading.
          // Subscribe to the observable in block delegate that will tell us if blocks are updated.
          // We can retry init later if that happens.
          _this.blockSubscription = _services_block_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreBlockDelegate.blocksUpdateObservable.subscribe(() => {
            _this.blockSubscription?.unsubscribe();
            _this.updateBlock();
          });
          return;
        }
        _this.class.set(data.class ?? '');
        _this.componentClass.set(data.component);
        // Set up the data needed by the block component.
        _this.data.update(() => Object.assign({
          title: data.title,
          block,
          contextLevel,
          instanceId,
          link: data.link || null,
          linkParams: data.linkParams || null,
          navOptions: data.navOptions || null
        }, data.componentData ?? {}));
      } catch {
        // Ignore errors.
      }
      _this.loaded.set(true);
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.blockSubscription?.unsubscribe();
  }
  /**
   * Invalidate block data.
   */
  invalidate() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.dynamicComponent()?.callComponentMethod('invalidateContent');
    })();
  }
  /**
   * Fetch block data.
   */
  reload() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this3.dynamicComponent()?.callComponentMethod('reloadContent');
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreBlockComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreBlockComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreBlockComponent,
    selectors: [["core-block"]],
    viewQuery: function CoreBlockComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuerySignal"](ctx.dynamicComponent, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_5__.CoreDynamicComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      block: [1, "block"],
      contextLevel: [1, "contextLevel"],
      instanceId: [1, "instanceId"],
      labelledBy: [1, "labelledBy"],
      extraData: [1, "extraData"]
    },
    decls: 1,
    vars: 1,
    consts: [["role", "region", 3, "class"], ["role", "region"], [3, "component", "data"]],
    template: function CoreBlockComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditionalCreate"](0, CoreBlockComponent_Conditional_0_Template, 2, 5, "ion-card", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditional"](ctx.loaded() && ctx.componentClass() && ctx.block().visible ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonCard, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_5__.CoreDynamicComponent],
    styles: ["[_nghost-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  background: var(--background);\n}\n[_nghost-%COMP%]   ion-card[_ngcontent-%COMP%] {\n  --border-radius: var(--mdl-shape-borderRadius-sm);\n}\n[_nghost-%COMP%]     ion-item-divider {\n  min-height: var(--item-divider-min-height);\n}\n[_nghost-%COMP%]     core-loading {\n  --loading-inline-min-height: 60px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2Jsb2NrL2NvbXBvbmVudHMvYmxvY2svYmxvY2suc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7QUFDSjtBQUNJO0VBQ0ksaURBQUE7QUFDUjtBQUVJO0VBQ0ksMENBQUE7QUFBUjtBQUdJO0VBQ0ksaUNBQUE7QUFEUiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWJhY2tncm91bmQpO1xuXG4gICAgaW9uLWNhcmQge1xuICAgICAgICAtLWJvcmRlci1yYWRpdXM6IHZhcigtLW1kbC1zaGFwZS1ib3JkZXJSYWRpdXMtc20pO1xuICAgIH1cblxuICAgIDo6bmctZGVlcCBpb24taXRlbS1kaXZpZGVyIHtcbiAgICAgICAgbWluLWhlaWdodDogdmFyKC0taXRlbS1kaXZpZGVyLW1pbi1oZWlnaHQpO1xuICAgIH1cblxuICAgIDo6bmctZGVlcCBjb3JlLWxvYWRpbmcge1xuICAgICAgICAtLWxvYWRpbmctaW5saW5lLW1pbi1oZWlnaHQ6IDYwcHg7XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 2638
/*!*************************************************************************************!*\
  !*** ./src/core/features/block/components/pre-rendered-block/pre-rendered-block.ts ***!
  \*************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreBlockPreRenderedComponent: () => (/* binding */ CoreBlockPreRenderedComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_base_block_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../classes/base-block-component */ 3484);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;







function CoreBlockPreRenderedComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item-divider", 0)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("sticky", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](4, 4, ctx_r0.title))("contextInstanceId", ctx_r0.block.instanceid)("courseId", ctx_r0.courseId);
  }
}
function CoreBlockPreRenderedComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 2)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r0.block.contents == null ? null : ctx_r0.block.contents.content)("contextInstanceId", ctx_r0.block.instanceid)("courseId", ctx_r0.courseId);
  }
}
function CoreBlockPreRenderedComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 3)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r0.block.contents == null ? null : ctx_r0.block.contents.footer)("contextInstanceId", ctx_r0.block.instanceid)("courseId", ctx_r0.courseId);
  }
}
/**
 * Component to render blocks with pre-rendered HTML.
 */
class CoreBlockPreRenderedComponent extends _classes_base_block_component__WEBPACK_IMPORTED_MODULE_1__.CoreBlockBaseComponent {
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.courseId = _this.contextLevel === "course" /* ContextLevel.COURSE */ ? _this.instanceId : undefined;
      _this.fetchContentDefaultError = `Error getting block data: ${_this.block.contents?.title ?? _this.title}`;
      _this.id = `block-${_this.block.instanceid}`;
      yield _superprop_getNgOnInit().call(_this);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreBlockPreRenderedComponent_BaseFactory;
    return function CoreBlockPreRenderedComponent_Factory(__ngFactoryType__) {
      return (ɵCoreBlockPreRenderedComponent_BaseFactory || (ɵCoreBlockPreRenderedComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetInheritedFactory"](CoreBlockPreRenderedComponent)))(__ngFactoryType__ || CoreBlockPreRenderedComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreBlockPreRenderedComponent,
    selectors: [["core-block-pre-rendered"]],
    hostVars: 1,
    hostBindings: function CoreBlockPreRenderedComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("id", ctx.id);
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵInheritDefinitionFeature"]],
    decls: 4,
    vars: 6,
    consts: [[1, "ion-text-wrap", 3, "sticky"], ["placeholderType", "column", "placeholderHeight", "120px", 3, "hideUntil", "fullscreen", "placeholderLimit"], [1, "ion-text-wrap", "core-block-content"], [1, "ion-text-wrap", "core-block-footer"], ["contextLevel", "block", 3, "text", "contextInstanceId", "courseId"]],
    template: function CoreBlockPreRenderedComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](0, CoreBlockPreRenderedComponent_Conditional_0_Template, 5, 6, "ion-item-divider", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](2, CoreBlockPreRenderedComponent_Conditional_2_Template, 3, 3, "ion-item", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](3, CoreBlockPreRenderedComponent_Conditional_3_Template, 3, 3, "ion-item", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.title ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hideUntil", ctx.loaded)("fullscreen", false)("placeholderLimit", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"]((ctx.block.contents == null ? null : ctx.block.contents.content) ? 2 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"]((ctx.block.contents == null ? null : ctx.block.contents.footer) ? 3 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_2__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonLabel, _components_loading_loading__WEBPACK_IMPORTED_MODULE_5__.CoreLoadingComponent, _directives_format_text__WEBPACK_IMPORTED_MODULE_6__.CoreFormatTextDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 2138
/*!****************************************************************!*\
  !*** ./src/core/features/course/classes/main-activity-page.ts ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleMainActivityPage: () => (/* binding */ CoreCourseModuleMainActivityPage)
/* harmony export */ });
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
var _staticBlock;



/**
 * Template class to easily create CoreCourseModuleMainComponent of resources (or activities without syncing).
 */
class CoreCourseModuleMainActivityPage {
  /**
   * @inheritdoc
   */
  ngOnInit() {
    try {
      this.module = _services_navigator__WEBPACK_IMPORTED_MODULE_0__.CoreNavigator.getRequiredRouteParam('module');
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_0__.CoreNavigator.getRequiredRouteNumberParam('courseId');
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_1__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_0__.CoreNavigator.back();
      return;
    }
    this.title = this.module.name;
  }
  /**
   * Update some data based on the activity instance.
   *
   * @param activity Activity instance.
   * @param activity.name Activity name.
   */
  updateData(activity) {
    this.title = activity.name || this.title;
  }
  /**
   * User entered the page.
   */
  ionViewDidEnter() {
    this.activityComponent().ionViewDidEnter();
  }
  /**
   * User left the page.
   */
  ionViewDidLeave() {
    this.activityComponent().ionViewDidLeave();
  }
  /**
   * User will enter the page.
   */
  ionViewWillEnter() {
    this.activityComponent().ionViewWillEnter();
  }
  /**
   * User will leave the page.
   */
  ionViewWillLeave() {
    this.activityComponent().ionViewWillLeave();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseModuleMainActivityPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseModuleMainActivityPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: CoreCourseModuleMainActivityPage,
    selectors: [["ng-component"]],
    decls: 0,
    vars: 0,
    template: function CoreCourseModuleMainActivityPage_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 46056
/*!*****************************************************************!*\
  !*** ./src/core/features/fileuploader/utils/worker-messages.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initAudioEncoderMessage: () => (/* binding */ initAudioEncoderMessage),
/* harmony export */   isInitAudioEncoderMessage: () => (/* binding */ isInitAudioEncoderMessage)
/* harmony export */ });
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
 * Check whether the given data is an init audio encoder message.
 *
 * @param message Message.
 * @returns Whether the data is an init audio encoder message.
 */
function isInitAudioEncoderMessage(message) {
  return typeof message === 'object' && message !== null && 'name' in message && message['name'] === 'init-audio-encoder';
}
/**
 * Create an init audio encoder message.
 *
 * @param config Audio encoder config.
 * @returns Message.
 */
function initAudioEncoderMessage(config) {
  return {
    name: 'init-audio-encoder',
    config
  };
}

/***/ },

/***/ 99891
/*!*******************************************************************!*\
  !*** ./src/core/features/grades/classes/grades-courses-source.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreGradesCoursesSource: () => (/* binding */ CoreGradesCoursesSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _services_grades__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/grades */ 27338);
/* harmony import */ var _services_grades_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/grades-helper */ 97383);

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
 * Provides a collection of courses.
 */
class CoreGradesCoursesSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  /**
   * @inheritdoc
   */
  loadPageItems() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const grades = yield _services_grades__WEBPACK_IMPORTED_MODULE_2__.CoreGrades.getCoursesGrades();
      const courses = yield _services_grades_helper__WEBPACK_IMPORTED_MODULE_3__.CoreGradesHelper.getGradesCourseData(grades);
      return {
        items: courses
      };
    })();
  }
  /**
   * @inheritdoc
   */
  getItemPath(course) {
    return course.courseid.toString();
  }
}

/***/ },

/***/ 65614
/*!*****************************************************!*\
  !*** ./src/core/features/policy/services/policy.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CorePolicy: () => (/* binding */ CorePolicy),
/* harmony export */   CorePolicyAgreementStyle: () => (/* binding */ CorePolicyAgreementStyle),
/* harmony export */   CorePolicyService: () => (/* binding */ CorePolicyService),
/* harmony export */   CorePolicyStatus: () => (/* binding */ CorePolicyStatus)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _features_login_services_signup__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/login/services/signup */ 24441);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../constants */ 78908);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;









/**
 * Service that provides some common features regarding policies.
 */
class CorePolicyService {
  /**
   * Accept all mandatory site policies.
   *
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if success, rejected if failure.
   */
  acceptMandatorySitePolicies(siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getSite(siteId);
      const result = yield site.write('core_user_agree_site_policy', {});
      if (result.status) {
        return;
      }
      if (!result.warnings?.length) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError('Cannot agree site policy');
      }
      // Check if there is a warning 'alreadyagreed'.
      const found = result.warnings.some(warning => warning.warningcode === 'alreadyagreed');
      if (found) {
        // Policy already agreed, treat it as a success.
        return;
      }
      // Another warning, reject.
      throw new _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_2__.CoreWSError(result.warnings[0]);
    })();
  }
  /**
   * Get the URL to view the site policy (or all the site policies in a single page if there's more than one).
   *
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the site policy.
   */
  getSitePoliciesURL(siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getSite(siteId);
      let sitePolicy;
      try {
        // Try to get the latest config, maybe the site policy was just added or has changed.
        sitePolicy = yield site.getConfig('sitepolicy', true);
      } catch {
        // Cannot get config, try to get the site policy using signup settings.
        const settings = yield _features_login_services_signup__WEBPACK_IMPORTED_MODULE_3__.CoreLoginSignUp.getEmailSignupSettings(site);
        sitePolicy = settings.sitepolicy;
      }
      if (!sitePolicy) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError('Cannot retrieve site policy');
      }
      return sitePolicy;
    })();
  }
  /**
   * Get the next policies to accept.
   *
   * @param options Options
   * @returns Next pending policies
   */
  getNextPendingPolicies() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (options = {}) {
      const policies = yield _this.getUserAcceptances(options);
      const pendingPolicies = [];
      for (const i in policies) {
        const policy = policies[i];
        if (policy.status !== CorePolicyStatus.Active) {
          continue;
        }
        const hasAccepted = policy.acceptance?.status === 1;
        const hasDeclined = policy.acceptance?.status === 0;
        if (hasAccepted || hasDeclined && policy.optional === 1) {
          // Policy already answered, ignore.
          continue;
        }
        if (policy.agreementstyle === CorePolicyAgreementStyle.OwnPage) {
          // Policy needs to be accepted on its own page, it's the next policy to accept.
          return [policy];
        }
        pendingPolicies.push(policy);
      }
      return pendingPolicies;
    }).apply(this, arguments);
  }
  /**
   * Get user acceptances.
   *
   * @param options Options
   * @returns List of policies with their acceptances.
   */
  getUserAcceptances() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (options = {}) {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getSite(options.siteId);
      const userId = options.userId || site.getUserId();
      const data = {
        userid: userId
      };
      const preSets = {
        cacheKey: _this2.getUserAcceptancesCacheKey(userId),
        updateFrequency: _core_constants__WEBPACK_IMPORTED_MODULE_8__.CoreCacheUpdateFrequency.RARELY,
        ..._services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getReadingStrategyPreSets(options.readingStrategy)
      };
      const response = yield site.read('tool_policy_get_user_acceptances', data, preSets);
      if (response.warnings?.length) {
        throw new _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_2__.CoreWSError(response.warnings[0]);
      }
      return response.policies;
    }).apply(this, arguments);
  }
  /**
   * Get the cache key for the get user acceptances call.
   *
   * @param userId ID of the user to get the badges from.
   * @returns Cache key.
   */
  getUserAcceptancesCacheKey(userId) {
    return `${CorePolicyService.ROOT_CACHE_KEY}userAcceptances:${userId}`;
  }
  /**
   * Open page to accept site policies.
   *
   * @param siteId Site ID. If not defined, current site.
   */
  goToAcceptSitePolicies(siteId) {
    siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
    if (!siteId || siteId != _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId()) {
      // Only current site allowed.
      return;
    }
    const routePath = `/${_constants__WEBPACK_IMPORTED_MODULE_7__.POLICY_PAGE_NAME}/${_constants__WEBPACK_IMPORTED_MODULE_7__.SITE_POLICY_PAGE_NAME}`;
    // If current page is already site policy, stop.
    if (_services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.isCurrent(routePath)) {
      return;
    }
    _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.navigate(routePath, {
      params: {
        siteId
      },
      reset: true
    });
  }
  /**
   * Invalidate acceptances WS call.
   *
   * @param options Options.
   * @param options.userId User ID. If not defined, the site's user.
   * @param options.siteId Site ID. If not defined, current site.
   * @returns Promise resolved when data is invalidated.
   */
  invalidateAcceptances() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (options = {}) {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getSite(options.siteId);
      yield site.invalidateWsCacheForKey(_this3.getUserAcceptancesCacheKey(options.userId || site.getUserId()));
    }).apply(this, arguments);
  }
  /**
   * Check whether a site allows getting and setting acceptances.
   *
   * @param siteId Site Id.
   * @returns Whether the site allows getting and setting acceptances.
   */
  isManageAcceptancesAvailable(siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getSite(siteId);
      return site.wsAvailable('tool_policy_get_user_acceptances') && site.wsAvailable('tool_policy_set_acceptances_status');
    })();
  }
  /**
   * Set user acceptances.
   *
   * @param policies Policies to accept or decline. Keys are policy version id, value is whether to accept or decline.
   * @param siteId Site ID. If not defined, current site.
   * @returns New value for policyagreed.
   */
  setUserAcceptances(policies, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getSite(siteId);
      const data = {
        userid: site.getUserId(),
        policies: Object.keys(policies).map(versionId => ({
          versionid: Number(versionId),
          status: policies[versionId]
        }))
      };
      const response = yield site.write('tool_policy_set_acceptances_status', data);
      if (response.warnings?.length) {
        throw new _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_2__.CoreWSError(response.warnings[0]);
      }
      return response.policyagreed;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ROOT_CACHE_KEY = 'CorePolicy:', this.ɵfac = function CorePolicyService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CorePolicyService)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineInjectable"]({
    token: CorePolicyService,
    factory: CorePolicyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CorePolicy = (0,_singletons__WEBPACK_IMPORTED_MODULE_6__.makeSingleton)(CorePolicyService);
/**
 * Agreement style.
 */
var CorePolicyAgreementStyle;
(function (CorePolicyAgreementStyle) {
  CorePolicyAgreementStyle[CorePolicyAgreementStyle["ConsentPage"] = 0] = "ConsentPage";
  CorePolicyAgreementStyle[CorePolicyAgreementStyle["OwnPage"] = 1] = "OwnPage";
})(CorePolicyAgreementStyle || (CorePolicyAgreementStyle = {}));
/**
 * Status of a policy.
 */
var CorePolicyStatus;
(function (CorePolicyStatus) {
  CorePolicyStatus[CorePolicyStatus["Draft"] = 0] = "Draft";
  CorePolicyStatus[CorePolicyStatus["Active"] = 1] = "Active";
  CorePolicyStatus[CorePolicyStatus["Archived"] = 2] = "Archived";
})(CorePolicyStatus || (CorePolicyStatus = {}));

/***/ },

/***/ 45155
/*!**************************************************************************!*\
  !*** ./src/core/features/search/classes/global-search-results-source.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSearchGlobalSearchResultsSource: () => (/* binding */ CoreSearchGlobalSearchResultsSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_search_services_global_search__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/search/services/global-search */ 89014);
/* harmony import */ var _classes_items_management_paginated_items_manager_source__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/items-management/paginated-items-manager-source */ 35716);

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
 * Provides a collection of global search results.
 */
class CoreSearchGlobalSearchResultsSource extends _classes_items_management_paginated_items_manager_source__WEBPACK_IMPORTED_MODULE_2__.CorePaginatedItemsManagerSource {
  constructor(query, filters) {
    super();
    this.query = query;
    this.filters = filters;
  }
  /**
   * Check whether the source has an empty query.
   *
   * @returns Whether the source has an empty query.
   */
  hasEmptyQuery() {
    return !this.query || this.query.trim().length === 0;
  }
  /**
   * Get search query.
   *
   * @returns Search query.
   */
  getQuery() {
    return this.query;
  }
  /**
   * Get search filters.
   *
   * @returns Search filters.
   */
  getFilters() {
    return this.filters;
  }
  /**
   * Set search query.
   *
   * @param query Search query.
   */
  setQuery(query) {
    this.query = query;
    this.setDirty(true);
  }
  /**
   * Set search filters.
   *
   * @param filters Search filters.
   */
  setFilters(filters) {
    this.filters = filters;
    this.setDirty(true);
  }
  /**
   * @inheritdoc
   */
  loadPageItems(page) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const pageResults = yield _features_search_services_global_search__WEBPACK_IMPORTED_MODULE_1__.CoreSearchGlobalSearch.getResults(_this.query, _this.filters, page);
      return {
        items: pageResults.results,
        hasMoreItems: pageResults.canLoadMore
      };
    })();
  }
  /**
   * @inheritdoc
   */
  getPageLength() {
    return _features_search_services_global_search__WEBPACK_IMPORTED_MODULE_1__.CORE_SEARCH_GLOBAL_SEARCH_PAGE_LENGTH;
  }
}

/***/ },

/***/ 84851
/*!**************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/call-ws-click-directive.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsCallWSOnClickBaseDirective: () => (/* binding */ CoreSitePluginsCallWSOnClickBaseDirective)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _call_ws_directive__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./call-ws-directive */ 39046);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;







/**
 * Base class for directives to call a WS when the element is clicked.
 *
 * The directives that inherit from this class will call a WS method when the element is clicked.
 */
class CoreSitePluginsCallWSOnClickBaseDirective extends _call_ws_directive__WEBPACK_IMPORTED_MODULE_3__.CoreSitePluginsCallWSBaseDirective {
  constructor() {
    super(...arguments);
    this.showError = true; // Whether to show an error message if the WS call fails.
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    super.ngOnInit();
    this.element.addEventListener('click', /*#__PURE__*/function () {
      var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        if (_this.confirmMessage !== undefined) {
          // Ask for confirm.
          try {
            yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.confirm(_this.confirmMessage || _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.areyousure'));
          } catch {
            // User cancelled, stop.
            return;
          }
        }
        _this.callWS();
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
  }
  /**
   * @inheritdoc
   */
  callWS() {
    var _superprop_getCallWS = () => super.callWS,
      _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_5__.CoreLoadings.show();
      try {
        yield _superprop_getCallWS().call(_this2);
      } catch (error) {
        if (_this2.showError) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.serverconnection', {
              details: _services_error_helper__WEBPACK_IMPORTED_MODULE_1__.CoreErrorHelper.getErrorMessageFromError(error) ?? 'Unknown error'
            })
          });
        }
      } finally {
        modal.dismiss();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsCallWSOnClickBaseDirective_BaseFactory;
    return function CoreSitePluginsCallWSOnClickBaseDirective_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsCallWSOnClickBaseDirective_BaseFactory || (ɵCoreSitePluginsCallWSOnClickBaseDirective_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetInheritedFactory"](CoreSitePluginsCallWSOnClickBaseDirective)))(__ngFactoryType__ || CoreSitePluginsCallWSOnClickBaseDirective);
    };
  })(), this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineDirective"]({
    type: CoreSitePluginsCallWSOnClickBaseDirective,
    inputs: {
      confirmMessage: "confirmMessage",
      showError: [2, "showError", "showError", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_4__.toBoolean]
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵInheritDefinitionFeature"]]
  })))();
}
_staticBlock();

/***/ },

/***/ 39046
/*!********************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/call-ws-directive.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsCallWSBaseDirective: () => (/* binding */ CoreSitePluginsCallWSBaseDirective)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/plugin-content/plugin-content */ 46526);
/* harmony import */ var _services_siteplugins__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/siteplugins */ 32832);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/form */ 67921);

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
 * Base class for directives that need to call a WS.
 */
class CoreSitePluginsCallWSBaseDirective {
  constructor() {
    this.onSuccess = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter(); // Sends the result when the WS call succeeds.
    this.onError = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter(); // Sends the error when the WS call fails.
    this.onDone = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter(); // Notifies when the WS call is done (either success or fail).
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_2__.ElementRef).nativeElement;
    this.parentContent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_3__.CoreSitePluginsPluginContentComponent);
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_5__.CoreLogger.getInstance('CoreSitePluginsCallWS');
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    if (!this.parentContent?.invalidateObservable) {
      return;
    }
    this.invalidateObserver = this.parentContent.invalidateObservable.subscribe(() => {
      this.invalidate();
    });
  }
  /**
   * Call a WS.
   *
   * @returns Promise resolved when done.
   */
  callWS() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const params = _this.getParamsForWS();
        const result = yield _services_siteplugins__WEBPACK_IMPORTED_MODULE_4__.CoreSitePlugins.callWS(_this.name, params, _this.preSets);
        _this.onSuccess.emit(result);
        // Don't block the promise with the success function.
        _this.wsCallSuccess(result);
      } catch (error) {
        _this.onError.emit(error);
        _this.logger.error(`Error calling WS ${_this.name}`, error);
        throw error;
      } finally {
        _this.onDone.emit();
      }
    })();
  }
  /**
   * Get the params for the WS call.
   *
   * @returns Params.
   */
  getParamsForWS() {
    let params = this.params || {};
    if (this.parentContent) {
      params = _services_siteplugins__WEBPACK_IMPORTED_MODULE_4__.CoreSitePlugins.loadOtherDataInArgs(params, this.parentContent.otherData, this.useOtherDataForWS);
    }
    if (this.form && document.forms[this.form]) {
      params = Object.assign(params, _static_form__WEBPACK_IMPORTED_MODULE_6__.CoreForms.getDataFromForm(document.forms[this.form]));
    }
    return params;
  }
  /**
   * Function called when the WS call is successful.
   *
   * @param result Result of the WS call.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  wsCallSuccess(result) {
    // Function to be overridden.
  }
  /**
   * Invalidate the WS call.
   *
   * @returns Promise resolved when done.
   */
  invalidate() {
    const params = this.getParamsForWS();
    return _services_siteplugins__WEBPACK_IMPORTED_MODULE_4__.CoreSitePlugins.invalidateCallWS(this.name, params, this.preSets);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.invalidateObserver?.unsubscribe();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSitePluginsCallWSBaseDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePluginsCallWSBaseDirective)();
  }, this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineDirective"]({
    type: CoreSitePluginsCallWSBaseDirective,
    inputs: {
      name: "name",
      params: "params",
      preSets: "preSets",
      useOtherDataForWS: "useOtherDataForWS",
      form: "form"
    },
    outputs: {
      onSuccess: "onSuccess",
      onError: "onError",
      onDone: "onDone"
    }
  })))();
}
_staticBlock();

/***/ },

/***/ 69075
/*!*************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/compile-init-component.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsCompileInitComponent: () => (/* binding */ CoreSitePluginsCompileInitComponent)
/* harmony export */ });
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _services_siteplugins__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../services/siteplugins */ 32832);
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
 * Base class for components that will display a component using core-compile-html and want to call a
 * componentInit function returned by the handler JS.
 */
class CoreSitePluginsCompileInitComponent {
  constructor() {
    this.content = ''; // Content.
    this.jsData = {}; // Data to pass to the component.
    this.extraImports = [];
  }
  /**
   * Function called when the component is created.
   *
   * @param instance The component instance.
   */
  componentCreated(instance) {
    // Check if the JS defined an init function.
    if (instance && this.handlerSchema?.methodJSResult?.componentInit) {
      this.handlerSchema.methodJSResult.componentInit.apply(instance);
    }
  }
  /**
   * Get the handler data.
   *
   * @param name The name of the handler.
   */
  getHandlerData(name) {
    // Retrieve the handler data.
    const handler = _services_siteplugins__WEBPACK_IMPORTED_MODULE_1__.CoreSitePlugins.getSitePluginHandler(name);
    this.handlerSchema = handler?.handlerSchema;
    if (!this.handlerSchema) {
      return;
    }
    // Load first template.
    if (this.handlerSchema.methodTemplates?.length) {
      this.content = this.handlerSchema.methodTemplates[0].html;
      this.jsData.CONTENT_TEMPLATES = _static_object__WEBPACK_IMPORTED_MODULE_0__.CoreObject.toKeyValueMap(this.handlerSchema.methodTemplates, 'id', 'html');
    }
    // Pass data from the method result to the component.
    if (this.handlerSchema.methodOtherdata) {
      this.jsData.CONTENT_OTHERDATA = this.handlerSchema.methodOtherdata;
    }
    if (this.handlerSchema.methodJSResult) {
      this.jsData.CONTENT_JS_RESULT = this.handlerSchema.methodJSResult;
    }
  }
}

/***/ },

/***/ 88646
/*!*************************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/assign-feedback/assign-feedback.ts ***!
  \*************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsAssignFeedbackComponent: () => (/* binding */ CoreSitePluginsAssignFeedbackComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_mod_assign_services_feedback_delegate__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/mod/assign/services/feedback-delegate */ 62007);
/* harmony import */ var _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/siteplugins/classes/compile-init-component */ 69075);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/compile/components/compile-html/compile-html */ 74978);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _addons_mod_assign_assign_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/mod/assign/assign.module */ 87632);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;







/**
 * Component that displays an assign feedback plugin created using a site plugin.
 */
class CoreSitePluginsAssignFeedbackComponent extends _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_2__.CoreSitePluginsCompileInitComponent {
  constructor() {
    super(...arguments);
    this.canEdit = false; // Whether the user can edit.
    this.edit = false; // Whether the user is editing.
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Pass the input and output data to the component.
      _this.jsData.assign = _this.assign;
      _this.jsData.submission = _this.submission;
      _this.jsData.plugin = _this.plugin;
      _this.jsData.userId = _this.userId;
      _this.jsData.configs = _this.configs;
      _this.jsData.edit = _this.edit;
      _this.jsData.canEdit = _this.canEdit;
      _this.extraImports = yield (0,_addons_mod_assign_assign_module__WEBPACK_IMPORTED_MODULE_6__.getModAssignComponentModules)();
      if (_this.plugin) {
        _this.getHandlerData(_addons_mod_assign_services_feedback_delegate__WEBPACK_IMPORTED_MODULE_1__.AddonModAssignFeedbackDelegate.getHandlerName(_this.plugin.type));
      }
    })();
  }
  /**
   * Invalidate the data.
   *
   * @returns Promise resolved when done.
   */
  invalidate() {
    return Promise.resolve();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsAssignFeedbackComponent_BaseFactory;
    return function CoreSitePluginsAssignFeedbackComponent_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsAssignFeedbackComponent_BaseFactory || (ɵCoreSitePluginsAssignFeedbackComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetInheritedFactory"](CoreSitePluginsAssignFeedbackComponent)))(__ngFactoryType__ || CoreSitePluginsAssignFeedbackComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreSitePluginsAssignFeedbackComponent,
    selectors: [["core-site-plugins-assign-feedback"]],
    inputs: {
      assign: "assign",
      submission: "submission",
      plugin: "plugin",
      userId: "userId",
      configs: "configs",
      canEdit: [2, "canEdit", "canEdit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_3__.toBoolean],
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_3__.toBoolean]
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 3,
    consts: [[3, "created", "text", "jsData", "extraImports"]],
    template: function CoreSitePluginsAssignFeedbackComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "core-compile-html", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("created", function CoreSitePluginsAssignFeedbackComponent_Template_core_compile_html_created_0_listener($event) {
          return ctx.componentCreated($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("text", ctx.content)("jsData", ctx.jsData)("extraImports", ctx.extraImports);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_4__.CoreCompileHtmlComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvYXNzaWduLWZlZWRiYWNrL2Fzc2lnbi1mZWVkYmFjay50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxRQUFRLGlCQUFpQixFQUFFIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3QgeyBkaXNwbGF5OiBjb250ZW50czsgfSJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 72918
/*!*****************************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/assign-submission/assign-submission.ts ***!
  \*****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsAssignSubmissionComponent: () => (/* binding */ CoreSitePluginsAssignSubmissionComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_mod_assign_services_submission_delegate__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/mod/assign/services/submission-delegate */ 95790);
/* harmony import */ var _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/siteplugins/classes/compile-init-component */ 69075);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/compile/components/compile-html/compile-html */ 74978);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _addons_mod_assign_assign_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/mod/assign/assign.module */ 87632);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;







/**
 * Component that displays an assign submission plugin created using a site plugin.
 */
class CoreSitePluginsAssignSubmissionComponent extends _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_2__.CoreSitePluginsCompileInitComponent {
  constructor() {
    super(...arguments);
    this.edit = false; // Whether the user is editing.
    this.allowOffline = false; // Whether to allow offline.
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Pass the input and output data to the component.
      _this.jsData.assign = _this.assign;
      _this.jsData.submission = _this.submission;
      _this.jsData.plugin = _this.plugin;
      _this.jsData.configs = _this.configs;
      _this.jsData.edit = _this.edit;
      _this.jsData.allowOffline = _this.allowOffline;
      _this.extraImports = yield (0,_addons_mod_assign_assign_module__WEBPACK_IMPORTED_MODULE_6__.getModAssignComponentModules)();
      if (_this.plugin) {
        _this.getHandlerData(_addons_mod_assign_services_submission_delegate__WEBPACK_IMPORTED_MODULE_1__.AddonModAssignSubmissionDelegate.getHandlerName(_this.plugin.type));
      }
    })();
  }
  /**
   * Invalidate the data.
   *
   * @returns Promise resolved when done.
   */
  invalidate() {
    return Promise.resolve();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsAssignSubmissionComponent_BaseFactory;
    return function CoreSitePluginsAssignSubmissionComponent_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsAssignSubmissionComponent_BaseFactory || (ɵCoreSitePluginsAssignSubmissionComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetInheritedFactory"](CoreSitePluginsAssignSubmissionComponent)))(__ngFactoryType__ || CoreSitePluginsAssignSubmissionComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreSitePluginsAssignSubmissionComponent,
    selectors: [["core-site-plugins-assign-submission"]],
    inputs: {
      assign: "assign",
      submission: "submission",
      plugin: "plugin",
      configs: "configs",
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_3__.toBoolean],
      allowOffline: [2, "allowOffline", "allowOffline", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_3__.toBoolean]
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 3,
    consts: [[3, "created", "text", "jsData", "extraImports"]],
    template: function CoreSitePluginsAssignSubmissionComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "core-compile-html", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("created", function CoreSitePluginsAssignSubmissionComponent_Template_core_compile_html_created_0_listener($event) {
          return ctx.componentCreated($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("text", ctx.content)("jsData", ctx.jsData)("extraImports", ctx.extraImports);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_4__.CoreCompileHtmlComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvYXNzaWduLXN1Ym1pc3Npb24vYXNzaWduLXN1Ym1pc3Npb24udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsUUFBUSxpQkFBaUIsRUFBRSIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHsgZGlzcGxheTogY29udGVudHM7IH0iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 26766
/*!*****************************************************************!*\
  !*** ./src/core/features/siteplugins/components/block/block.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsBlockComponent: () => (/* binding */ CoreSitePluginsBlockComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/block/classes/base-block-component */ 3484);
/* harmony import */ var _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/block/services/block-delegate */ 87126);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../plugin-content/plugin-content */ 46526);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);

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







function CoreSitePluginsBlockComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](0, "core-site-plugins-plugin-content", 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("component", ctx_r0.component)("method", ctx_r0.method)("args", ctx_r0.args)("initResult", ctx_r0.initResult)("data", ctx_r0.jsData)("contextInstanceId", ctx_r0.block.instanceid);
  }
}
/**
 * Component that displays the index of a course format site plugin.
 */
class CoreSitePluginsBlockComponent extends _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_2__.CoreBlockBaseComponent {
  constructor() {
    super(...arguments);
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_5__.CoreSitePluginsPluginContentComponent, ...(ngDevMode ? [{
      debugName: "content"
    }] : []));
  }
  /**
   * Detect changes on input properties.
   */
  ngOnChanges() {
    if (this.component) {
      return;
    }
    // Initialize the data.
    const handlerName = _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_3__.CoreBlockDelegate.getHandlerName(this.block.name);
    const handler = _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_4__.CoreSitePlugins.getSitePluginHandler(handlerName);
    if (!handler) {
      return;
    }
    this.component = handler.plugin.component;
    this.method = handler.handlerSchema.method;
    this.args = {
      contextlevel: this.contextLevel,
      instanceid: this.instanceId,
      blockid: this.block.instanceid
    };
    this.jsData = {
      block: this.block
    };
    this.initResult = handler.initResult;
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.content()?.invalidateContent();
    })();
  }
  /**
   * @inheritdoc
   */
  reloadContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.content()?.refreshContent();
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsBlockComponent_BaseFactory;
    return function CoreSitePluginsBlockComponent_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsBlockComponent_BaseFactory || (ɵCoreSitePluginsBlockComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetInheritedFactory"](CoreSitePluginsBlockComponent)))(__ngFactoryType__ || CoreSitePluginsBlockComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreSitePluginsBlockComponent,
    selectors: [["core-site-plugins-block"]],
    viewQuery: function CoreSitePluginsBlockComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuerySignal"](ctx.content, _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_5__.CoreSitePluginsPluginContentComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryAdvance"]();
      }
    },
    hostVars: 2,
    hostBindings: function CoreSitePluginsBlockComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵclassMap"](ctx.component);
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵInheritDefinitionFeature"], _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵNgOnChangesFeature"]],
    decls: 1,
    vars: 1,
    consts: [["contextLevel", "block", 3, "component", "method", "args", "initResult", "data", "contextInstanceId"]],
    template: function CoreSitePluginsBlockComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditionalCreate"](0, CoreSitePluginsBlockComponent_Conditional_0_Template, 1, 6, "core-site-plugins-plugin-content", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditional"](ctx.component && ctx.method ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_5__.CoreSitePluginsPluginContentComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvYmxvY2svYmxvY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsUUFBUSxpQkFBaUIsRUFBRSIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHsgZGlzcGxheTogY29udGVudHM7IH0iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 46254
/*!*********************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/course-format/course-format.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsCourseFormatComponent: () => (/* binding */ CoreSitePluginsCourseFormatComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/services/format-delegate */ 15806);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../plugin-content/plugin-content */ 46526);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_classes_base_course_format_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/course/classes/base-course-format-component */ 43896);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);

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







function CoreSitePluginsCourseFormatComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](0, "core-site-plugins-plugin-content", 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("component", ctx_r0.component)("method", ctx_r0.method)("args", ctx_r0.args)("initResult", ctx_r0.initResult)("data", ctx_r0.data)("contextInstanceId", ctx_r0.course == null ? null : ctx_r0.course.id);
  }
}
/**
 * Component that displays the index of a course format site plugin.
 */
class CoreSitePluginsCourseFormatComponent extends _features_course_classes_base_course_format_component__WEBPACK_IMPORTED_MODULE_6__.CoreCourseFormatDynamicComponent {
  constructor() {
    super(...arguments);
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsPluginContentComponent, ...(ngDevMode ? [{
      debugName: "content"
    }] : []));
  }
  /**
   * @inheritdoc
   */
  ngOnChanges() {
    if (!this.course || !this.course.format) {
      return;
    }
    if (!this.component) {
      // Initialize the data.
      const handlerName = _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreCourseFormatDelegate.getHandlerName(this.course.format);
      const handler = _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__.CoreSitePlugins.getSitePluginHandler(handlerName);
      if (handler) {
        this.component = handler.plugin.component;
        this.method = handler.handlerSchema.method;
        this.args = {
          courseid: this.course.id
        };
        this.initResult = handler.initResult;
      }
    }
    // Pass input data to the component.
    this.data = {
      course: this.course,
      sections: this.sections,
      initialSectionId: this.initialSectionId,
      initialSectionNumber: this.initialSectionNumber,
      moduleId: this.moduleId,
      coreCourseFormatComponent: this.coreCourseFormatComponent
    };
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   * @param done Function to call when done.
   * @param afterCompletionChange Whether the refresh is due to a completion change.
   * @returns Promise resolved when done.
   */
  doRefresh(refresher, done, afterCompletionChange) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.content()?.refreshContent(afterCompletionChange);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsCourseFormatComponent_BaseFactory;
    return function CoreSitePluginsCourseFormatComponent_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsCourseFormatComponent_BaseFactory || (ɵCoreSitePluginsCourseFormatComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetInheritedFactory"](CoreSitePluginsCourseFormatComponent)))(__ngFactoryType__ || CoreSitePluginsCourseFormatComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreSitePluginsCourseFormatComponent,
    selectors: [["core-site-plugins-course-format"]],
    viewQuery: function CoreSitePluginsCourseFormatComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuerySignal"](ctx.content, _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsPluginContentComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryAdvance"]();
      }
    },
    hostVars: 2,
    hostBindings: function CoreSitePluginsCourseFormatComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵclassMap"](ctx.component);
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵInheritDefinitionFeature"], _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵNgOnChangesFeature"]],
    decls: 1,
    vars: 1,
    consts: [["contextLevel", "course", 3, "component", "method", "args", "initResult", "data", "contextInstanceId"]],
    template: function CoreSitePluginsCourseFormatComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditionalCreate"](0, CoreSitePluginsCourseFormatComponent_Conditional_0_Template, 1, 6, "core-site-plugins-plugin-content", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditional"](ctx.component && ctx.method ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsPluginContentComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvY291cnNlLWZvcm1hdC9jb3Vyc2UtZm9ybWF0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLFFBQVEsaUJBQWlCLEVBQUUiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7IGRpc3BsYXk6IGNvbnRlbnRzOyB9Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 11684
/*!*******************************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/question-behaviour/question-behaviour.ts ***!
  \*******************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsQuestionBehaviourComponent: () => (/* binding */ CoreSitePluginsQuestionBehaviourComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/compile/components/compile-html/compile-html */ 74978);
/* harmony import */ var _features_question_services_behaviour_delegate__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/question/services/behaviour-delegate */ 97323);
/* harmony import */ var _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/siteplugins/classes/compile-init-component */ 69075);

var _staticBlock;







/**
 * Component that displays a question behaviour created using a site plugin.
 */
class CoreSitePluginsQuestionBehaviourComponent extends _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_6__.CoreSitePluginsCompileInitComponent {
  constructor() {
    super(...arguments);
    this.offlineEnabled = false; // Whether the question can be answered in offline.
    this.review = false; // Whether the user is in review mode.
    this.buttonClicked = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter(); // Will emit when a behaviour button is clicked.
    this.onAbort = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter(); // Should emit an event if the question should be aborted.
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Pass the input and output data to the component.
      _this.jsData.question = _this.question;
      _this.jsData.component = _this.component;
      _this.jsData.componentId = _this.componentId;
      _this.jsData.attemptId = _this.attemptId;
      _this.jsData.offlineEnabled = _this.offlineEnabled;
      _this.jsData.contextLevel = _this.contextLevel;
      _this.jsData.contextInstanceId = _this.contextInstanceId;
      _this.jsData.courseId = _this.courseId;
      _this.jsData.review = _this.review;
      _this.jsData.buttonClicked = _this.buttonClicked;
      _this.jsData.onAbort = _this.onAbort;
      if (_this.question) {
        _this.getHandlerData(_features_question_services_behaviour_delegate__WEBPACK_IMPORTED_MODULE_5__.CoreQuestionBehaviourDelegate.getHandlerName(_this.preferredBehaviour || ''));
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsQuestionBehaviourComponent_BaseFactory;
    return function CoreSitePluginsQuestionBehaviourComponent_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsQuestionBehaviourComponent_BaseFactory || (ɵCoreSitePluginsQuestionBehaviourComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetInheritedFactory"](CoreSitePluginsQuestionBehaviourComponent)))(__ngFactoryType__ || CoreSitePluginsQuestionBehaviourComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreSitePluginsQuestionBehaviourComponent,
    selectors: [["core-site-plugins-question-behaviour"]],
    inputs: {
      question: "question",
      component: "component",
      componentId: "componentId",
      attemptId: "attemptId",
      offlineEnabled: [2, "offlineEnabled", "offlineEnabled", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__.toBoolean],
      contextLevel: "contextLevel",
      contextInstanceId: "contextInstanceId",
      courseId: "courseId",
      review: [2, "review", "review", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__.toBoolean],
      preferredBehaviour: "preferredBehaviour"
    },
    outputs: {
      buttonClicked: "buttonClicked",
      onAbort: "onAbort"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 3,
    consts: [[3, "created", "text", "jsData", "extraImports"]],
    template: function CoreSitePluginsQuestionBehaviourComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "core-compile-html", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("created", function CoreSitePluginsQuestionBehaviourComponent_Template_core_compile_html_created_0_listener($event) {
          return ctx.componentCreated($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx.content)("jsData", ctx.jsData)("extraImports", ctx.extraImports);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_4__.CoreCompileHtmlComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvcXVlc3Rpb24tYmVoYXZpb3VyL3F1ZXN0aW9uLWJlaGF2aW91ci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxRQUFRLGlCQUFpQixFQUFFIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3QgeyBkaXNwbGF5OiBjb250ZW50czsgfSJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 55792
/*!***********************************************************************!*\
  !*** ./src/core/features/siteplugins/components/question/question.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsQuestionComponent: () => (/* binding */ CoreSitePluginsQuestionComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/compile/components/compile-html/compile-html */ 74978);
/* harmony import */ var _features_question_services_question_delegate__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/question/services/question-delegate */ 94900);
/* harmony import */ var _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/siteplugins/classes/compile-init-component */ 69075);

var _staticBlock;







/**
 * Component that displays a question created using a site plugin.
 */
class CoreSitePluginsQuestionComponent extends _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_6__.CoreSitePluginsCompileInitComponent {
  constructor() {
    super(...arguments);
    this.offlineEnabled = false; // Whether the question can be answered in offline.
    this.review = false; // Whether the user is in review mode.
    this.buttonClicked = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter(); // Will emit when a behaviour button is clicked.
    this.onAbort = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter(); // Should emit an event if the question should be aborted.
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Pass the input and output data to the component.
      _this.jsData.question = _this.question;
      _this.jsData.component = _this.component;
      _this.jsData.componentId = _this.componentId;
      _this.jsData.attemptId = _this.attemptId;
      _this.jsData.offlineEnabled = _this.offlineEnabled;
      _this.jsData.contextLevel = _this.contextLevel;
      _this.jsData.contextInstanceId = _this.contextInstanceId;
      _this.jsData.courseId = _this.courseId;
      _this.jsData.review = _this.review;
      _this.jsData.preferredBehaviour = _this.preferredBehaviour;
      _this.jsData.buttonClicked = _this.buttonClicked;
      _this.jsData.onAbort = _this.onAbort;
      if (_this.question) {
        _this.getHandlerData(_features_question_services_question_delegate__WEBPACK_IMPORTED_MODULE_5__.CoreQuestionDelegate.getHandlerName(`qtype_${_this.question.type}`));
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsQuestionComponent_BaseFactory;
    return function CoreSitePluginsQuestionComponent_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsQuestionComponent_BaseFactory || (ɵCoreSitePluginsQuestionComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetInheritedFactory"](CoreSitePluginsQuestionComponent)))(__ngFactoryType__ || CoreSitePluginsQuestionComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreSitePluginsQuestionComponent,
    selectors: [["core-site-plugins-question"]],
    inputs: {
      question: "question",
      component: "component",
      componentId: "componentId",
      attemptId: "attemptId",
      offlineEnabled: [2, "offlineEnabled", "offlineEnabled", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__.toBoolean],
      contextLevel: "contextLevel",
      contextInstanceId: "contextInstanceId",
      courseId: "courseId",
      review: [2, "review", "review", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__.toBoolean],
      preferredBehaviour: "preferredBehaviour"
    },
    outputs: {
      buttonClicked: "buttonClicked",
      onAbort: "onAbort"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 3,
    consts: [[3, "created", "text", "jsData", "extraImports"]],
    template: function CoreSitePluginsQuestionComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "core-compile-html", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("created", function CoreSitePluginsQuestionComponent_Template_core_compile_html_created_0_listener($event) {
          return ctx.componentCreated($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx.content)("jsData", ctx.jsData)("extraImports", ctx.extraImports);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_4__.CoreCompileHtmlComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvcXVlc3Rpb24vcXVlc3Rpb24udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsUUFBUSxpQkFBaUIsRUFBRSIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHsgZGlzcGxheTogY29udGVudHM7IH0iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 96350
/*!***************************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/quiz-access-rule/quiz-access-rule.ts ***!
  \***************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsQuizAccessRuleComponent: () => (/* binding */ CoreSitePluginsQuizAccessRuleComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_mod_quiz_services_access_rules_delegate__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/mod/quiz/services/access-rules-delegate */ 15646);
/* harmony import */ var _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/siteplugins/classes/compile-init-component */ 69075);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/compile/components/compile-html/compile-html */ 74978);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;






/**
 * Component that displays a quiz access rule created using a site plugin.
 */
class CoreSitePluginsQuizAccessRuleComponent extends _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_2__.CoreSitePluginsCompileInitComponent {
  constructor() {
    super(...arguments);
    this.prefetch = false; // Whether the user is prefetching the quiz.
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Pass the input and output data to the component.
      _this.jsData.rule = _this.rule;
      _this.jsData.quiz = _this.quiz;
      _this.jsData.attempt = _this.attempt;
      _this.jsData.prefetch = _this.prefetch;
      _this.jsData.siteId = _this.siteId;
      _this.jsData.form = _this.form;
      if (_this.rule) {
        _this.getHandlerData(_addons_mod_quiz_services_access_rules_delegate__WEBPACK_IMPORTED_MODULE_1__.AddonModQuizAccessRuleDelegate.getHandlerName(_this.rule));
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsQuizAccessRuleComponent_BaseFactory;
    return function CoreSitePluginsQuizAccessRuleComponent_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsQuizAccessRuleComponent_BaseFactory || (ɵCoreSitePluginsQuizAccessRuleComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetInheritedFactory"](CoreSitePluginsQuizAccessRuleComponent)))(__ngFactoryType__ || CoreSitePluginsQuizAccessRuleComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: CoreSitePluginsQuizAccessRuleComponent,
    selectors: [["core-site-plugins-quiz-access-rule"]],
    inputs: {
      rule: "rule",
      quiz: "quiz",
      attempt: "attempt",
      prefetch: [2, "prefetch", "prefetch", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_3__.toBoolean],
      siteId: "siteId",
      form: "form"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 3,
    consts: [[3, "created", "text", "jsData", "extraImports"]],
    template: function CoreSitePluginsQuizAccessRuleComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "core-compile-html", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("created", function CoreSitePluginsQuizAccessRuleComponent_Template_core_compile_html_created_0_listener($event) {
          return ctx.componentCreated($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("text", ctx.content)("jsData", ctx.jsData)("extraImports", ctx.extraImports);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_4__.CoreCompileHtmlComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvcXVpei1hY2Nlc3MtcnVsZS9xdWl6LWFjY2Vzcy1ydWxlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLFFBQVEsaUJBQWlCLEVBQUUiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7IGRpc3BsYXk6IGNvbnRlbnRzOyB9Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 44940
/*!*******************************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/user-profile-field/user-profile-field.ts ***!
  \*******************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsUserProfileFieldComponent: () => (/* binding */ CoreSitePluginsUserProfileFieldComponent)
/* harmony export */ });
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/compile/components/compile-html/compile-html */ 74978);
/* harmony import */ var _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/siteplugins/classes/compile-init-component */ 69075);
/* harmony import */ var _features_user_services_user_profile_field_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/user/services/user-profile-field-delegate */ 999);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
var _staticBlock;






/**
 * Component that displays a user profile field created using a site plugin.
 */
class CoreSitePluginsUserProfileFieldComponent extends _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_3__.CoreSitePluginsCompileInitComponent {
  constructor() {
    super(...arguments);
    this.signup = false; // True if editing the field in signup.
    this.edit = false; // True if editing the field.
    this.disabled = false; // True if disabled.
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    // Pass the input data to the component.
    this.jsData.field = this.field;
    this.jsData.signup = this.signup;
    this.jsData.edit = this.edit;
    this.jsData.disabled = this.disabled;
    this.jsData.form = this.form;
    this.jsData.registerAuth = this.registerAuth;
    if (this.field) {
      const type = 'type' in this.field ? this.field.type : this.field.datatype;
      this.getHandlerData(_features_user_services_user_profile_field_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreUserProfileFieldDelegate.getHandlerName(type || ''));
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsUserProfileFieldComponent_BaseFactory;
    return function CoreSitePluginsUserProfileFieldComponent_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsUserProfileFieldComponent_BaseFactory || (ɵCoreSitePluginsUserProfileFieldComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetInheritedFactory"](CoreSitePluginsUserProfileFieldComponent)))(__ngFactoryType__ || CoreSitePluginsUserProfileFieldComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: CoreSitePluginsUserProfileFieldComponent,
    selectors: [["core-site-plugins-user-profile-field"]],
    inputs: {
      field: "field",
      signup: [2, "signup", "signup", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean],
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean],
      disabled: [2, "disabled", "disabled", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean],
      form: "form",
      registerAuth: "registerAuth",
      contextLevel: "contextLevel",
      contextInstanceId: "contextInstanceId",
      courseId: "courseId"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 2,
    consts: [[3, "created", "text", "jsData"]],
    template: function CoreSitePluginsUserProfileFieldComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "core-compile-html", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("created", function CoreSitePluginsUserProfileFieldComponent_Template_core_compile_html_created_0_listener($event) {
          return ctx.componentCreated($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("text", ctx.content)("jsData", ctx.jsData);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_0__.CoreSharedModule, _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_2__.CoreCompileHtmlComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvdXNlci1wcm9maWxlLWZpZWxkL3VzZXItcHJvZmlsZS1maWVsZC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxRQUFRLGlCQUFpQixFQUFFIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3QgeyBkaXNwbGF5OiBjb250ZW50czsgfSJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 25266
/*!***********************************************************************!*\
  !*** ./src/core/features/user/classes/base-profilefield-component.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreUserProfileFieldBaseComponent: () => (/* binding */ CoreUserProfileFieldBaseComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;



/**
 * Base class for components to render a user profile field.
 */
class CoreUserProfileFieldBaseComponent {
  constructor() {
    this.signup = false; // True if editing the field in signup.
    this.edit = false; // True if editing the field.
    this.disabled = false; // True if disabled.
    this.modelName = '';
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.field) {
        return;
      }
      if (!_this.edit && 'value' in _this.field) {
        _this.initForNonEdit(_this.field);
        return;
      }
      if (_this.edit && 'required' in _this.field) {
        _this.initForEdit(_this.field);
        return;
      }
    })();
  }
  /**
   * Init the data when the field is meant to be displayed without editing.
   *
   * @param field Field to render.
   */
  initForNonEdit(field) {
    this.value = field.displayvalue ?? field.value;
    this.valueNotFiltered = field.displayvalue === undefined || field.displayvalue === null;
  }
  /**
   * Init the data when the field is meant to be displayed for editing.
   *
   * @param field Field to render.
   */
  initForEdit(field) {
    this.modelName = `profile_field_${field.shortname}`;
    this.required = !!field.required;
    this.control = this.createFormControl(field);
    this.form?.addControl(this.modelName, this.control);
  }
  /**
   * Create the Form control.
   *
   * @param field Field to create the control for.
   * @returns Form control.
   */
  createFormControl(field) {
    const formData = {
      value: field.defaultdata ?? '',
      disabled: this.disabled
    };
    return new _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormControl(formData, {
      validators: this.required && !field.locked ? _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required : null,
      nonNullable: true
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreUserProfileFieldBaseComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreUserProfileFieldBaseComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreUserProfileFieldBaseComponent,
    selectors: [["ng-component"]],
    inputs: {
      field: "field",
      signup: [2, "signup", "signup", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean],
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean],
      disabled: [2, "disabled", "disabled", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean],
      form: "form",
      registerAuth: "registerAuth",
      contextLevel: "contextLevel",
      contextInstanceId: "contextInstanceId",
      courseId: "courseId"
    },
    decls: 0,
    vars: 0,
    template: function CoreUserProfileFieldBaseComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 32379
/*!***************************************************************!*\
  !*** ./src/core/features/user/classes/participants-source.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreUserParticipantsSource: () => (/* binding */ CoreUserParticipantsSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _services_user__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/user */ 98870);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../constants */ 76833);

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
 * Provides a collection of course participants.
 */
class CoreUserParticipantsSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  /**
   * @inheritdoc
   */
  static getSourceId(courseId, searchQuery = null) {
    searchQuery = searchQuery ?? '__empty__';
    return `participants-${courseId}-${searchQuery}`;
  }
  constructor(courseId, searchQuery = null) {
    super();
    this.courseId = courseId;
    this.searchQuery = searchQuery;
  }
  /**
   * @inheritdoc
   */
  getItemPath(user) {
    return user.id.toString();
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams() {
    return {
      search: this.searchQuery
    };
  }
  /**
   * @inheritdoc
   */
  loadPageItems(page) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.searchQuery) {
        const {
          participants,
          canLoadMore
        } = yield _services_user__WEBPACK_IMPORTED_MODULE_2__.CoreUser.searchParticipants(_this.courseId, _this.searchQuery, true, page, _constants__WEBPACK_IMPORTED_MODULE_3__.CORE_USER_PARTICIPANTS_LIST_LIMIT);
        return {
          items: participants,
          hasMoreItems: canLoadMore
        };
      }
      const {
        participants,
        canLoadMore
      } = yield _services_user__WEBPACK_IMPORTED_MODULE_2__.CoreUser.getParticipants(_this.courseId, page * _constants__WEBPACK_IMPORTED_MODULE_3__.CORE_USER_PARTICIPANTS_LIST_LIMIT, _constants__WEBPACK_IMPORTED_MODULE_3__.CORE_USER_PARTICIPANTS_LIST_LIMIT);
      return {
        items: participants,
        hasMoreItems: canLoadMore
      };
    })();
  }
  /**
   * @inheritdoc
   */
  getPageLength() {
    return _constants__WEBPACK_IMPORTED_MODULE_3__.CORE_USER_PARTICIPANTS_LIST_LIMIT;
  }
}

/***/ },

/***/ 11544
/*!************************************************************************************!*\
  !*** ./src/core/features/user/components/user-profile-field/user-profile-field.ts ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreUserProfileFieldComponent: () => (/* binding */ CoreUserProfileFieldComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/lang */ 72881);
/* harmony import */ var _features_user_services_user_profile_field_delegate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/user/services/user-profile-field-delegate */ 999);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../components/dynamic-component/dynamic-component */ 68162);

var _staticBlock;







/**
 * Directive to render user profile field.
 */
class CoreUserProfileFieldComponent {
  constructor() {
    this.signup = false; // True if editing the field in signup.
    this.edit = false; // True if editing the field.
    this.data = {}; // Data to pass to the component.
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.field) {
        return;
      }
      _this.componentClass = yield _features_user_services_user_profile_field_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreUserProfileFieldDelegate.getComponent(_this.field, _this.signup);
      if ('param1' in _this.field && _this.field.param1) {
        _this.field.param1 = yield _services_lang__WEBPACK_IMPORTED_MODULE_1__.CoreLang.filterMultilang(_this.field.param1);
      }
      _this.data.field = _this.field;
      _this.data.edit = _this.edit;
      _this.data.contextLevel = _this.contextLevel;
      _this.data.contextInstanceId = _this.contextInstanceId;
      _this.data.courseId = _this.courseId;
      if (_this.edit) {
        _this.data.signup = _this.signup;
        _this.data.disabled = 'locked' in _this.field && _static_utils__WEBPACK_IMPORTED_MODULE_3__.CoreUtils.isTrueOrOne(_this.field.locked);
        _this.data.form = _this.form;
        _this.data.registerAuth = _this.registerAuth;
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreUserProfileFieldComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreUserProfileFieldComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: CoreUserProfileFieldComponent,
    selectors: [["core-user-profile-field"]],
    inputs: {
      field: "field",
      signup: [2, "signup", "signup", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_4__.toBoolean],
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_4__.toBoolean],
      form: "form",
      registerAuth: "registerAuth",
      contextLevel: "contextLevel",
      contextInstanceId: "contextInstanceId",
      courseId: "courseId"
    },
    decls: 1,
    vars: 2,
    consts: [[3, "component", "data"]],
    template: function CoreUserProfileFieldComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](0, "core-dynamic-component", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("component", ctx.componentClass)("data", ctx.data);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_7__.CoreDynamicComponent],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 27339
/*!***********************************************************!*\
  !*** ./node_modules/@ionic/core/components/p-D3_0lGfA.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   c: () => (/* binding */ r)
/* harmony export */ });
/* harmony import */ var _p_Dz7DXT_I_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./p-Dz7DXT_I.js */ 6300);
/* harmony import */ var _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./p-ZjP4CjeZ.js */ 50291);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */


let t;
const i = (e, o, i) => {
    const n = o.startsWith("animation") ? (r = e, void 0 === t && (t = void 0 === r.style.animationName && void 0 !== r.style.webkitAnimationName ? "-webkit-" : ""), t) : "";
    var r;
    e.style.setProperty(n + o, i);
  },
  n = (e = [], o) => {
    if (void 0 !== o) {
      const t = Array.isArray(o) ? o : [o];
      return [...e, ...t];
    }
    return e;
  },
  r = t => {
    let r,
      a,
      s,
      d,
      l,
      f,
      c,
      v,
      m,
      u,
      p,
      y = [],
      g = [],
      A = [],
      b = !1,
      C = {},
      E = [],
      h = [],
      S = {},
      j = 0,
      k = !1,
      D = !1,
      R = !0,
      T = !1,
      w = !0,
      F = !1;
    const I = t,
      W = [],
      K = [],
      M = [],
      P = [],
      Z = [],
      x = [],
      z = [],
      X = [],
      _ = [],
      q = [],
      B = [],
      G = "function" == typeof AnimationEffect || void 0 !== _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w && "function" == typeof _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w.AnimationEffect,
      H = "function" == typeof Element && "function" == typeof Element.prototype.animate && G,
      J = () => B,
      L = (e, o) => {
        const t = o.findIndex(o => o.c === e);
        t > -1 && o.splice(t, 1);
      },
      N = (e, o) => (((null == o ? void 0 : o.oneTimeCallback) ? K : W).push({
        c: e,
        o
      }), p),
      O = () => {
        H && (B.forEach(e => {
          e.cancel();
        }), B.length = 0);
      },
      Q = () => {
        x.forEach(e => {
          (null == e ? void 0 : e.parentNode) && e.parentNode.removeChild(e);
        }), x.length = 0;
      },
      U = () => void 0 !== l ? l : c ? c.getFill() : "both",
      V = () => void 0 !== v ? v : void 0 !== f ? f : c ? c.getDirection() : "normal",
      Y = () => k ? "linear" : void 0 !== s ? s : c ? c.getEasing() : "linear",
      $ = () => D ? 0 : void 0 !== m ? m : void 0 !== a ? a : c ? c.getDuration() : 0,
      ee = () => void 0 !== d ? d : c ? c.getIterations() : 1,
      oe = () => void 0 !== u ? u : void 0 !== r ? r : c ? c.getDelay() : 0,
      te = () => {
        0 !== j && (j--, 0 === j && ((() => {
          _.forEach(e => e()), q.forEach(e => e());
          const e = R ? 1 : 0,
            o = E,
            t = h,
            n = S;
          P.forEach(e => {
            const r = e.classList;
            o.forEach(e => r.add(e)), t.forEach(e => r.remove(e));
            for (const o in n) n.hasOwnProperty(o) && i(e, o, n[o]);
          }), m = void 0, v = void 0, u = void 0, W.forEach(o => o.c(e, p)), K.forEach(o => o.c(e, p)), K.length = 0, w = !0, R && (T = !0), R = !0;
        })(), c && c.animationFinish()));
      },
      ie = () => {
        (() => {
          z.forEach(e => e()), X.forEach(e => e());
          const e = g,
            o = A,
            t = C;
          P.forEach(n => {
            const r = n.classList;
            e.forEach(e => r.add(e)), o.forEach(e => r.remove(e));
            for (const e in t) t.hasOwnProperty(e) && i(n, e, t[e]);
          });
        })(), y.length > 0 && H && (P.forEach(e => {
          const o = e.animate(y, {
            id: I,
            delay: oe(),
            duration: $(),
            easing: Y(),
            iterations: ee(),
            fill: U(),
            direction: V()
          });
          o.pause(), B.push(o);
        }), B.length > 0 && (B[0].onfinish = () => {
          te();
        })), b = !0;
      },
      ne = e => {
        e = Math.min(Math.max(e, 0), .9999), H && B.forEach(o => {
          o.currentTime = o.effect.getComputedTiming().delay + $() * e, o.pause();
        });
      },
      re = e => {
        B.forEach(e => {
          e.effect.updateTiming({
            delay: oe(),
            duration: $(),
            easing: Y(),
            iterations: ee(),
            fill: U(),
            direction: V()
          });
        }), void 0 !== e && ne(e);
      },
      ae = (e = !1, o = !0, t) => (e && Z.forEach(i => {
        i.update(e, o, t);
      }), H && re(t), p),
      se = () => {
        b && (H ? B.forEach(e => {
          e.pause();
        }) : P.forEach(e => {
          i(e, "animation-play-state", "paused");
        }), F = !0);
      },
      de = e => new Promise(o => {
        (null == e ? void 0 : e.sync) && (D = !0, N(() => D = !1, {
          oneTimeCallback: !0
        })), b || ie(), T && (H && (ne(0), re()), T = !1), w && (j = Z.length + 1, w = !1);
        const t = () => {
            L(i, K), o();
          },
          i = () => {
            L(t, M), o();
          };
        N(i, {
          oneTimeCallback: !0
        }), M.push({
          c: t,
          o: {
            oneTimeCallback: !0
          }
        }), Z.forEach(e => {
          e.play();
        }), H ? (B.forEach(e => {
          e.play();
        }), 0 !== y.length && 0 !== P.length || te()) : te(), F = !1;
      }),
      le = (e, o) => {
        const t = y[0];
        return void 0 === t || void 0 !== t.offset && 0 !== t.offset ? y = [{
          offset: 0,
          [e]: o
        }, ...y] : t[e] = o, p;
      };
    return p = {
      parentAnimation: c,
      elements: P,
      childAnimations: Z,
      id: I,
      animationFinish: te,
      from: le,
      to: (e, o) => {
        const t = y[y.length - 1];
        return void 0 === t || void 0 !== t.offset && 1 !== t.offset ? y = [...y, {
          offset: 1,
          [e]: o
        }] : t[e] = o, p;
      },
      fromTo: (e, o, t) => le(e, o).to(e, t),
      parent: e => (c = e, p),
      play: de,
      pause: () => (Z.forEach(e => {
        e.pause();
      }), se(), p),
      stop: () => {
        Z.forEach(e => {
          e.stop();
        }), b && (O(), b = !1), k = !1, D = !1, w = !0, v = void 0, m = void 0, u = void 0, j = 0, T = !1, R = !0, F = !1, M.forEach(e => e.c(0, p)), M.length = 0;
      },
      destroy: e => (Z.forEach(o => {
        o.destroy(e);
      }), (e => {
        O(), e && Q();
      })(e), P.length = 0, Z.length = 0, y.length = 0, W.length = 0, K.length = 0, b = !1, w = !0, p),
      keyframes: e => {
        const o = y !== e;
        return y = e, o && (e => {
          H && J().forEach(o => {
            const t = o.effect;
            if (t.setKeyframes) t.setKeyframes(e);else {
              const i = new KeyframeEffect(t.target, e, t.getTiming());
              o.effect = i;
            }
          });
        })(y), p;
      },
      addAnimation: e => {
        if (null != e) if (Array.isArray(e)) for (const o of e) o.parent(p), Z.push(o);else e.parent(p), Z.push(e);
        return p;
      },
      addElement: o => {
        if (null != o) if (1 === o.nodeType) P.push(o);else if (o.length >= 0) for (let e = 0; e < o.length; e++) P.push(o[e]);else (0,_p_Dz7DXT_I_js__WEBPACK_IMPORTED_MODULE_0__.j)("createAnimation - Invalid addElement value.");
        return p;
      },
      update: ae,
      fill: e => (l = e, ae(!0), p),
      direction: e => (f = e, ae(!0), p),
      iterations: e => (d = e, ae(!0), p),
      duration: e => (H || 0 !== e || (e = 1), a = e, ae(!0), p),
      easing: e => (s = e, ae(!0), p),
      delay: e => (r = e, ae(!0), p),
      getWebAnimations: J,
      getKeyframes: () => y,
      getFill: U,
      getDirection: V,
      getDelay: oe,
      getIterations: ee,
      getEasing: Y,
      getDuration: $,
      afterAddRead: e => (_.push(e), p),
      afterAddWrite: e => (q.push(e), p),
      afterClearStyles: (e = []) => {
        for (const o of e) S[o] = "";
        return p;
      },
      afterStyles: (e = {}) => (S = e, p),
      afterRemoveClass: e => (h = n(h, e), p),
      afterAddClass: e => (E = n(E, e), p),
      beforeAddRead: e => (z.push(e), p),
      beforeAddWrite: e => (X.push(e), p),
      beforeClearStyles: (e = []) => {
        for (const o of e) C[o] = "";
        return p;
      },
      beforeStyles: (e = {}) => (C = e, p),
      beforeRemoveClass: e => (A = n(A, e), p),
      beforeAddClass: e => (g = n(g, e), p),
      onFinish: N,
      isRunning: () => 0 !== j && !F,
      progressStart: (e = !1, o) => (Z.forEach(t => {
        t.progressStart(e, o);
      }), se(), k = e, b || ie(), ae(!1, !0, o), p),
      progressStep: e => (Z.forEach(o => {
        o.progressStep(e);
      }), ne(e), p),
      progressEnd: (e, o, t) => (k = !1, Z.forEach(i => {
        i.progressEnd(e, o, t);
      }), void 0 !== t && (m = t), T = !1, R = !0, 0 === e ? (v = "reverse" === V() ? "normal" : "reverse", "reverse" === v && (R = !1), H ? (ae(), ne(1 - o)) : (u = (1 - o) * $() * -1, ae(!1, !1))) : 1 === e && (H ? (ae(), ne(o)) : (u = o * $() * -1, ae(!1, !1))), void 0 === e || c || de(), p)
    };
  };


/***/ },

/***/ 50291
/*!***********************************************************!*\
  !*** ./node_modules/@ionic/core/components/p-ZjP4CjeZ.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   d: () => (/* binding */ o),
/* harmony export */   w: () => (/* binding */ d)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const d = "undefined" != typeof window ? window : void 0,
  o = "undefined" != typeof document ? document : void 0;


/***/ },

/***/ 94277
/*!*********************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/button-active-DYHs4eIY.js ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   c: () => (/* binding */ createButtonActiveGesture)
/* harmony export */ });
/* harmony import */ var _index_BO5vYYqD_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index-BO5vYYqD.js */ 80006);
/* harmony import */ var _haptic_DzAMWJuk_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./haptic-DzAMWJuk.js */ 8235);
/* harmony import */ var _index_Bck1OwMs_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./index-Bck1OwMs.js */ 17584);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */



const createButtonActiveGesture = (el, isButton) => {
  let currentTouchedButton;
  let initialTouchedButton;
  const activateButtonAtPoint = (x, y, hapticFeedbackFn) => {
    if (typeof document === 'undefined') {
      return;
    }
    const target = document.elementFromPoint(x, y);
    if (!target || !isButton(target) || target.disabled) {
      clearActiveButton();
      return;
    }
    if (target !== currentTouchedButton) {
      clearActiveButton();
      setActiveButton(target, hapticFeedbackFn);
    }
  };
  const setActiveButton = (button, hapticFeedbackFn) => {
    currentTouchedButton = button;
    if (!initialTouchedButton) {
      initialTouchedButton = currentTouchedButton;
    }
    const buttonToModify = currentTouchedButton;
    (0,_index_BO5vYYqD_js__WEBPACK_IMPORTED_MODULE_0__.w)(() => buttonToModify.classList.add('ion-activated'));
    hapticFeedbackFn();
  };
  const clearActiveButton = (dispatchClick = false) => {
    if (!currentTouchedButton) {
      return;
    }
    const buttonToModify = currentTouchedButton;
    (0,_index_BO5vYYqD_js__WEBPACK_IMPORTED_MODULE_0__.w)(() => buttonToModify.classList.remove('ion-activated'));
    /**
     * Clicking on one button, but releasing on another button
     * does not dispatch a click event in browsers, so we
     * need to do it manually here. Some browsers will
     * dispatch a click if clicking on one button, dragging over
     * another button, and releasing on the original button. In that
     * case, we need to make sure we do not cause a double click there.
     */
    if (dispatchClick && initialTouchedButton !== currentTouchedButton) {
      currentTouchedButton.click();
    }
    currentTouchedButton = undefined;
  };
  return (0,_index_Bck1OwMs_js__WEBPACK_IMPORTED_MODULE_2__.createGesture)({
    el,
    gestureName: 'buttonActiveDrag',
    threshold: 0,
    onStart: ev => activateButtonAtPoint(ev.currentX, ev.currentY, _haptic_DzAMWJuk_js__WEBPACK_IMPORTED_MODULE_1__.b),
    onMove: ev => activateButtonAtPoint(ev.currentX, ev.currentY, _haptic_DzAMWJuk_js__WEBPACK_IMPORTED_MODULE_1__.a),
    onEnd: () => {
      clearActiveButton(true);
      (0,_haptic_DzAMWJuk_js__WEBPACK_IMPORTED_MODULE_1__.h)();
      initialTouchedButton = undefined;
    }
  });
};


/***/ },

/***/ 25051
/*!*****************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/capacitor-CFERIeaU.js ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   g: () => (/* binding */ getCapacitor)
/* harmony export */ });
/* harmony import */ var _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index-ZjP4CjeZ.js */ 10575);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */

const getCapacitor = () => {
  if (_index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_0__.w !== undefined) {
    return _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_0__.w.Capacitor;
  }
  return undefined;
};


/***/ },

/***/ 39929
/*!**************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/compare-with-utils-sObYyvOy.js ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   c: () => (/* binding */ compareOptions),
/* harmony export */   i: () => (/* binding */ isOptionSelected)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
/**
 * Uses the compareWith param to compare two values to determine if they are equal.
 *
 * @param currentValue The current value of the control.
 * @param compareValue The value to compare against.
 * @param compareWith The function or property name to use to compare values.
 */
const compareOptions = (currentValue, compareValue, compareWith) => {
  if (typeof compareWith === 'function') {
    return compareWith(currentValue, compareValue);
  } else if (typeof compareWith === 'string') {
    return currentValue[compareWith] === compareValue[compareWith];
  } else {
    return Array.isArray(compareValue) ? compareValue.includes(currentValue) : currentValue === compareValue;
  }
};
/**
 * Compares a value against the current value(s) to determine if it is selected.
 *
 * @param currentValue The current value of the control.
 * @param compareValue The value to compare against.
 * @param compareWith The function or property name to use to compare values.
 */
const isOptionSelected = (currentValue, compareValue, compareWith) => {
  if (currentValue === undefined) {
    return false;
  }
  if (Array.isArray(currentValue)) {
    return currentValue.some(val => compareOptions(val, compareValue, compareWith));
  } else {
    return compareOptions(currentValue, compareValue, compareWith);
  }
};


/***/ },

/***/ 72853
/*!*********************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/focus-visible-BmVRXR1y.js ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   startFocusVisible: () => (/* binding */ startFocusVisible)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const ION_FOCUSED = 'ion-focused';
const ION_FOCUSABLE = 'ion-focusable';
const FOCUS_KEYS = ['Tab', 'ArrowDown', 'Space', 'Escape', ' ', 'Shift', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'Home', 'End'];
const startFocusVisible = rootEl => {
  let currentFocus = [];
  let keyboardMode = true;
  const ref = rootEl ? rootEl.shadowRoot : document;
  const root = rootEl ? rootEl : document.body;
  const setFocus = elements => {
    currentFocus.forEach(el => el.classList.remove(ION_FOCUSED));
    elements.forEach(el => el.classList.add(ION_FOCUSED));
    currentFocus = elements;
  };
  const pointerDown = () => {
    keyboardMode = false;
    setFocus([]);
  };
  const onKeydown = ev => {
    keyboardMode = FOCUS_KEYS.includes(ev.key);
    if (!keyboardMode) {
      setFocus([]);
    }
  };
  const onFocusin = ev => {
    if (keyboardMode && ev.composedPath !== undefined) {
      const toFocus = ev.composedPath().filter(el => {
        // TODO(FW-2832): type
        if (el.classList) {
          return el.classList.contains(ION_FOCUSABLE);
        }
        return false;
      });
      setFocus(toFocus);
    }
  };
  const onFocusout = () => {
    if (ref.activeElement === root) {
      setFocus([]);
    }
  };
  ref.addEventListener('keydown', onKeydown);
  ref.addEventListener('focusin', onFocusin);
  ref.addEventListener('focusout', onFocusout);
  ref.addEventListener('touchstart', pointerDown, {
    passive: true
  });
  ref.addEventListener('mousedown', pointerDown);
  const destroy = () => {
    ref.removeEventListener('keydown', onKeydown);
    ref.removeEventListener('focusin', onFocusin);
    ref.removeEventListener('focusout', onFocusout);
    ref.removeEventListener('touchstart', pointerDown);
    ref.removeEventListener('mousedown', pointerDown);
  };
  return {
    destroy,
    setFocus
  };
};


/***/ },

/***/ 8235
/*!**************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/haptic-DzAMWJuk.js ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   I: () => (/* binding */ ImpactStyle),
/* harmony export */   a: () => (/* binding */ hapticSelectionChanged),
/* harmony export */   b: () => (/* binding */ hapticSelectionStart),
/* harmony export */   c: () => (/* binding */ hapticSelection),
/* harmony export */   d: () => (/* binding */ hapticImpact),
/* harmony export */   h: () => (/* binding */ hapticSelectionEnd)
/* harmony export */ });
/* harmony import */ var _capacitor_CFERIeaU_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./capacitor-CFERIeaU.js */ 25051);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */

var ImpactStyle;
(function (ImpactStyle) {
  /**
   * A collision between large, heavy user interface elements
   *
   * @since 1.0.0
   */
  ImpactStyle["Heavy"] = "HEAVY";
  /**
   * A collision between moderately sized user interface elements
   *
   * @since 1.0.0
   */
  ImpactStyle["Medium"] = "MEDIUM";
  /**
   * A collision between small, light user interface elements
   *
   * @since 1.0.0
   */
  ImpactStyle["Light"] = "LIGHT";
})(ImpactStyle || (ImpactStyle = {}));
var NotificationType;
(function (NotificationType) {
  /**
   * A notification feedback type indicating that a task has completed successfully
   *
   * @since 1.0.0
   */
  NotificationType["Success"] = "SUCCESS";
  /**
   * A notification feedback type indicating that a task has produced a warning
   *
   * @since 1.0.0
   */
  NotificationType["Warning"] = "WARNING";
  /**
   * A notification feedback type indicating that a task has failed
   *
   * @since 1.0.0
   */
  NotificationType["Error"] = "ERROR";
})(NotificationType || (NotificationType = {}));
const HapticEngine = {
  getEngine() {
    const capacitor = (0,_capacitor_CFERIeaU_js__WEBPACK_IMPORTED_MODULE_0__.g)();
    if (capacitor === null || capacitor === void 0 ? void 0 : capacitor.isPluginAvailable('Haptics')) {
      // Capacitor
      return capacitor.Plugins.Haptics;
    }
    return undefined;
  },
  available() {
    const engine = this.getEngine();
    if (!engine) {
      return false;
    }
    const capacitor = (0,_capacitor_CFERIeaU_js__WEBPACK_IMPORTED_MODULE_0__.g)();
    /**
     * Developers can manually import the
     * Haptics plugin in their app which will cause
     * getEngine to return the Haptics engine. However,
     * the Haptics engine will throw an error if
     * used in a web browser that does not support
     * the Vibrate API. This check avoids that error
     * if the browser does not support the Vibrate API.
     */
    if ((capacitor === null || capacitor === void 0 ? void 0 : capacitor.getPlatform()) === 'web') {
      // eslint-disable-next-line @typescript-eslint/prefer-optional-chain
      return typeof navigator !== 'undefined' && navigator.vibrate !== undefined;
    }
    return true;
  },
  impact(options) {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    engine.impact({
      style: options.style
    });
  },
  notification(options) {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    engine.notification({
      type: options.type
    });
  },
  selection() {
    this.impact({
      style: ImpactStyle.Light
    });
  },
  selectionStart() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    engine.selectionStart();
  },
  selectionChanged() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    engine.selectionChanged();
  },
  selectionEnd() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    engine.selectionEnd();
  }
};
/**
 * Check to see if the Haptic Plugin is available
 * @return Returns `true` or false if the plugin is available
 */
const hapticAvailable = () => {
  return HapticEngine.available();
};
/**
 * Trigger a selection changed haptic event. Good for one-time events
 * (not for gestures)
 */
const hapticSelection = () => {
  hapticAvailable() && HapticEngine.selection();
};
/**
 * Tell the haptic engine that a gesture for a selection change is starting.
 */
const hapticSelectionStart = () => {
  hapticAvailable() && HapticEngine.selectionStart();
};
/**
 * Tell the haptic engine that a selection changed during a gesture.
 */
const hapticSelectionChanged = () => {
  hapticAvailable() && HapticEngine.selectionChanged();
};
/**
 * Tell the haptic engine we are done with a gesture. This needs to be
 * called lest resources are not properly recycled.
 */
const hapticSelectionEnd = () => {
  hapticAvailable() && HapticEngine.selectionEnd();
};
/**
 * Use this to indicate success/failure/warning to the user.
 * options should be of the type `{ style: ImpactStyle.LIGHT }` (or `MEDIUM`/`HEAVY`)
 */
const hapticImpact = options => {
  hapticAvailable() && HapticEngine.impact(options);
};


/***/ },

/***/ 75322
/*!*************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/index-BtSaw6rF.js ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   I: () => (/* binding */ ION_CONTENT_CLASS_SELECTOR),
/* harmony export */   a: () => (/* binding */ findClosestIonContent),
/* harmony export */   b: () => (/* binding */ findIonContent),
/* harmony export */   c: () => (/* binding */ ION_CONTENT_ELEMENT_SELECTOR),
/* harmony export */   d: () => (/* binding */ disableContentScrollY),
/* harmony export */   e: () => (/* binding */ findRefresherScrollHost),
/* harmony export */   f: () => (/* binding */ findRefresherInContent),
/* harmony export */   g: () => (/* binding */ getScrollElement),
/* harmony export */   h: () => (/* binding */ scrollByPoint),
/* harmony export */   i: () => (/* binding */ isIonContent),
/* harmony export */   p: () => (/* binding */ printIonContentErrorMsg),
/* harmony export */   r: () => (/* binding */ resetContentScrollY),
/* harmony export */   s: () => (/* binding */ scrollToTop)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _helpers_BjdWhv_b_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./helpers-BjdWhv-b.js */ 77938);
/* harmony import */ var _index_BO5vYYqD_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./index-BO5vYYqD.js */ 80006);

/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */


const ION_CONTENT_TAG_NAME = 'ION-CONTENT';
const ION_CONTENT_ELEMENT_SELECTOR = 'ion-content';
const ION_CONTENT_CLASS_SELECTOR = '.ion-content-scroll-host';
/**
 * Selector used for implementations reliant on `<ion-content>` for scroll event changes.
 *
 * Developers should use the `.ion-content-scroll-host` selector to target the element emitting
 * scroll events. With virtual scroll implementations this will be the host element for
 * the scroll viewport.
 */
const ION_CONTENT_SELECTOR = `${ION_CONTENT_ELEMENT_SELECTOR}, ${ION_CONTENT_CLASS_SELECTOR}`;
const isIonContent = el => el.tagName === ION_CONTENT_TAG_NAME;
/**
 * Waits for the element host fully initialize before
 * returning the inner scroll element.
 *
 * For `ion-content` the scroll target will be the result
 * of the `getScrollElement` function.
 *
 * For custom implementations it will be the element host
 * or a selector within the host, if supplied through `scrollTarget`.
 */
const getScrollElement = /*#__PURE__*/function () {
  var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (el) {
    if (isIonContent(el)) {
      yield new Promise(resolve => (0,_helpers_BjdWhv_b_js__WEBPACK_IMPORTED_MODULE_1__.c)(el, resolve));
      return el.getScrollElement();
    }
    return el;
  });
  return function getScrollElement(_x) {
    return _ref.apply(this, arguments);
  };
}();
/**
 * Queries the element matching the selector for IonContent.
 * See ION_CONTENT_SELECTOR for the selector used.
 */
const findIonContent = el => {
  /**
   * First we try to query the custom scroll host selector in cases where
   * the implementation is using an outer `ion-content` with an inner custom
   * scroll container.
   */
  const customContentHost = el.querySelector(ION_CONTENT_CLASS_SELECTOR);
  if (customContentHost) {
    return customContentHost;
  }
  return el.querySelector(ION_CONTENT_SELECTOR);
};
/**
 * Queries the closest element matching the selector for IonContent.
 */
const findClosestIonContent = el => {
  return el.closest(ION_CONTENT_SELECTOR);
};
/**
 * Queries the custom scroll host an `ion-refresher` scrolls with in the given
 * `ion-content`. A refresher only pairs with the first host.
 */
const findRefresherScrollHost = ionContent => {
  return ionContent.querySelector(ION_CONTENT_CLASS_SELECTOR);
};
/**
 * Queries the `ion-refresher` that scrolls with the given content element,
 * which may be an `ion-content` or a custom scroll host. A refresher is a
 * `slot="fixed"` child of `ion-content`, so it is a sibling of a scroll host
 * rather than a descendant of it.
 */
const findRefresherInContent = contentEl => {
  // An `ion-content` owns any refresher inside it, scroll host or not.
  if (isIonContent(contentEl)) {
    return contentEl.querySelector('ion-refresher');
  }
  // A refresher needs an `ion-content` ancestor to initialize.
  const ionContent = contentEl.closest(ION_CONTENT_ELEMENT_SELECTOR);
  if (ionContent === null) {
    return null;
  }
  // Any scroll host other than the refresher's own has no refresher.
  const refresherScrollHost = findRefresherScrollHost(ionContent);
  if (refresherScrollHost === null || !refresherScrollHost.contains(contentEl)) {
    return null;
  }
  return ionContent.querySelector('ion-refresher');
};
/**
 * Scrolls to the top of the element. If an `ion-content` is found, it will scroll
 * using the public API `scrollToTop` with a duration.
 */
const scrollToTop = (el, durationMs) => {
  if (isIonContent(el)) {
    const content = el;
    return content.scrollToTop(durationMs);
  }
  return Promise.resolve(el.scrollTo({
    top: 0,
    left: 0,
    behavior: 'smooth'
  }));
};
/**
 * Scrolls by a specified X/Y distance in the component. If an `ion-content` is found, it will scroll
 * using the public API `scrollByPoint` with a duration.
 */
const scrollByPoint = (el, x, y, durationMs) => {
  if (isIonContent(el)) {
    const content = el;
    return content.scrollByPoint(x, y, durationMs);
  }
  return Promise.resolve(el.scrollBy({
    top: y,
    left: x,
    behavior: durationMs > 0 ? 'smooth' : 'auto'
  }));
};
/**
 * Prints an error informing developers that an implementation requires an element to be used
 * within either the `ion-content` selector or the `.ion-content-scroll-host` class.
 */
const printIonContentErrorMsg = el => {
  return (0,_index_BO5vYYqD_js__WEBPACK_IMPORTED_MODULE_2__.t)(el, ION_CONTENT_ELEMENT_SELECTOR);
};
/**
 * Several components in Ionic need to prevent scrolling
 * during a gesture (card modal, range, item sliding, etc).
 * Use this utility to account for ion-content and custom content hosts.
 */
const disableContentScrollY = contentEl => {
  if (isIonContent(contentEl)) {
    const ionContent = contentEl;
    const initialScrollY = ionContent.scrollY;
    ionContent.scrollY = false;
    /**
     * This should be passed into resetContentScrollY
     * so that we can revert ion-content's scrollY to the
     * correct state. For example, if scrollY = false
     * initially, we do not want to enable scrolling
     * when we call resetContentScrollY.
     */
    return initialScrollY;
  } else {
    contentEl.style.setProperty('overflow', 'hidden');
    return true;
  }
};
const resetContentScrollY = (contentEl, initialScrollY) => {
  if (isIonContent(contentEl)) {
    contentEl.scrollY = initialScrollY;
  } else {
    contentEl.style.removeProperty('overflow');
  }
};


/***/ },

/***/ 33384
/*!*************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/index-DPdv7pZv.js ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   a: () => (/* binding */ arrowBackSharp),
/* harmony export */   b: () => (/* binding */ closeCircle),
/* harmony export */   c: () => (/* binding */ chevronBack),
/* harmony export */   d: () => (/* binding */ closeSharp),
/* harmony export */   e: () => (/* binding */ searchSharp),
/* harmony export */   f: () => (/* binding */ checkmarkOutline),
/* harmony export */   g: () => (/* binding */ ellipseOutline),
/* harmony export */   h: () => (/* binding */ arrowDown),
/* harmony export */   i: () => (/* binding */ caretBackSharp),
/* harmony export */   j: () => (/* binding */ reorderThreeOutline),
/* harmony export */   k: () => (/* binding */ reorderTwoSharp),
/* harmony export */   l: () => (/* binding */ chevronDown),
/* harmony export */   m: () => (/* binding */ chevronForwardOutline),
/* harmony export */   n: () => (/* binding */ ellipsisHorizontal),
/* harmony export */   o: () => (/* binding */ caretUpSharp),
/* harmony export */   p: () => (/* binding */ chevronForward),
/* harmony export */   q: () => (/* binding */ caretDownSharp),
/* harmony export */   r: () => (/* binding */ removeOutline),
/* harmony export */   s: () => (/* binding */ searchOutline),
/* harmony export */   t: () => (/* binding */ close),
/* harmony export */   u: () => (/* binding */ menuOutline),
/* harmony export */   v: () => (/* binding */ menuSharp),
/* harmony export */   w: () => (/* binding */ chevronExpand),
/* harmony export */   x: () => (/* binding */ eyeOff),
/* harmony export */   y: () => (/* binding */ eye)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
/* Ionicons v8.1.1, ES Modules */

const arrowBackSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M244 400 100 256l144-144M120 256h292' stroke-linecap='square' stroke-miterlimit='10' stroke-width='48px' class='ionicon-fill-none'/></svg>";
const arrowDown = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='m112 268 144 144 144-144M256 392V100' stroke-linecap='round' stroke-linejoin='round' stroke-width='48px' class='ionicon-fill-none'/></svg>";
const caretBackSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M368 64 144 256l224 192z'/></svg>";
const caretDownSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='m64 144 192 224 192-224z'/></svg>";
const caretUpSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M448 368 256 144 64 368z'/></svg>";
const checkmarkOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M416 128 192 384l-96-96' stroke-linecap='round' stroke-linejoin='round' class='ionicon-fill-none ionicon-stroke-width'/></svg>";
const chevronBack = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M328 112 184 256l144 144' stroke-linecap='round' stroke-linejoin='round' stroke-width='48px' class='ionicon-fill-none'/></svg>";
const chevronDown = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='m112 184 144 144 144-144' stroke-linecap='round' stroke-linejoin='round' stroke-width='48px' class='ionicon-fill-none'/></svg>";
const chevronExpand = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='48' d='m136 208 120-104 120 104M136 304l120 104 120-104' class='ionicon-fill-none'/></svg>";
const chevronForward = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='m184 112 144 144-144 144' stroke-linecap='round' stroke-linejoin='round' stroke-width='48px' class='ionicon-fill-none'/></svg>";
const chevronForwardOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='m184 112 144 144-144 144' stroke-linecap='round' stroke-linejoin='round' stroke-width='48px' class='ionicon-fill-none'/></svg>";
const close = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='m289.94 256 95-95A24 24 0 0 0 351 127l-95 95-95-95a24 24 0 0 0-34 34l95 95-95 95a24 24 0 1 0 34 34l95-95 95 95a24 24 0 0 0 34-34Z'/></svg>";
const closeCircle = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M256 48C141.31 48 48 141.31 48 256s93.31 208 208 208 208-93.31 208-208S370.69 48 256 48m75.31 260.69a16 16 0 1 1-22.62 22.62L256 278.63l-52.69 52.68a16 16 0 0 1-22.62-22.62L233.37 256l-52.68-52.69a16 16 0 0 1 22.62-22.62L256 233.37l52.69-52.68a16 16 0 0 1 22.62 22.62L278.63 256Z'/></svg>";
const closeSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256z'/></svg>";
const ellipseOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><circle cx='256' cy='256' r='192' stroke-linecap='round' stroke-linejoin='round' class='ionicon-fill-none ionicon-stroke-width'/></svg>";
const ellipsisHorizontal = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><circle cx='256' cy='256' r='48'/><circle cx='416' cy='256' r='48'/><circle cx='96' cy='256' r='48'/></svg>";
const eye = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><circle cx='256' cy='256' r='64'/><path d='M490.84 238.6c-26.46-40.92-60.79-75.68-99.27-100.53C349 110.55 302 96 255.66 96c-42.52 0-84.33 12.15-124.27 36.11-40.73 24.43-77.63 60.12-109.68 106.07a31.92 31.92 0 0 0-.64 35.54c26.41 41.33 60.4 76.14 98.28 100.65C162 402 207.9 416 255.66 416c46.71 0 93.81-14.43 136.2-41.72 38.46-24.77 72.72-59.66 99.08-100.92a32.2 32.2 0 0 0-.1-34.76M256 352a96 96 0 1 1 96-96 96.11 96.11 0 0 1-96 96'/></svg>";
const eyeOff = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M432 448a15.92 15.92 0 0 1-11.31-4.69l-352-352a16 16 0 0 1 22.62-22.62l352 352A16 16 0 0 1 432 448M248 315.85l-51.79-51.79a2 2 0 0 0-3.39 1.69 64.11 64.11 0 0 0 53.49 53.49 2 2 0 0 0 1.69-3.39M264 196.15 315.87 248a2 2 0 0 0 3.4-1.69 64.13 64.13 0 0 0-53.55-53.55 2 2 0 0 0-1.72 3.39'/><path d='M491 273.36a32.2 32.2 0 0 0-.1-34.76c-26.46-40.92-60.79-75.68-99.27-100.53C349 110.55 302 96 255.68 96a226.5 226.5 0 0 0-71.82 11.79 4 4 0 0 0-1.56 6.63l47.24 47.24a4 4 0 0 0 3.82 1.05 96 96 0 0 1 116 116 4 4 0 0 0 1.05 3.81l67.95 68a4 4 0 0 0 5.4.24 343.8 343.8 0 0 0 67.24-77.4M256 352a96 96 0 0 1-93.3-118.63 4 4 0 0 0-1.05-3.81l-66.84-66.87a4 4 0 0 0-5.41-.23c-24.39 20.81-47 46.13-67.67 75.72a31.92 31.92 0 0 0-.64 35.54c26.41 41.33 60.39 76.14 98.28 100.65C162.06 402 207.92 416 255.68 416a238.2 238.2 0 0 0 72.64-11.55 4 4 0 0 0 1.61-6.64l-47.47-47.46a4 4 0 0 0-3.81-1.05A96 96 0 0 1 256 352'/></svg>";
const menuOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M80 160h352M80 256h352M80 352h352' stroke-linecap='round' stroke-miterlimit='10' class='ionicon-fill-none ionicon-stroke-width'/></svg>";
const menuSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M64 384h384v-42.67H64Zm0-106.67h384v-42.66H64ZM64 128v42.67h384V128Z'/></svg>";
const removeOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M400 256H112' stroke-linecap='round' stroke-linejoin='round' class='ionicon-fill-none ionicon-stroke-width'/></svg>";
const reorderThreeOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M96 256h320M96 176h320M96 336h320' stroke-linecap='round' stroke-linejoin='round' class='ionicon-fill-none ionicon-stroke-width'/></svg>";
const reorderTwoSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M118 304h276M118 208h276' stroke-linecap='square' stroke-linejoin='round' stroke-width='44px' class='ionicon-fill-none'/></svg>";
const searchOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M221.09 64a157.09 157.09 0 1 0 157.09 157.09A157.1 157.1 0 0 0 221.09 64Z' stroke-miterlimit='10' class='ionicon-fill-none ionicon-stroke-width'/><path d='M338.29 338.29 448 448' stroke-linecap='round' stroke-miterlimit='10' class='ionicon-fill-none ionicon-stroke-width'/></svg>";
const searchSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M464 428 339.92 303.9a160.48 160.48 0 0 0 30.72-94.58C370.64 120.37 298.27 48 209.32 48S48 120.37 48 209.32s72.37 161.32 161.32 161.32a160.48 160.48 0 0 0 94.58-30.72L428 464ZM209.32 319.69a110.38 110.38 0 1 1 110.37-110.37 110.5 110.5 0 0 1-110.37 110.37'/></svg>";


/***/ },

/***/ 34929
/*!****************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/item-multiple-inputs-C3sFR5gE.js ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   c: () => (/* binding */ createItemMultipleInputsObserver)
/* harmony export */ });
/* harmony import */ var _index_BO5vYYqD_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index-BO5vYYqD.js */ 80006);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */


/**
 * `item-multiple-inputs` is toggled on the item after its form controls render,
 * so a control whose focus styling depends on it needs to re-render when it flips.
 *
 * @internal
 * @param el The form control whose closest `ion-item` should be observed.
 * @param onChange Called whenever one of `classNames` is added or removed.
 * @param classNames The item classes the caller's rendering depends on. A caller
 * reading more than one must list them all, or changes to the rest are ignored.
 * @returns The observer to disconnect in `disconnectedCallback`, or `undefined`
 * if it could not be created.
 */
const createItemMultipleInputsObserver = (el, onChange, classNames = ['item-multiple-inputs']) => {
  const item = el.closest('ion-item');
  if (!item || false || typeof MutationObserver === 'undefined') {
    return undefined;
  }
  const readClasses = () => classNames.map(name => item.classList.contains(name)).join(',');
  let previousClasses = readClasses();
  const observer = new MutationObserver(() => {
    const currentClasses = readClasses();
    if (currentClasses !== previousClasses) {
      previousClasses = currentClasses;
      onChange();
    }
  });
  observer.observe(item, {
    attributes: true,
    attributeFilter: ['class']
  });
  return observer;
};


/***/ },

/***/ 2954
/*!****************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/keyboard-CUw4ekVy.js ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   K: () => (/* binding */ Keyboard),
/* harmony export */   a: () => (/* binding */ KeyboardResize)
/* harmony export */ });
/* harmony import */ var _capacitor_CFERIeaU_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./capacitor-CFERIeaU.js */ 25051);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */

var ExceptionCode;
(function (ExceptionCode) {
  /**
   * API is not implemented.
   *
   * This usually means the API can't be used because it is not implemented for
   * the current platform.
   */
  ExceptionCode["Unimplemented"] = "UNIMPLEMENTED";
  /**
   * API is not available.
   *
   * This means the API can't be used right now because:
   *   - it is currently missing a prerequisite, such as network connectivity
   *   - it requires a particular platform or browser version
   */
  ExceptionCode["Unavailable"] = "UNAVAILABLE";
})(ExceptionCode || (ExceptionCode = {}));
var KeyboardResize;
(function (KeyboardResize) {
  /**
   * Only the `body` HTML element will be resized.
   * Relative units are not affected, because the viewport does not change.
   *
   * @since 1.0.0
   */
  KeyboardResize["Body"] = "body";
  /**
   * Only the `ion-app` HTML element will be resized.
   * Use it only for Ionic Framework apps.
   *
   * @since 1.0.0
   */
  KeyboardResize["Ionic"] = "ionic";
  /**
   * The whole native Web View will be resized when the keyboard shows/hides.
   * This affects the `vh` relative unit.
   *
   * @since 1.0.0
   */
  KeyboardResize["Native"] = "native";
  /**
   * Neither the app nor the Web View are resized.
   *
   * @since 1.0.0
   */
  KeyboardResize["None"] = "none";
})(KeyboardResize || (KeyboardResize = {}));
const Keyboard = {
  getEngine() {
    const capacitor = (0,_capacitor_CFERIeaU_js__WEBPACK_IMPORTED_MODULE_0__.g)();
    if (capacitor === null || capacitor === void 0 ? void 0 : capacitor.isPluginAvailable('Keyboard')) {
      return capacitor.Plugins.Keyboard;
    }
    return undefined;
  },
  getResizeMode() {
    const engine = this.getEngine();
    if (!(engine === null || engine === void 0 ? void 0 : engine.getResizeMode)) {
      return Promise.resolve(undefined);
    }
    return engine.getResizeMode().catch(e => {
      if (e.code === ExceptionCode.Unimplemented) {
        // If the native implementation is not available
        // we treat it the same as if the plugin is not available.
        return undefined;
      }
      throw e;
    });
  }
};


/***/ },

/***/ 17387
/*!***************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/keyboard-controller-BaaVITYt.js ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   c: () => (/* binding */ createKeyboardController)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./index-ZjP4CjeZ.js */ 10575);
/* harmony import */ var _keyboard_CUw4ekVy_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./keyboard-CUw4ekVy.js */ 2954);

/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */



/**
 * The element that resizes when the keyboard opens
 * is going to depend on the resize mode
 * which is why we check that here.
 */
const getResizeContainer = resizeMode => {
  /**
   * If doc is undefined then we are
   * in an SSR environment, so the keyboard
   * adjustment does not apply.
   * If the webview does not resize then there
   * is no container to resize.
   */
  if (_index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.d === undefined || resizeMode === _keyboard_CUw4ekVy_js__WEBPACK_IMPORTED_MODULE_2__.a.None || resizeMode === undefined) {
    return null;
  }
  /**
   * The three remaining resize modes: Native, Ionic, and Body
   * all cause `ion-app` to resize, so we can listen for changes
   * on that. In the event `ion-app` is not available then
   * we can fall back to `body`.
   */
  const ionApp = _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.d.querySelector('ion-app');
  return ionApp !== null && ionApp !== void 0 ? ionApp : _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.d.body;
};
/**
 * Get the height of ion-app or body.
 * This is used for determining if the webview
 * has resized before the keyboard closed.
 * */
const getResizeContainerHeight = resizeMode => {
  const containerElement = getResizeContainer(resizeMode);
  return containerElement === null ? 0 : containerElement.clientHeight;
};
/**
 * Creates a controller that tracks and reacts to opening or closing the keyboard.
 *
 * @internal
 * @param keyboardChangeCallback A function to call when the keyboard opens or closes.
 */
const createKeyboardController = /*#__PURE__*/function () {
  var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (keyboardChangeCallback) {
    let keyboardWillShowHandler;
    let keyboardWillHideHandler;
    let keyboardVisible;
    /**
     * This lets us determine if the webview content
     * has resized as a result of the keyboard.
     */
    let initialResizeContainerHeight;
    const init = /*#__PURE__*/function () {
      var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        const resizeOptions = yield _keyboard_CUw4ekVy_js__WEBPACK_IMPORTED_MODULE_2__.K.getResizeMode();
        const resizeMode = resizeOptions === undefined ? undefined : resizeOptions.mode;
        keyboardWillShowHandler = () => {
          /**
           * We need to compute initialResizeContainerHeight right before
           * the keyboard opens to guarantee the resize container is visible.
           * The resize container may not be visible if we compute this
           * as soon as the keyboard controller is created.
           * We should only need to do this once to avoid additional clientHeight
           * computations.
           */
          if (initialResizeContainerHeight === undefined) {
            initialResizeContainerHeight = getResizeContainerHeight(resizeMode);
          }
          keyboardVisible = true;
          fireChangeCallback(keyboardVisible, resizeMode);
        };
        keyboardWillHideHandler = () => {
          keyboardVisible = false;
          fireChangeCallback(keyboardVisible, resizeMode);
        };
        _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w === null || _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w === void 0 ? void 0 : _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w.addEventListener('keyboardWillShow', keyboardWillShowHandler);
        _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w === null || _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w === void 0 ? void 0 : _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w.addEventListener('keyboardWillHide', keyboardWillHideHandler);
      });
      return function init() {
        return _ref2.apply(this, arguments);
      };
    }();
    const fireChangeCallback = (state, resizeMode) => {
      if (keyboardChangeCallback) {
        keyboardChangeCallback(state, createResizePromiseIfNeeded(resizeMode));
      }
    };
    /**
     * Code responding to keyboard lifecycles may need
     * to show/hide content once the webview has
     * resized as a result of the keyboard showing/hiding.
     * createResizePromiseIfNeeded provides a way for code to wait for the
     * resize event that was triggered as a result of the keyboard.
     */
    const createResizePromiseIfNeeded = resizeMode => {
      if (
      /**
       * If we are in an SSR environment then there is
       * no window to resize. Additionally, if there
       * is no resize mode or the resize mode is "None"
       * then initialResizeContainerHeight will be 0
       */
      initialResizeContainerHeight === 0 ||
      /**
       * If the keyboard is closed before the webview resizes initially
       * then the webview will never resize.
       */
      initialResizeContainerHeight === getResizeContainerHeight(resizeMode)) {
        return;
      }
      /**
       * Get the resize container so we can
       * attach the ResizeObserver below to
       * the correct element.
       */
      const containerElement = getResizeContainer(resizeMode);
      if (containerElement === null) {
        return;
      }
      /**
       * Some part of the web content should resize,
       * and we need to listen for a resize.
       */
      return new Promise(resolve => {
        const callback = () => {
          /**
           * As per the spec, the ResizeObserver
           * will fire when observation starts if
           * the observed element is rendered and does not
           * have a size of 0 x 0. However, the watched element
           * may or may not have resized by the time this first
           * callback is fired. As a result, we need to check
           * the dimensions of the element.
           *
           * https://www.w3.org/TR/resize-observer/#intro
           */
          if (containerElement.clientHeight === initialResizeContainerHeight) {
            /**
             * The resize happened, so stop listening
             * for resize on this element.
             */
            ro.disconnect();
            resolve();
          }
        };
        /**
         * In Capacitor there can be delay between when the window
         * resizes and when the container element resizes, so we cannot
         * rely on a 'resize' event listener on the window.
         * Instead, we need to determine when the container
         * element resizes using a ResizeObserver.
         */
        const ro = new ResizeObserver(callback);
        ro.observe(containerElement);
      });
    };
    const destroy = () => {
      _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w === null || _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w === void 0 ? void 0 : _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w.removeEventListener('keyboardWillShow', keyboardWillShowHandler);
      _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w === null || _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w === void 0 ? void 0 : _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w.removeEventListener('keyboardWillHide', keyboardWillHideHandler);
      keyboardWillShowHandler = keyboardWillHideHandler = undefined;
    };
    const isKeyboardVisible = () => keyboardVisible;
    yield init();
    return {
      init,
      destroy,
      isKeyboardVisible
    };
  });
  return function createKeyboardController(_x) {
    return _ref.apply(this, arguments);
  };
}();


/***/ },

/***/ 24753
/*!****************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/keyboard-ywgs5efA.js ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KEYBOARD_DID_CLOSE: () => (/* binding */ KEYBOARD_DID_CLOSE),
/* harmony export */   KEYBOARD_DID_OPEN: () => (/* binding */ KEYBOARD_DID_OPEN),
/* harmony export */   copyVisualViewport: () => (/* binding */ copyVisualViewport),
/* harmony export */   keyboardDidClose: () => (/* binding */ keyboardDidClose),
/* harmony export */   keyboardDidOpen: () => (/* binding */ keyboardDidOpen),
/* harmony export */   keyboardDidResize: () => (/* binding */ keyboardDidResize),
/* harmony export */   resetKeyboardAssist: () => (/* binding */ resetKeyboardAssist),
/* harmony export */   setKeyboardClose: () => (/* binding */ setKeyboardClose),
/* harmony export */   setKeyboardOpen: () => (/* binding */ setKeyboardOpen),
/* harmony export */   startKeyboardAssist: () => (/* binding */ startKeyboardAssist),
/* harmony export */   trackViewportChanges: () => (/* binding */ trackViewportChanges)
/* harmony export */ });
/* harmony import */ var _keyboard_CUw4ekVy_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./keyboard-CUw4ekVy.js */ 2954);
/* harmony import */ var _capacitor_CFERIeaU_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./capacitor-CFERIeaU.js */ 25051);
/* harmony import */ var _index_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./index-ZjP4CjeZ.js */ 10575);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */



const KEYBOARD_DID_OPEN = 'ionKeyboardDidShow';
const KEYBOARD_DID_CLOSE = 'ionKeyboardDidHide';
const KEYBOARD_THRESHOLD = 150;
// TODO(FW-2832): types
let previousVisualViewport = {};
let currentVisualViewport = {};
let keyboardOpen = false;
/**
 * This is only used for tests
 */
const resetKeyboardAssist = () => {
  previousVisualViewport = {};
  currentVisualViewport = {};
  keyboardOpen = false;
};
const startKeyboardAssist = win => {
  const nativeEngine = _keyboard_CUw4ekVy_js__WEBPACK_IMPORTED_MODULE_0__.K.getEngine();
  /**
   * If the native keyboard plugin is available
   * then we are running in a native environment. As a result
   * we should only listen on the native events instead of
   * using the Visual Viewport as the Ionic webview manipulates
   * how it resizes such that the Visual Viewport API is not
   * reliable here.
   */
  if (nativeEngine) {
    startNativeListeners(win);
  } else {
    if (!win.visualViewport) {
      return;
    }
    currentVisualViewport = copyVisualViewport(win.visualViewport);
    win.visualViewport.onresize = () => {
      trackViewportChanges(win);
      if (keyboardDidOpen() || keyboardDidResize(win)) {
        setKeyboardOpen(win);
      } else if (keyboardDidClose(win)) {
        setKeyboardClose(win);
      }
    };
  }
};
/**
 * Listen for events fired by native keyboard plugin
 * in Capacitor/Cordova so devs only need to listen
 * in one place.
 */
const startNativeListeners = win => {
  win.addEventListener('keyboardDidShow', ev => setKeyboardOpen(win, ev));
  win.addEventListener('keyboardDidHide', () => setKeyboardClose(win));
};
const setKeyboardOpen = (win, ev) => {
  fireKeyboardOpenEvent(win, ev);
  keyboardOpen = true;
};
const setKeyboardClose = win => {
  fireKeyboardCloseEvent(win);
  keyboardOpen = false;
};
/**
 * Returns `true` if the `keyboardOpen` flag is not
 * set, the previous visual viewport width equal the current
 * visual viewport width, and if the scaled difference
 * of the previous visual viewport height minus the current
 * visual viewport height is greater than KEYBOARD_THRESHOLD
 *
 * We need to be able to accommodate users who have zooming
 * enabled in their browser (or have zoomed in manually) which
 * is why we take into account the current visual viewport's
 * scale value.
 */
const keyboardDidOpen = () => {
  const scaledHeightDifference = (previousVisualViewport.height - currentVisualViewport.height) * currentVisualViewport.scale;
  return !keyboardOpen && previousVisualViewport.width === currentVisualViewport.width && scaledHeightDifference > KEYBOARD_THRESHOLD;
};
/**
 * Returns `true` if the keyboard is open,
 * but the keyboard did not close
 */
const keyboardDidResize = win => {
  return keyboardOpen && !keyboardDidClose(win);
};
/**
 * Determine if the keyboard was closed
 * Returns `true` if the `keyboardOpen` flag is set and
 * the current visual viewport height equals the
 * layout viewport height.
 */
const keyboardDidClose = win => {
  return keyboardOpen && currentVisualViewport.height === win.innerHeight;
};
/**
 * Dispatch a keyboard open event
 */
const fireKeyboardOpenEvent = (win, nativeEv) => {
  const keyboardHeight = nativeEv ? nativeEv.keyboardHeight : win.innerHeight - currentVisualViewport.height;
  const ev = new CustomEvent(KEYBOARD_DID_OPEN, {
    detail: {
      keyboardHeight
    }
  });
  win.dispatchEvent(ev);
};
/**
 * Dispatch a keyboard close event
 */
const fireKeyboardCloseEvent = win => {
  const ev = new CustomEvent(KEYBOARD_DID_CLOSE);
  win.dispatchEvent(ev);
};
/**
 * Given a window object, create a copy of
 * the current visual and layout viewport states
 * while also preserving the previous visual and
 * layout viewport states
 */
const trackViewportChanges = win => {
  previousVisualViewport = Object.assign({}, currentVisualViewport);
  currentVisualViewport = copyVisualViewport(win.visualViewport);
};
/**
 * Creates a deep copy of the visual viewport
 * at a given state
 */
const copyVisualViewport = visualViewport => {
  return {
    width: Math.round(visualViewport.width),
    height: Math.round(visualViewport.height),
    offsetTop: visualViewport.offsetTop,
    offsetLeft: visualViewport.offsetLeft,
    pageTop: visualViewport.pageTop,
    pageLeft: visualViewport.pageLeft,
    scale: visualViewport.scale
  };
};


/***/ },

/***/ 92377
/*!***********************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/lock-controller-B-hirT0v.js ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   c: () => (/* binding */ createLockController)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);

/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
/**
 * Creates a lock controller.
 *
 * Claiming a lock means that nothing else can acquire the lock until it is released.
 * This can momentarily prevent execution of code that needs to wait for the earlier code to finish.
 * For example, this can be used to prevent multiple transitions from occurring at the same time.
 */
const createLockController = () => {
  let waitPromise;
  /**
   * When lock() is called, the lock is claimed.
   * Once a lock has been claimed, it cannot be claimed again until it is released.
   * When this function gets resolved, the lock is released, allowing it to be claimed again.
   *
   * @example ```tsx
   * const unlock = await this.lockController.lock();
   * // do other stuff
   * unlock();
   * ```
   */
  const lock = /*#__PURE__*/function () {
    var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const p = waitPromise;
      let resolve;
      waitPromise = new Promise(r => resolve = r);
      if (p !== undefined) {
        yield p;
      }
      return resolve;
    });
    return function lock() {
      return _ref.apply(this, arguments);
    };
  }();
  return {
    lock
  };
};


/***/ },

/***/ 70787
/*!***********************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/spinner-configs-D4RIp70E.js ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   S: () => (/* binding */ SPINNERS)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const spinners = {
  bubbles: {
    dur: 1000,
    circles: 9,
    fn: (dur, index, total) => {
      const animationDelay = `${dur * index / total - dur}ms`;
      const angle = 2 * Math.PI * index / total;
      return {
        r: 5,
        style: {
          top: `${32 * Math.sin(angle)}%`,
          left: `${32 * Math.cos(angle)}%`,
          'animation-delay': animationDelay
        }
      };
    }
  },
  circles: {
    dur: 1000,
    circles: 8,
    fn: (dur, index, total) => {
      const step = index / total;
      const animationDelay = `${dur * step - dur}ms`;
      const angle = 2 * Math.PI * step;
      return {
        r: 5,
        style: {
          top: `${32 * Math.sin(angle)}%`,
          left: `${32 * Math.cos(angle)}%`,
          'animation-delay': animationDelay
        }
      };
    }
  },
  circular: {
    dur: 1400,
    elmDuration: true,
    circles: 1,
    fn: () => {
      return {
        r: 20,
        cx: 48,
        cy: 48,
        fill: 'none',
        viewBox: '24 24 48 48',
        transform: 'translate(0,0)',
        style: {}
      };
    }
  },
  crescent: {
    dur: 750,
    circles: 1,
    fn: () => {
      return {
        r: 26,
        style: {}
      };
    }
  },
  dots: {
    dur: 750,
    circles: 3,
    fn: (_, index) => {
      const animationDelay = -(110 * index) + 'ms';
      return {
        r: 6,
        style: {
          left: `${32 - 32 * index}%`,
          'animation-delay': animationDelay
        }
      };
    }
  },
  lines: {
    dur: 1000,
    lines: 8,
    fn: (dur, index, total) => {
      const transform = `rotate(${360 / total * index + (index < total / 2 ? 180 : -180)}deg)`;
      const animationDelay = `${dur * index / total - dur}ms`;
      return {
        y1: 14,
        y2: 26,
        style: {
          transform: transform,
          'animation-delay': animationDelay
        }
      };
    }
  },
  'lines-small': {
    dur: 1000,
    lines: 8,
    fn: (dur, index, total) => {
      const transform = `rotate(${360 / total * index + (index < total / 2 ? 180 : -180)}deg)`;
      const animationDelay = `${dur * index / total - dur}ms`;
      return {
        y1: 12,
        y2: 20,
        style: {
          transform: transform,
          'animation-delay': animationDelay
        }
      };
    }
  },
  'lines-sharp': {
    dur: 1000,
    lines: 12,
    fn: (dur, index, total) => {
      const transform = `rotate(${30 * index + (index < 6 ? 180 : -180)}deg)`;
      const animationDelay = `${dur * index / total - dur}ms`;
      return {
        y1: 17,
        y2: 29,
        style: {
          transform: transform,
          'animation-delay': animationDelay
        }
      };
    }
  },
  'lines-sharp-small': {
    dur: 1000,
    lines: 12,
    fn: (dur, index, total) => {
      const transform = `rotate(${30 * index + (index < 6 ? 180 : -180)}deg)`;
      const animationDelay = `${dur * index / total - dur}ms`;
      return {
        y1: 12,
        y2: 20,
        style: {
          transform: transform,
          'animation-delay': animationDelay
        }
      };
    }
  }
};
const SPINNERS = spinners;


/***/ },

/***/ 4468
/*!*********************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/watch-options-Dtdm8lKC.js ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   w: () => (/* binding */ watchForOptions)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const watchForOptions = (containerEl, tagName, onChange) => {
  if (typeof MutationObserver === 'undefined') {
    return;
  }
  const mutation = new MutationObserver(mutationList => {
    onChange(getSelectedOption(mutationList, tagName));
  });
  mutation.observe(containerEl, {
    childList: true,
    subtree: true
  });
  return mutation;
};
const getSelectedOption = (mutationList, tagName) => {
  let newOption;
  mutationList.forEach(mut => {
    // eslint-disable-next-line @typescript-eslint/prefer-for-of
    for (let i = 0; i < mut.addedNodes.length; i++) {
      newOption = findCheckedOption(mut.addedNodes[i], tagName) || newOption;
    }
  });
  return newOption;
};
/**
 * The "value" key is only set on some components such as ion-select-option.
 * As a result, we create a default union type of HTMLElement and the "value" key.
 * However, implementers are required to provide the appropriate component type
 * such as HTMLIonSelectOptionElement.
 */
const findCheckedOption = (node, tagName) => {
  /**
   * https://developer.mozilla.org/en-US/docs/Web/API/Node/nodeType
   * The above check ensures "node" is an Element (nodeType 1).
   */
  if (node.nodeType !== 1) {
    return undefined;
  }
  // HTMLElement inherits from Element, so we cast "el" as T.
  const el = node;
  const options = el.tagName === tagName.toUpperCase() ? [el] : Array.from(el.querySelectorAll(tagName));
  return options.find(o => o.value === el.value);
};


/***/ }

}]);
//# sourceMappingURL=common.js.map