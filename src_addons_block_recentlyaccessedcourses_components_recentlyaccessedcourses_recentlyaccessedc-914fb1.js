"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_block_recentlyaccessedcourses_components_recentlyaccessedcourses_recentlyaccessedc-914fb1"],{

/***/ 23552
/*!****************************************************************************************************************!*\
  !*** ./src/addons/block/recentlyaccessedcourses/components/recentlyaccessedcourses/recentlyaccessedcourses.ts ***!
  \****************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonBlockRecentlyAccessedCoursesComponent: () => (/* binding */ AddonBlockRecentlyAccessedCoursesComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/courses/services/courses */ 66110);
/* harmony import */ var _features_courses_services_courses_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/courses/services/courses-helper */ 83219);
/* harmony import */ var _features_course_services_course_options_delegate__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/course/services/course-options-delegate */ 78765);
/* harmony import */ var _addons_coursecompletion_services_coursecompletion__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/coursecompletion/services/coursecompletion */ 12808);
/* harmony import */ var _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/block/classes/base-block-component */ 3484);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_courses_components_course_list_item_course_list_item__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/courses/components/course-list-item/course-list-item */ 16449);
/* harmony import */ var _features_courses_constants__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/courses/constants */ 9538);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_horizontal_scroll_controls_horizontal_scroll_controls__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/components/horizontal-scroll-controls/horizontal-scroll-controls */ 29210);
/* harmony import */ var _core_directives_on_resize__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/directives/on-resize */ 74235);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;




















function AddonBlockRecentlyAccessedCoursesComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-empty-box", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "addon.block_recentlyaccessedcourses.nocourses"));
  }
}
function AddonBlockRecentlyAccessedCoursesComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "core-courses-course-list-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const course_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("course", course_r3);
  }
}
/**
 * Component to render a recent courses block.
 */
