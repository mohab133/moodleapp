"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_pages_list-mod-type_list-mod-type_ts"],{

/***/ 29982
/*!***********************************************************************!*\
  !*** ./src/core/features/course/pages/list-mod-type/list-mod-type.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreCourseListModTypePage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/services/module-delegate */ 37315);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _components_module_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/module/module */ 98054);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _addons_mod_constants__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @addons/mod/constants */ 16578);
/* harmony import */ var _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/course/services/course-module-helper */ 95384);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;





















const _c0 = a0 => ({
  section: a0
});
function CoreCourseListModTypePage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-empty-box", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.course.nocontentavailable"));
  }
}
function CoreCourseListModTypePage_ng_container_15_Conditional_1_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainer"](0);
  }
}
function CoreCourseListModTypePage_ng_container_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](0, CoreCourseListModTypePage_ng_container_15_Conditional_1_ng_container_0_Template, 1, 0, "ng-container", 11);
  }
  if (rf & 2) {
    const section_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    const sectionTemplate_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngTemplateOutlet", sectionTemplate_r3)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction1"](2, _c0, section_r2));
  }
}
function CoreCourseListModTypePage_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](1, CoreCourseListModTypePage_ng_container_15_Conditional_1_Template, 1, 4, "ng-container");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const i_r4 = ctx.index;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](i_r4 <= ctx_r4.lastShownSectionIndex ? 1 : -1);
  }
}
function CoreCourseListModTypePage_ng_template_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item-divider", 12)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "core-format-text", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().section;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", section_r6.name)("contextInstanceId", ctx_r4.courseId);
  }
}
function CoreCourseListModTypePage_ng_template_17_ng_container_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-course-module", 14);
  }
  if (rf & 2) {
    const modOrSubsection_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().section;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("module", modOrSubsection_r7)("section", section_r6)("showActivityDates", false)("showAvailability", false)("showExtra", false)("showDownloadStatus", false)("showCompletion", false)("showIndentation", false);
  }
}
function CoreCourseListModTypePage_ng_template_17_ng_container_2_Conditional_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainer"](0);
  }
}
function CoreCourseListModTypePage_ng_template_17_ng_container_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](0, CoreCourseListModTypePage_ng_template_17_ng_container_2_Conditional_2_ng_container_0_Template, 1, 0, "ng-container", 11);
  }
  if (rf & 2) {
    const modOrSubsection_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    const sectionTemplate_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngTemplateOutlet", sectionTemplate_r3)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction1"](2, _c0, modOrSubsection_r7));
  }
}
function CoreCourseListModTypePage_ng_template_17_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](1, CoreCourseListModTypePage_ng_template_17_ng_container_2_Conditional_1_Template, 1, 8, "core-course-module", 14)(2, CoreCourseListModTypePage_ng_template_17_ng_container_2_Conditional_2_Template, 1, 4, "ng-container");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const modOrSubsection_r7 = ctx.$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r4.isModule(modOrSubsection_r7) ? 1 : 2);
  }
}
function CoreCourseListModTypePage_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](1, CoreCourseListModTypePage_ng_template_17_Conditional_1_Template, 4, 2, "ion-item-divider", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](2, CoreCourseListModTypePage_ng_template_17_ng_container_2_Template, 3, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const section_r6 = ctx.section;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](section_r6.name ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", section_r6.contents);
  }
}
/**
 * Page that displays all modules of a certain type in a course.
 *
 * @deprecatedonmoodle 5.1 Use course overview instead.
 */
