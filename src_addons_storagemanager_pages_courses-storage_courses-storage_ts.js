"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_storagemanager_pages_courses-storage_courses-storage_ts"],{

/***/ 60981
/*!****************************************************************************!*\
  !*** ./src/addons/storagemanager/pages/courses-storage/courses-storage.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonStorageManagerCoursesStoragePage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _classes_queue_runner__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/queue-runner */ 47423);
/* harmony import */ var _features_course_constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/constants */ 86123);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_course_prefetch__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/course/services/course-prefetch */ 90964);
/* harmony import */ var _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/courses/services/courses */ 66110);
/* harmony import */ var _features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/settings/services/settings-helper */ 87455);
/* harmony import */ var _features_sitehome_services_sitehome__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/sitehome/services/sitehome */ 70526);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_array__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/array */ 16406);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_services_course_download_status_helper__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @features/course/services/course-download-status-helper */ 23803);
/* harmony import */ var _addons_storagemanager_constants__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @addons/storagemanager/constants */ 26556);
/* harmony import */ var _addons_storagemanager_services_storage_manager__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @addons/storagemanager/services/storage-manager */ 66489);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../core/components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_bytes_to_size__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../core/pipes/bytes-to-size */ 78913);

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
  name: a0
});
const _forTrack0 = ($index, $item) => $item.id;
function AddonStorageManagerCoursesStoragePage_Conditional_11_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-badge", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](2, "coreBytesToSize");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](2, 1, ctx_r1.spaceUsage.spaceUsage));
  }
}
function AddonStorageManagerCoursesStoragePage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "div", 4)(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](4, "ion-card")(5, "ion-item", 12)(6, "ion-label")(7, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](10, AddonStorageManagerCoursesStoragePage_Conditional_11_Conditional_10_Template, 3, 3, "ion-badge", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](11, "ion-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function AddonStorageManagerCoursesStoragePage_Conditional_11_Template_ion_button_click_11_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵresetView"](ctx_r1.deleteSiteStorage($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](13, "ion-icon", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](3, 5, "addon.storagemanager.alldata"));
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](9, 7, "addon.storagemanager.totalspaceusage"));
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](ctx_r1.spaceUsage.spaceUsage ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("hidden", ctx_r1.spaceUsage.spaceUsage + ctx_r1.spaceUsage.cacheEntries <= 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](12, 9, "addon.storagemanager.deleteallsitedata"));
  }
}
function AddonStorageManagerCoursesStoragePage_For_29_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](2, 1, "core.downloading"), " ");
  }
}
function AddonStorageManagerCoursesStoragePage_For_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-item", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function AddonStorageManagerCoursesStoragePage_For_29_Template_ion_item_click_0_listener() {
      const course_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrestoreView"](_r3).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵresetView"](ctx_r1.openCourse(course_r4.id, course_r4.title));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](1, "ion-label", 16)(2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](3, "core-format-text", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](4, AddonStorageManagerCoursesStoragePage_For_29_Conditional_4_Template, 3, 3, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](5, "ion-badge", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](7, "coreBytesToSize");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](8, "ion-button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function AddonStorageManagerCoursesStoragePage_For_29_Template_ion_button_click_8_listener($event) {
      const course_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrestoreView"](_r3).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵresetView"](ctx_r1.deleteCourse($event, course_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](10, "ion-icon", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const course_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("text", course_r4.title)("contextInstanceId", course_r4.id)("adaptImg", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](course_r4.isDownloading ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](7, 8, course_r4.totalSize), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("disabled", course_r4.isDownloading)("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind2"](9, 10, "addon.storagemanager.deletedatafrom", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpureFunction1"](13, _c0, course_r4.title)));
  }
}
/**
 * Page that displays downloaded courses and allows the user to delete them.
 */
class AddonStorageManagerCoursesStoragePage {
  constructor() {
    this.userCourses = [];
    this.downloadedCourses = [];
    this.completelyDownloadedCourses = [];
    this.totalSize = 0;
    this.loaded = false;
    this.spaceUsage = {
      cacheEntries: 0,
      spaceUsage: 0
    };
    this.downloadedCoursesQueue = new _classes_queue_runner__WEBPACK_IMPORTED_MODULE_2__.CoreQueueRunner();
    this.siteId = _services_sites__WEBPACK_IMPORTED_MODULE_11__.CoreSites.getCurrentSiteId();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.userCourses = yield _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_6__.CoreCourses.getUserCourses();
      _this.courseStatusObserver = _static_events__WEBPACK_IMPORTED_MODULE_14__.CoreEvents.on(_features_course_constants__WEBPACK_IMPORTED_MODULE_3__.COURSE_STATUS_CHANGED_EVENT, ({
        courseId,
        status
      }) => _this.onCourseUpdated(courseId, status));
      const downloadedCourseIds = yield _features_course_services_course_download_status_helper__WEBPACK_IMPORTED_MODULE_18__.CoreCourseDownloadStatusHelper.getDownloadedCourseIds();
      const downloadedCourses = yield Promise.all(_this.userCourses.filter(course => downloadedCourseIds.includes(course.id)).map(course => _this.getDownloadedCourse(course)));
      const siteHomeEnabled = yield _features_sitehome_services_sitehome__WEBPACK_IMPORTED_MODULE_8__.CoreSiteHome.isAvailable(_this.siteId);
      if (siteHomeEnabled) {
        const siteHomeId = _services_sites__WEBPACK_IMPORTED_MODULE_11__.CoreSites.getCurrentSiteHomeId();
        const size = yield _this.calculateDownloadedCourseSize(siteHomeId);
        if (size > 0) {
          const status = yield _features_course_services_course_download_status_helper__WEBPACK_IMPORTED_MODULE_18__.CoreCourseDownloadStatusHelper.getCourseStatus(siteHomeId);
          downloadedCourses.push({
            id: siteHomeId,
            title: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.sitehome.sitehome'),
            totalSize: size,
            isDownloading: status === _core_constants__WEBPACK_IMPORTED_MODULE_1__.DownloadStatus.DOWNLOADING
          });
        }
      }
      yield _this.downloadedCoursesQueue.run(() => _this.setDownloadedCourses(downloadedCourses));
      _this.footerComponent = yield _addons_storagemanager_services_storage_manager__WEBPACK_IMPORTED_MODULE_20__.CoreStorageManager.getFooterComponent();
      _this.loaded = true;
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.courseStatusObserver?.off();
  }
  /**
   * Delete all courses that have been downloaded.
   *
   * @param event Event Object.
   */
  deleteCompletelyDownloadedCourses(event) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.preventDefault();
      event.stopPropagation();
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.storagemanager.confirmdeletecourses'));
      } catch (error) {
        if (!_services_error_helper__WEBPACK_IMPORTED_MODULE_16__.CoreErrorHelper.isCanceledError(error)) {
          throw error;
        }
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_9__.CoreLoadings.show('core.deleting', true);
      const deletedCourseIds = _this2.completelyDownloadedCourses.map(course => course.id);
      try {
        yield Promise.all(deletedCourseIds.map(courseId => _features_course_services_course_prefetch__WEBPACK_IMPORTED_MODULE_5__.CoreCoursePrefetch.deleteCourseFiles(courseId)));
        yield _this2.downloadedCoursesQueue.run(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
          yield _this2.setDownloadedCourses(_this2.downloadedCourses.filter(course => !deletedCourseIds.includes(course.id)));
        }));
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.errordeletefile')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Delete course.
   *
   * @param event Event Object.
   * @param course Course to delete.
   */
  deleteCourse(event, course) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.preventDefault();
      event.stopPropagation();
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.storagemanager.confirmdeletedatafrom', {
          name: course.title
        }));
      } catch (error) {
        if (!_services_error_helper__WEBPACK_IMPORTED_MODULE_16__.CoreErrorHelper.isCanceledError(error)) {
          throw error;
        }
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_9__.CoreLoadings.show('core.deleting', true);
      try {
        yield _features_course_services_course_prefetch__WEBPACK_IMPORTED_MODULE_5__.CoreCoursePrefetch.deleteCourseFiles(course.id);
        yield _this3.downloadedCoursesQueue.run(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
          yield _this3.setDownloadedCourses(_static_array__WEBPACK_IMPORTED_MODULE_13__.CoreArray.withoutItem(_this3.downloadedCourses, course));
        }));
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.errordeletefile')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Handle course updated event.
   *
   * @param courseId Updated course id.
   * @param status Course download status.
   */
  onCourseUpdated(courseId, status) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (courseId === _features_course_constants__WEBPACK_IMPORTED_MODULE_3__.CORE_COURSE_ALL_COURSES_CLEARED) {
        yield _this4.downloadedCoursesQueue.run(() => _this4.setDownloadedCourses([]));
        return;
      }
      const course = _this4.downloadedCourses.find(course => course.id === courseId);
      if (!course) {
        return;
      }
      course.isDownloading = status === _core_constants__WEBPACK_IMPORTED_MODULE_1__.DownloadStatus.DOWNLOADING;
      course.totalSize = yield _this4.calculateDownloadedCourseSize(course.id);
      yield _this4.downloadedCoursesQueue.run(() => _this4.setDownloadedCourses(_this4.downloadedCourses));
    })();
  }
  /**
   * Set downloaded courses data.
   *
   * @param courses Courses info.
   */
  setDownloadedCourses(courses) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Downloaded courses changed, update site usage too.
      _this5.spaceUsage = yield _features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_7__.CoreSettingsHelper.getSiteSpaceUsage(_this5.siteId);
      _this5.downloadedCourses = courses.sort((a, b) => b.totalSize - a.totalSize);
      _this5.completelyDownloadedCourses = courses.filter(course => !course.isDownloading);
      _this5.totalSize = _this5.downloadedCourses.reduce((totalSize, course) => totalSize + course.totalSize, 0);
    })();
  }
  /**
   * Get downloaded course data.
   *
   * @param course Course.
   * @returns Course info.
   */
  getDownloadedCourse(course) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const totalSize = yield _this6.calculateDownloadedCourseSize(course.id);
      const status = yield _features_course_services_course_download_status_helper__WEBPACK_IMPORTED_MODULE_18__.CoreCourseDownloadStatusHelper.getCourseStatus(course.id);
      return {
        id: course.id,
        title: course.displayname || course.fullname,
        totalSize,
        isDownloading: status === _core_constants__WEBPACK_IMPORTED_MODULE_1__.DownloadStatus.DOWNLOADING
      };
    })();
  }
  /**
   * Calculate the size of a downloaded course.
   *
   * @param courseId Downloaded course id.
   * @returns Promise to be resolved with the course size.
   */
  calculateDownloadedCourseSize(courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const sections = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__.CoreCourse.getSections(courseId);
      const modules = _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__.CoreCourse.getSectionsModules(sections);
      return _features_course_services_course_prefetch__WEBPACK_IMPORTED_MODULE_5__.CoreCoursePrefetch.getModulesDownloadedSize(modules, courseId);
    })();
  }
  /**
   * Open course storage.
   *
   * @param courseId Course Id.
   * @param title Course title.
   */
  openCourse(courseId, title) {
    _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.navigateToSitePath(`/${_addons_storagemanager_constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_STORAGE_MANAGER_PAGE_NAME}/${courseId}`, {
      params: {
        title
      }
    });
  }
  /**
   * Deletes files of a site and the tables that can be cleared.
   *
   * @param event Event Object.
   */
  deleteSiteStorage(event) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.preventDefault();
      event.stopPropagation();
      try {
        const site = _services_sites__WEBPACK_IMPORTED_MODULE_11__.CoreSites.getRequiredCurrentSite();
        const siteName = yield site.getSiteName();
        _this7.spaceUsage = yield _features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_7__.CoreSettingsHelper.deleteSiteStorage(siteName, _this7.siteId);
      } catch {
        // Ignore cancelled confirmation modal.
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonStorageManagerCoursesStoragePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonStorageManagerCoursesStoragePage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵdefineComponent"]({
    type: AddonStorageManagerCoursesStoragePage,
    selectors: [["page-addon-storagemanager-courses-storage"]],
    decls: 31,
    vars: 22,
    consts: [["slot", "start"], [3, "text"], [1, "limited-width"], ["placeholderType", "column", "placeholderHeight", "84px", 3, "hideUntil"], [1, "ion-padding-horizontal", "ion-text-wrap"], ["lines", "full", 1, "size", "courses", "ion-text-wrap"], [1, "item-heading"], ["color", "light"], ["slot", "end", "color", "danger", "fill", "clear", 3, "click", "disabled"], ["name", "fas-trash", "slot", "icon-only", "aria-hidden", "true"], ["button", "", 1, "course", 3, "detail"], [3, "component"], [1, "ion-text-wrap", "total"], [1, "item-heading", "ion-text-wrap"], ["fill", "clear", "color", "danger", "slot", "end", 3, "click", "hidden"], ["button", "", 1, "course", 3, "click", "detail"], [1, "ion-text-wrap"], ["contextLevel", "course", 3, "text", "contextInstanceId", "adaptImg"], [1, "item-heading", "item-heading-secondary"], ["slot", "end", "color", "danger", "fill", "clear", 3, "click", "disabled", "ariaLabel"]],
    template: function AddonStorageManagerCoursesStoragePage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](9, "ion-content", 2)(10, "core-loading", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](11, AddonStorageManagerCoursesStoragePage_Conditional_11_Template, 14, 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](12, "div", 4)(13, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](14);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](15, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](16, "ion-card")(17, "ion-item", 5)(18, "ion-label")(19, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](20);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](21, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](22, "ion-badge", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](23);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](24, "coreBytesToSize");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](25, "ion-button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](26, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function AddonStorageManagerCoursesStoragePage_Template_ion_button_click_25_listener($event) {
          return ctx.deleteCompletelyDownloadedCourses($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](27, "ion-icon", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrepeaterCreate"](28, AddonStorageManagerCoursesStoragePage_For_29_Template, 11, 15, "ion-item", 10, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](30, "core-dynamic-component", 11);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](8, 12, "addon.storagemanager.managedownloads"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](ctx.spaceUsage ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](15, 14, "addon.storagemanager.downloadedcourses"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](21, 16, "addon.storagemanager.totalspaceusage"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](24, 18, ctx.totalSize));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("disabled", ctx.completelyDownloadedCourses.length === 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](26, 20, "addon.storagemanager.deletecourses"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrepeater"](ctx.downloadedCourses);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("component", ctx.footerComponent);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_17__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonBackButton, _core_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_24__.CoreDynamicComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_25__.CoreLoadingComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_26__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_27__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_28__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_29__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_30__.TranslatePipe, _core_pipes_bytes_to_size__WEBPACK_IMPORTED_MODULE_31__.CoreBytesToSizePipe],
    styles: ["ion-item.courses[_ngcontent-%COMP%]   .item-heading[_ngcontent-%COMP%], \nion-item.total[_ngcontent-%COMP%]   .item-heading[_ngcontent-%COMP%] {\n  font-weight: bold;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvc3RvcmFnZW1hbmFnZXIvcGFnZXMvY291cnNlcy1zdG9yYWdlL2NvdXJzZXMtc3RvcmFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUVJOztFQUNJLGlCQUFBO0FBQVIiLCJzb3VyY2VzQ29udGVudCI6WyJpb24taXRlbS5jb3Vyc2VzLFxuaW9uLWl0ZW0udG90YWwge1xuICAgIC5pdGVtLWhlYWRpbmcge1xuICAgICAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 66489
/*!***************************************************************!*\
  !*** ./src/addons/storagemanager/services/storage-manager.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreStorageManager: () => (/* binding */ CoreStorageManager),
/* harmony export */   CoreStorageManagerService: () => (/* binding */ CoreStorageManagerService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;


/**
 * Service that provides some features regarding storage management.
 */
class CoreStorageManagerService {
  /**
   * Get the class of the component to render a custom footer on the storage page.
   * If not defined, the default component will be used.
   * This method can be overridden in subclasses to provide a custom component to render the custom footer.
   *
   * @returns The class of the component to render a custom footer, or `undefined` to use the default component.
   */
  getFooterComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return undefined;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreStorageManagerService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreStorageManagerService)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: CoreStorageManagerService,
    factory: CoreStorageManagerService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreStorageManager = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(CoreStorageManagerService);

/***/ }

}]);
//# sourceMappingURL=src_addons_storagemanager_pages_courses-storage_courses-storage_ts.js.map