class AddonBlockRecentlyAccessedCoursesComponent extends _features_block_classes_base_block_component__WEBPACK_IMPORTED_MODULE_7__.CoreBlockBaseComponent {
  constructor() {
    super();
    this.courses = [];
    this.isDestroyed = false;
    this.fetchContentDefaultError = 'Error getting recent courses data.';
    this.site = _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getRequiredCurrentSite();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Generate unique id for scroll element.
      const scrollId = _static_utils__WEBPACK_IMPORTED_MODULE_8__.CoreUtils.getUniqueId('AddonBlockRecentlyAccessedCoursesComponent-Scroll');
      _this.scrollElementId = `addon-block-recentlyaccessedcourses-scroll-${scrollId}`;
      _this.coursesObserver = _static_events__WEBPACK_IMPORTED_MODULE_1__.CoreEvents.on(_features_courses_constants__WEBPACK_IMPORTED_MODULE_11__.CORE_COURSES_MY_COURSES_UPDATED_EVENT, data => {
        _this.refreshCourseList(data);
      }, _this.site.getId());
      _superprop_getNgOnInit().call(_this);
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const courseIds = _this2.courses.map(course => course.id);
      yield _this2.invalidateCourses(courseIds);
    })();
  }
  /**
   * Invalidate list of courses.
   *
   * @returns Promise resolved when done.
   */
  invalidateCourseList() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _this3.site.isVersionGreaterEqualThan('3.8') ? _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.invalidateRecentCourses() : _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.invalidateUserCourses();
    })();
  }
  /**
   * Helper function to invalidate only selected courses.
   *
   * @param courseIds Course Id array.
   * @returns Promise resolved when done.
   */
  invalidateCourses(courseIds) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      // Invalidate course completion data.
      promises.push(_this4.invalidateCourseList().finally(() => _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__.CorePromiseUtils.allPromises(courseIds.map(courseId => _addons_coursecompletion_services_coursecompletion__WEBPACK_IMPORTED_MODULE_6__.AddonCourseCompletion.invalidateCourseCompletion(courseId)))));
      if (courseIds.length === 1) {
        promises.push(_features_course_services_course_options_delegate__WEBPACK_IMPORTED_MODULE_5__.CoreCourseOptionsDelegate.clearAndInvalidateCoursesOptions(courseIds[0]));
      } else {
        promises.push(_features_course_services_course_options_delegate__WEBPACK_IMPORTED_MODULE_5__.CoreCourseOptionsDelegate.clearAndInvalidateCoursesOptions());
      }
      if (courseIds.length > 0) {
        promises.push(_features_courses_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.invalidateCoursesByField('ids', courseIds.join(',')));
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__.CorePromiseUtils.allPromises(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const showCategories = _this5.block.configsRecord && _this5.block.configsRecord.displaycategories && _this5.block.configsRecord.displaycategories.value == '1';
      let recentCourses = [];
      try {
        recentCourses = yield _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.getRecentCourses();
      } catch {
        // WS is failing on 3.7 and bellow, use a fallback.
        _this5.courses = yield _features_courses_services_courses_helper__WEBPACK_IMPORTED_MODULE_4__.CoreCoursesHelper.getUserCoursesWithOptions('lastaccess', 10, undefined, showCategories);
        return;
      }
      const courseIds = recentCourses.map(course => course.id);
      // Get the courses using getCoursesByField to get more info about each course.
      const courses = yield _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.getCoursesByField('ids', courseIds.join(','));
      _this5.courses = recentCourses.map(recentCourse => {
        const course = courses.find(course => recentCourse.id === course.id);
        return Object.assign(recentCourse, course);
      });
      // Get course options and extra info.
      const options = yield _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.getCoursesAdminAndNavOptions(courseIds);
      _this5.courses.forEach(course => {
        course.navOptions = options.navOptions[course.id];
        course.admOptions = options.admOptions[course.id];
        if (!showCategories) {
          course.categoryname = '';
        }
      });
    })();
  }
  /**
   * Refresh course list based on a CORE_COURSES_MY_COURSES_UPDATED_EVENT event.
   *
   * @param data Event data.
   * @returns Promise resolved when done.
   */
  refreshCourseList(data) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (data.action === _features_courses_constants__WEBPACK_IMPORTED_MODULE_11__.CoreCoursesMyCoursesUpdatedEventAction.ENROL) {
        // Always update if user enrolled in a course.
        return _this6.refreshContent();
      }
      const courseIndex = _this6.courses.findIndex(course => course.id === data.courseId);
      const course = _this6.courses[courseIndex];
      if (data.action === _features_courses_constants__WEBPACK_IMPORTED_MODULE_11__.CoreCoursesMyCoursesUpdatedEventAction.VIEW && data.courseId != _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteHomeId()) {
        if (!course) {
          // Not found, use WS update.
          return _this6.refreshContent();
        }
        // Place at the begining.
        _this6.courses.splice(courseIndex, 1);
        _this6.courses.unshift(course);
        yield _this6.invalidateCourseList();
      }
      if (data.action === _features_courses_constants__WEBPACK_IMPORTED_MODULE_11__.CoreCoursesMyCoursesUpdatedEventAction.STATE_CHANGED && data.state === _features_courses_constants__WEBPACK_IMPORTED_MODULE_11__.CORE_COURSES_STATE_FAVOURITE && course) {
        course.isfavourite = !!data.value;
        yield _this6.invalidateCourseList();
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    this.coursesObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonBlockRecentlyAccessedCoursesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonBlockRecentlyAccessedCoursesComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: AddonBlockRecentlyAccessedCoursesComponent,
    selectors: [["addon-block-recentlyaccessedcourses"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵInheritDefinitionFeature"]],
    decls: 13,
    vars: 11,
    consts: [["scrollControls", ""], [3, "sticky"], ["slot", "end", 1, "flex-row"], [3, "aria-controls"], ["placeholderType", "row", "placeholderWidth", "280px", "placeholderHeight", "134px", 3, "hideUntil", "placeholderLimit"], ["image", "assets/img/icons/courses.svg", 3, "message"], [1, "core-horizontal-scroll", 3, "scroll", "hidden", "id"], ["role", "list", 1, "flex-row", "core-course-list", 3, "onResize"], [4, "ngFor", "ngForOf"], ["layout", "summarycard", 1, "core-recentlyaccessedcourses", 3, "course"]],
    template: function AddonBlockRecentlyAccessedCoursesComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item-divider", 1)(1, "ion-label")(2, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](6, "core-horizontal-scroll-controls", 3, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "core-loading", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](9, AddonBlockRecentlyAccessedCoursesComponent_Conditional_9_Template, 2, 3, "core-empty-box", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("scroll", function AddonBlockRecentlyAccessedCoursesComponent_Template_div_scroll_10_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
          const scrollControls_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](7);
          return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](scrollControls_r2.updateScrollPosition());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("onResize", function AddonBlockRecentlyAccessedCoursesComponent_Template_div_onResize_11_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
          const scrollControls_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](7);
          return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](scrollControls_r2.updateScrollPosition());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](12, AddonBlockRecentlyAccessedCoursesComponent_ng_container_12_Template, 2, 1, "ng-container", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("sticky", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 9, "addon.block_recentlyaccessedcourses.pluginname"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵariaProperty"]("aria-controls", ctx.scrollElementId);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hideUntil", ctx.loaded)("placeholderLimit", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.courses.length === 0 ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hidden", ctx.courses.length === 0)("id", ctx.scrollElementId);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx.courses);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_9__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_15__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonLabel, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_17__.CoreEmptyBoxComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_18__.CoreLoadingComponent, _core_components_horizontal_scroll_controls_horizontal_scroll_controls__WEBPACK_IMPORTED_MODULE_19__.CoreHorizontalScrollControlsComponent, _core_directives_on_resize__WEBPACK_IMPORTED_MODULE_20__.CoreOnResizeDirective, _features_courses_components_course_list_item_course_list_item__WEBPACK_IMPORTED_MODULE_10__.CoreCoursesCourseListItemComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_block_recentlyaccessedcourses_components_recentlyaccessedcourses_recentlyaccessedc-914fb1.js.map