class CoreCourseListModTypePage {
  // How many activities should load each time showMoreActivities is called.
  constructor() {
    var _this = this;
    this.sections = [];
    this.title = '';
    this.loaded = false;
    this.courseId = 0;
    this.canLoadMore = false;
    this.lastShownSectionIndex = -1;
    this.isModule = _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.sectionContentIsModule;
    this.archetypes = {}; // To speed up the check of modules.
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_6__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.modName) {
        return;
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'core_course_get_contents',
        name: _this.title,
        data: {
          category: _this.modName
        },
        url: (_this.modName === _addons_mod_constants__WEBPACK_IMPORTED_MODULE_11__.RESOURCE_ARCHETYPE_NAME ? '/course/resources.php' : `/mod/${_this.modName}/index.php`) + `?id=${_this.courseId}`
      });
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this2.title = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteParam('title') || '';
        _this2.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRequiredRouteParam('courseId');
        _this2.modName = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRequiredRouteParam('modName');
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.back();
        return;
      }
      try {
        yield _this2.fetchData();
      } finally {
        _this2.loaded = true;
      }
    })();
  }
  /**
   * Fetches the data.
   */
  fetchData() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.courseId) {
        return;
      }
      try {
        // Get all the modules in the course.
        let sections = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getSections(_this3.courseId, false, true);
        sections = _this3.filterSectionsAndContents(sections);
        const result = yield _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_3__.CoreCourseHelper.addHandlerDataForModules(sections, _this3.courseId);
        _this3.sections = result.sections;
        _this3.lastShownSectionIndex = -1;
        _this3.showMoreActivities();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: 'Error getting data'
        });
      }
    })();
  }
  /**
   * Given a list of sections, return only those with contents to display. Also filter the contents to only include
   * the ones that should be displayed.
   *
   * @param sections Sections.
   * @returns Filtered sections.
   */
  filterSectionsAndContents(sections) {
    return sections.filter(section => {
      if (!section.contents.length || section.hiddenbynumsections) {
        return false;
      }
      section.contents = section.contents.filter(modOrSubsection => {
        if (!(0,_features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.sectionContentIsModule)(modOrSubsection)) {
          const formattedSections = this.filterSectionsAndContents([modOrSubsection]);
          return !!formattedSections.length;
        }
        if (!_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_3__.CoreCourseHelper.canUserViewModule(modOrSubsection, section) || !_features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_12__.CoreCourseModuleHelper.moduleHasView(modOrSubsection) || modOrSubsection.visibleoncoursepage === 0) {
          // Ignore this module.
          return false;
        }
        if (this.modName === _addons_mod_constants__WEBPACK_IMPORTED_MODULE_11__.RESOURCE_ARCHETYPE_NAME) {
          // Check that the module is a resource.
          if (this.archetypes[modOrSubsection.modname] === undefined) {
            this.archetypes[modOrSubsection.modname] = _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreCourseModuleDelegate.supportsFeature(modOrSubsection.modname, "mod_archetype" /* ModFeature.MOD_ARCHETYPE */, 0 /* ModArchetype.OTHER */);
          }
          if (this.archetypes[modOrSubsection.modname] === 1 /* ModArchetype.RESOURCE */) {
            return true;
          }
        } else if (modOrSubsection.modname === this.modName) {
          return true;
        }
      });
      return section.contents.length > 0;
    });
  }
  /**
   * Show more activities.
   *
   * @param infiniteComplete Infinite scroll complete function. Only used from core-infinite-loading.
   */
  showMoreActivities(infiniteComplete) {
    let modulesLoaded = 0;
    while (this.lastShownSectionIndex < this.sections.length - 1 && modulesLoaded < CoreCourseListModTypePage.PAGE_LENGTH) {
      this.lastShownSectionIndex++;
      const sectionModules = _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getSectionsModules([this.sections[this.lastShownSectionIndex]]);
      modulesLoaded += sectionModules.length;
    }
    this.canLoadMore = this.lastShownSectionIndex < this.sections.length - 1;
    infiniteComplete?.();
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   */
  refreshData(refresher) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.invalidateSections(_this4.courseId));
      try {
        yield _this4.fetchData();
      } finally {
        refresher.complete();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.PAGE_LENGTH = 10, this.ɵfac = function CoreCourseListModTypePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseListModTypePage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: CoreCourseListModTypePage,
    selectors: [["page-core-course-list-mod-type"]],
    decls: 19,
    vars: 13,
    consts: [["sectionTemplate", ""], ["slot", "start"], [3, "text"], [1, "limited-width"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], ["icon", "fas-box-open", 3, "message"], [1, "core-course-module-list-wrapper"], [4, "ngFor", "ngForOf"], [3, "action", "enabled"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "course-section", "ion-text-wrap"], ["contextLevel", "course", 3, "text", "contextInstanceId"], [3, "module", "section", "showActivityDates", "showAvailability", "showExtra", "showDownloadStatus", "showCompletion", "showIndentation"]],
    template: function CoreCourseListModTypePage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "ion-content", 3)(9, "ion-refresher", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ionRefresh", function CoreCourseListModTypePage_Template_ion_refresher_ionRefresh_9_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx.refreshData($event.target));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](10, "ion-refresher-content", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](11, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "core-loading", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](13, CoreCourseListModTypePage_Conditional_13_Template, 2, 3, "core-empty-box", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](14, "ion-list", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](15, CoreCourseListModTypePage_ng_container_15_Template, 2, 1, "ng-container", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](16, "core-infinite-loading", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("action", function CoreCourseListModTypePage_Template_core_infinite_loading_action_16_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx.showMoreActivities($event));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](17, CoreCourseListModTypePage_ng_template_17_Template, 3, 2, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplateRefExtractor"]);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx.title);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](11, 11, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!ctx.sections || !ctx.sections.length ? 13 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx.sections);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("enabled", ctx.canLoadMore);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_15__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_15__.NgTemplateOutlet, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonBackButton, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_17__.CoreEmptyBoxComponent, _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_18__.CoreInfiniteLoadingComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_19__.CoreLoadingComponent, _directives_format_text__WEBPACK_IMPORTED_MODULE_20__.CoreFormatTextDirective, _directives_content__WEBPACK_IMPORTED_MODULE_21__.CoreContentDirective, _components_module_module__WEBPACK_IMPORTED_MODULE_9__.CoreCourseModuleComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_course_pages_list-mod-type_list-mod-type_ts.js.map