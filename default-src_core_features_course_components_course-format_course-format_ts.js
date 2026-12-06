"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_course_components_course-format_course-format_ts"],{

/***/ 4480
/*!****************************************************************************!*\
  !*** ./src/core/features/course/components/course-format/course-format.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseFormatComponent: () => (/* binding */ CoreCourseFormatComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/course/services/format-delegate */ 15806);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_block_services_block_helper__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/block/services/block-helper */ 63561);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @features/course/services/module-delegate */ 37315);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _block_components_side_blocks_button_side_blocks_button__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../block/components/side-blocks-button/side-blocks-button */ 42922);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_course_constants__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @features/course/constants */ 86123);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _course_section_course_section__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../course-section/course-section */ 4851);
/* harmony import */ var _section_nav_buttons_section_nav_buttons__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../section-nav-buttons/section-nav-buttons */ 87368);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @features/course/services/course-module-helper */ 95384);
/* harmony import */ var _addons_storagemanager_constants__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @addons/storagemanager/constants */ 26556);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _directives_fab__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../directives/fab */ 19858);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_link__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../directives/link */ 23007);
/* harmony import */ var _directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../directives/collapsible-footer */ 66731);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
function CoreCourseFormatComponent_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-course-section", 10);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("course", ctx_r1.course)("section", ctx_r1.selectedSection)("lastModuleViewed", ctx_r1.lastModuleViewed)("viewedModules", ctx_r1.viewedModules)("collapsible", false);
  }
}
function CoreCourseFormatComponent_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-empty-box", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 1, "core.course.nocontentavailable"));
  }
}
function CoreCourseFormatComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 5)(1, "core-dynamic-component", 3)(2, "ion-accordion-group", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ionChange", function CoreCourseFormatComponent_Conditional_6_Template_ion_accordion_group_ionChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.accordionMultipleChange($event.detail));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](3, CoreCourseFormatComponent_Conditional_6_Conditional_3_Template, 1, 5, "core-course-section", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](4, CoreCourseFormatComponent_Conditional_6_Conditional_4_Template, 2, 3, "core-empty-box", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("component", ctx_r1.singleSectionComponent)("data", ctx_r1.data);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("multiple", true)("value", ctx_r1.accordionMultipleValue);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](!ctx_r1.selectedSection.hiddenbynumsections && ctx_r1.selectedSection.id !== ctx_r1.stealthModulesSectionId ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](!ctx_r1.selectedSection.hasContent ? 4 : -1);
  }
}
function CoreCourseFormatComponent_Conditional_7_For_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-course-section", 10);
  }
  if (rf & 2) {
    const section_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("course", ctx_r1.course)("section", section_r4)("lastModuleViewed", ctx_r1.lastModuleViewed)("viewedModules", ctx_r1.viewedModules)("collapsible", true);
  }
}
function CoreCourseFormatComponent_Conditional_7_For_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](0, CoreCourseFormatComponent_Conditional_7_For_4_Conditional_0_Template, 1, 5, "core-course-section", 10);
  }
  if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const $index_r5 = ctx.$index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"]($index_r5 <= ctx_r1.lastShownSectionIndex && !section_r4.hiddenbynumsections && section_r4.id !== ctx_r1.allSectionsId && section_r4.id !== ctx_r1.stealthModulesSectionId ? 0 : -1);
  }
}
function CoreCourseFormatComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 5)(1, "core-dynamic-component", 3)(2, "ion-accordion-group", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ionChange", function CoreCourseFormatComponent_Conditional_7_Template_ion_accordion_group_ionChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.accordionMultipleChange($event.detail));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrepeaterCreate"](3, CoreCourseFormatComponent_Conditional_7_For_4_Template, 1, 1, null, null, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "core-infinite-loading", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("action", function CoreCourseFormatComponent_Conditional_7_Template_core_infinite_loading_action_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.showMoreActivities($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("component", ctx_r1.allSectionsComponent)("data", ctx_r1.data);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("multiple", true)("value", ctx_r1.accordionMultipleValue);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrepeater"](ctx_r1.sections);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("enabled", ctx_r1.canLoadMore);
  }
}
function CoreCourseFormatComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 6)(1, "core-course-section-nav-buttons", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("sectionChange", function CoreCourseFormatComponent_Conditional_8_Template_core_course_section_nav_buttons_sectionChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.sectionChanged($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("currentSectionId", ctx_r1.selectedSection == null ? null : ctx_r1.selectedSection.id)("allSections", ctx_r1.sections)("courseId", ctx_r1.course.id);
  }
}
function CoreCourseFormatComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-block-side-blocks-button", 7);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("instanceId", ctx_r1.course.id);
  }
}
function CoreCourseFormatComponent_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-fab-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("href", ctx_r1.communicationRoomUrl)("capture", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 3, "core.course.communicationroomlink"));
  }
}
function CoreCourseFormatComponent_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-fab-button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CoreCourseFormatComponent_Conditional_10_Conditional_2_Template_ion_fab_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openCourseIndex());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "ion-icon", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 1, "core.course.courseindex"));
  }
}
function CoreCourseFormatComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-fab", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, CoreCourseFormatComponent_Conditional_10_Conditional_1_Template, 3, 5, "ion-fab-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](2, CoreCourseFormatComponent_Conditional_10_Conditional_2_Template, 3, 3, "ion-fab-button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r1.communicationRoomUrl ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r1.displayCourseIndex ? 2 : -1);
  }
}
/**
 * Component to display course contents using a certain format. If the format isn't found, use default one.
 *
 * The inputs of this component will be shared with the course format components. Please use CoreCourseFormatDelegate
 * to register your handler for course formats.
 *
 * Example usage:
 *
 * <core-course-format [course]="course" [sections]="sections"></core-course-format>
 */
class CoreCourseFormatComponent {
  // How many activities should load each time showMoreActivities is called.
  constructor() {
    this.sections = []; // List of course sections.
    this.dynamicComponents = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChildren)(_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_4__.CoreDynamicComponent, ...(ngDevMode ? [{
      debugName: "dynamicComponents"
    }] : []));
    this.infiteLoading = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_22__.CoreInfiniteLoadingComponent, ...(ngDevMode ? [{
      debugName: "infiteLoading"
    }] : []));
    this.accordionMultipleValue = [];
    this.canLoadMore = false;
    this.lastShownSectionIndex = 0;
    this.data = {}; // Data to pass to the components.
    this.displayCourseIndex = false;
    this.displayBlocks = false;
    this.hasBlocks = false;
    this.allSectionsId = _features_course_constants__WEBPACK_IMPORTED_MODULE_20__.CORE_COURSE_ALL_SECTIONS_ID;
    this.stealthModulesSectionId = _features_course_constants__WEBPACK_IMPORTED_MODULE_20__.CORE_COURSE_STEALTH_MODULES_SECTION_ID;
    this.loaded = false;
    this.viewedModules = {};
    this.viewedModulesInitialized = false;
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonContent);
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_3__.ElementRef).nativeElement;
    this.changeDetectorRef = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef);
    // Pass this instance to all components so they can use its methods and properties.
    this.data.coreCourseFormatComponent = this;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    if (this.course === undefined) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError('Course not set');
      _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.back();
      return;
    }
    this.currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_19__.CoreSites.getRequiredCurrentSite();
    // Listen for select course tab events to select the right section if needed.
    this.selectTabObserver = _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.on(_features_course_constants__WEBPACK_IMPORTED_MODULE_20__.CORE_COURSE_SELECT_TAB, data => {
      if (data.selectedTab !== '') {
        return;
      }
      const pageParams = data.pageParams || {};
      let section;
      if (pageParams.sectionId !== undefined && this.sections) {
        section = this.sections.find(section => section.id === pageParams.sectionId);
      } else if (pageParams.sectionNumber !== undefined && this.sections) {
        section = this.sections.find(section => section.section === pageParams.sectionNumber);
      }
      if (section) {
        this.sectionChanged(section);
      }
    });
    this.modViewedObserver = _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.COURSE_MODULE_VIEWED, lastModuleViewed => {
      if (lastModuleViewed.courseId !== this.course.id) {
        return;
      }
      this.viewedModules[lastModuleViewed.cmId] = true;
      if (!this.lastModuleViewed || lastModuleViewed.timeaccess > this.lastModuleViewed.timeaccess) {
        this.lastModuleViewed = lastModuleViewed;
        if (this.selectedSection && this.selectedSection.id !== this.allSectionsId) {
          // Change section to display the one with the last viewed module
          const lastViewedSection = this.getViewedModuleSection();
          if (lastViewedSection && lastViewedSection.id !== this.selectedSection?.id) {
            this.sectionChanged(lastViewedSection, this.lastModuleViewed.cmId);
          }
        }
      }
      this.changeDetectorRef.markForCheck();
    });
  }
  /**
   * @inheritdoc
   */
  ngOnChanges(changes) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.setInputData();
      if (changes.course && _this.course) {
        // Course has changed, try to get the components.
        _this.getComponents();
        _this.displayCourseIndex = _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreCourseFormatDelegate.displayCourseIndex(_this.course);
        _this.displayBlocks = _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreCourseFormatDelegate.displayBlocks(_this.course);
        _this.hasBlocks = yield _features_block_services_block_helper__WEBPACK_IMPORTED_MODULE_11__.CoreBlockHelper.hasCourseBlocks(_this.course.id);
        _this.communicationRoomUrl = yield _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.getCourseCommunicationRoom(_this.course);
      }
      if (changes.sections && _this.sections) {
        yield _this.initializeExpandedSections();
        yield _this.treatSections(_this.sections);
      }
      _this.changeDetectorRef.markForCheck();
    })();
  }
  /**
   * Set the input data for components.
   */
  setInputData() {
    this.data.course = this.course;
    this.data.sections = this.sections;
    this.data.initialSectionId = this.initialSectionId;
    this.data.initialSectionNumber = this.initialSectionNumber;
    this.data.moduleId = this.moduleId;
  }
  /**
   * Get the components classes.
   */
  getComponents() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.course || _this2.course.format === _this2.lastCourseFormat) {
        return;
      }
      // Format has changed or it's the first time, load all the components.
      _this2.lastCourseFormat = _this2.course.format;
      const currentSectionData = yield _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreCourseFormatDelegate.getCurrentSection(_this2.course, _this2.sections);
      currentSectionData.section.highlighted = true;
      yield Promise.all([_this2.loadCourseFormatComponent(), _this2.loadSingleSectionComponent(), _this2.loadAllSectionsComponent()]);
      _this2.changeDetectorRef.markForCheck();
    })();
  }
  /**
   * Load course format component.
   *
   * @returns Promise resolved when done.
   */
  loadCourseFormatComponent() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.courseFormatComponent = yield _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreCourseFormatDelegate.getCourseFormatComponent(_this3.course);
    })();
  }
  /**
   * Load single section component.
   *
   * @returns Promise resolved when done.
   */
  loadSingleSectionComponent() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this4.singleSectionComponent = yield _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreCourseFormatDelegate.getSingleSectionComponent(_this4.course);
    })();
  }
  /**
   * Load all sections component.
   *
   * @returns Promise resolved when done.
   */
  loadAllSectionsComponent() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this5.allSectionsComponent = yield _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreCourseFormatDelegate.getAllSectionsComponent(_this5.course);
    })();
  }
  /**
   * Treat received sections.
   *
   * @param sections Sections to treat.
   */
  treatSections(sections) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const hasAllSections = sections[0].id === _features_course_constants__WEBPACK_IMPORTED_MODULE_20__.CORE_COURSE_ALL_SECTIONS_ID;
      const hasSeveralSections = sections.length > 2 || sections.length === 2 && !hasAllSections;
      yield _this6.initializeViewedModules();
      if (_this6.selectedSection) {
        const selectedSection = _this6.selectedSection;
        // We have a selected section, but the list has changed. Search the section in the list.
        let newSection = sections.find(section => _this6.compareSections(section, selectedSection));
        if (!newSection) {
          // Section not found, calculate which one to use.
          const currentSectionData = yield _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreCourseFormatDelegate.getCurrentSection(_this6.course, sections);
          newSection = currentSectionData.section;
        }
        _this6.sectionChanged(newSection);
        return;
      }
      // There is no selected section yet, calculate which one to load.
      if (!hasSeveralSections) {
        // Always load "All sections" to display the section title. If it isn't there just load the section.
        _this6.loaded = true;
        _this6.sectionChanged(sections[0]);
      } else if (_this6.initialSectionId || _this6.initialSectionNumber !== undefined) {
        // We have an input indicating the section ID to load. Search the section.
        const {
          section,
          parents
        } = _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.findSection(_this6.sections, {
          id: _this6.initialSectionId,
          num: _this6.initialSectionNumber
        });
        if (parents.length) {
          // The section is a subsection, load the root section.
          _this6.initialSectionId = parents[0].id;
          _this6.initialSectionNumber = undefined;
          _this6.setInputData();
        }
        // Don't load the section if it cannot be viewed by the user.
        const sectionToLoad = parents[0] ?? section;
        if (sectionToLoad && _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.canDisplaySectionOnCourse(sectionToLoad)) {
          _this6.loaded = true;
          _this6.sectionChanged(sectionToLoad);
        }
      } else if (_this6.initialBlockInstanceId && _this6.displayBlocks && _this6.hasBlocks) {
        const {
          CoreBlockSideBlocksComponent
        } = yield Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_core_features_block_components_side-blocks_side-blocks_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @features/block/components/side-blocks/side-blocks */ 262));
        _services_overlays_modals__WEBPACK_IMPORTED_MODULE_16__.CoreModals.openSideModal({
          component: CoreBlockSideBlocksComponent,
          componentProps: {
            contextLevel: "course" /* ContextLevel.COURSE */,
            instanceId: _this6.course.id,
            initialBlockInstanceId: _this6.initialBlockInstanceId
          }
        });
      }
      const allSectionsPreferred = yield _this6.isAllSectionsPreferred();
      if (!_this6.loaded) {
        // No section specified, not found or not visible, load current section or the section with last module viewed.
        const currentSectionData = yield _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_7__.CoreCourseFormatDelegate.getCurrentSection(_this6.course, sections);
        let section = currentSectionData.section;
        let moduleId;
        // If all sections is not preferred, load the last viewed module section.
        if (!allSectionsPreferred && _this6.lastModuleViewed) {
          if (!currentSectionData.forceSelected) {
            // Search the section with the last module viewed.
            const lastModuleSection = _this6.getViewedModuleSection();
            section = lastModuleSection || section;
            moduleId = lastModuleSection ? _this6.lastModuleViewed.cmId : undefined;
          } else {
            const modules = _features_course_services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.getSectionsModules([currentSectionData.section]);
            if (modules.some(module => module.id === _this6.lastModuleViewed?.cmId)) {
              // Last module viewed is inside the highlighted section.
              moduleId = _this6.lastModuleViewed.cmId;
            }
          }
        }
        _this6.loaded = true;
        _this6.sectionChanged(section, moduleId);
      }
    })();
  }
  /**
   * Initialize viewed modules.
   */
  initializeViewedModules() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this7.viewedModulesInitialized) {
        return;
      }
      const viewedModules = yield _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_26__.CoreCourseModuleHelper.getViewedModules(_this7.course.id);
      _this7.viewedModulesInitialized = true;
      _this7.lastModuleViewed = viewedModules[0];
      viewedModules.forEach(entry => {
        _this7.viewedModules[entry.cmId] = true;
      });
      if (!_this7.lastModuleViewed) {
        return;
      }
      // Expand section and subsection of the last viewed module.
      const {
        section,
        parents
      } = _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.findSection(_this7.sections, {
        id: _this7.lastModuleViewed.sectionId,
        moduleId: _this7.lastModuleViewed.cmId
      });
      if (section) {
        parents.push(section);
      }
      parents.filter(section => section.id !== _this7.stealthModulesSectionId).forEach(section => {
        _this7.setSectionExpanded(section);
      });
    })();
  }
  /**
   * Get the section of a viewed module. If the module is in a subsection, returns the root section.
   *
   * @returns Section, undefined if not found.
   */
  getViewedModuleSection() {
    if (!this.lastModuleViewed) {
      return;
    }
    const {
      section,
      parents
    } = _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.findSection(this.sections, {
      id: this.lastModuleViewed.sectionId,
      moduleId: this.lastModuleViewed.cmId
    });
    const lastModuleSection = parents[0] ?? section;
    return lastModuleSection?.id !== this.stealthModulesSectionId ? lastModuleSection : undefined;
  }
  /**
   * Get selected section ID. If viewing all sections, use current scrolled section.
   *
   * @returns Section ID, undefined if not found.
   */
  getSelectedSectionId() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this8.selectedSection?.id !== _this8.allSectionsId) {
        return _this8.selectedSection?.id;
      }
      // Check current scrolled section.
      const allSectionElements = _this8.element.querySelectorAll('.core-course-module-list-wrapper');
      const scroll = yield _this8.content.getScrollElement();
      const containerTop = scroll.getBoundingClientRect().top;
      const element = Array.from(allSectionElements).find(element => {
        const position = element.getBoundingClientRect();
        // The bottom is inside the container or lower.
        return position.bottom >= containerTop;
      });
      return Number(element?.getAttribute('id')) || undefined;
    })();
  }
  /**
   * Display the course index modal.
   */
  openCourseIndex() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const selectedId = yield _this9.getSelectedSectionId();
      const {
        CoreCourseCourseIndexComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_course_components_course-index_course-index_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/course/components/course-index/course-index */ 23506));
      const data = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_16__.CoreModals.openModal({
        component: CoreCourseCourseIndexComponent,
        initialBreakpoint: 1,
        breakpoints: [0, 1],
        handle: false,
        componentProps: {
          course: _this9.course,
          sections: _this9.sections,
          selectedId: selectedId
        }
      });
      if (!data) {
        return;
      }
      const {
        section,
        parents
      } = _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.findSection(_this9.sections, {
        moduleId: data.moduleId,
        id: data.moduleId === undefined ? data.sectionId : undefined
      });
      // If a section is selected (no moduleId), or all sections are not displayed. Change section.
      if (!data.moduleId || !_this9.selectedSection || _this9.selectedSection.id !== _this9.allSectionsId) {
        // Select the root section.
        _this9.sectionChanged(parents[0] ?? section);
      }
      if (section) {
        // It's a subsection. Expand its parents too.
        for (let i = 0; i < parents.length; i++) {
          _this9.setSectionExpanded(parents[i]);
        }
        _this9.setSectionExpanded(section);
        // Scroll to the subsection (later it may be scrolled to the module).
        _this9.scrollInCourse(section.id, true);
      }
      if (!data.moduleId || !section) {
        return;
      }
      const module = section.contents.find(module => (0,_features_course_services_course__WEBPACK_IMPORTED_MODULE_5__.sectionContentIsModule)(module) && module.id === data.moduleId);
      if (!module) {
        return;
      }
      if (!module.handlerData) {
        module.handlerData = yield _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_13__.CoreCourseModuleDelegate.getModuleDataFor(module.modname, module, _this9.course.id);
      }
      if (_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.canUserViewModule(module, section)) {
        _this9.scrollInCourse(module.id);
        module.handlerData?.action?.(data.event, module, module.course);
      }
      _this9.moduleId = data.moduleId;
    })();
  }
  /**
   * Open course downloads page.
   */
  gotoCourseDownloads() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const sectionId = _this0.selectedSection?.id !== _this0.allSectionsId ? _this0.selectedSection?.id : undefined;
      _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.navigateToSitePath(`${_addons_storagemanager_constants__WEBPACK_IMPORTED_MODULE_27__.ADDON_STORAGE_MANAGER_PAGE_NAME}/${_this0.course.id}`, {
        params: {
          title: _this0.course.fullname,
          sectionId,
          isGuest: _this0.isGuest
        }
      });
    })();
  }
  /**
   * Function called when selected section changes.
   *
   * @param newSection The new selected section.
   * @param moduleId The module to scroll to.
   */
  sectionChanged(newSection, moduleId) {
    const previousValue = this.selectedSection;
    this.selectedSection = newSection;
    this.data.section = this.selectedSection;
    if (newSection.id !== this.allSectionsId) {
      this.setSectionExpanded(newSection);
      this.setAllSectionsPreferred(false);
    } else {
      this.lastShownSectionIndex = -1;
      this.showMoreActivities();
      this.setAllSectionsPreferred(true);
    }
    // Scroll to module if needed. Give more priority to the input.
    const moduleIdToScroll = this.moduleId && previousValue === undefined ? this.moduleId : moduleId;
    if (moduleIdToScroll) {
      this.scrollInCourse(moduleIdToScroll);
    }
    if (!previousValue || previousValue.id !== newSection.id) {
      // First load or section changed.
      if (!moduleIdToScroll) {
        this.content.scrollToTop(0);
      }
      this.logView(newSection.section, !previousValue);
    }
    this.changeDetectorRef.markForCheck();
  }
  /**
   * Scroll to a certain module or section.
   *
   * @param id ID of the module or section to scroll to.
   * @param isSection Whether to scroll to a module or a subsection.
   */
  scrollInCourse(id, isSection = false) {
    const elementId = isSection ? `#core-section-name-${id}` : `#core-course-module-${id}`;
    _static_dom__WEBPACK_IMPORTED_MODULE_14__.CoreDom.scrollToElement(this.element, elementId, {
      addYAxis: -10
    });
  }
  /**
   * Compare if two sections are equal.
   *
   * @param section1 First section.
   * @param section2 Second section.
   * @returns Whether they're equal.
   */
  compareSections(section1, section2) {
    return section1 && section2 ? section1.id === section2.id : section1 === section2;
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
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = _this1.dynamicComponents()?.map(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (component) {
          yield component.callComponentMethod('doRefresh', refresher, done, afterCompletionChange);
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }()) || [];
      if (_this1.course) {
        const courseId = _this1.course.id;
        promises.push(_features_course_services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.invalidateCourseBlocks(courseId).then(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
          _this1.hasBlocks = yield _features_block_services_block_helper__WEBPACK_IMPORTED_MODULE_11__.CoreBlockHelper.hasCourseBlocks(courseId);
          return;
        })));
      }
      yield Promise.all(promises);
      refresher?.complete();
      done?.();
    })();
  }
  /**
   * Show more activities (only used when showing all the sections at the same time).
   *
   * @param infiniteComplete Infinite scroll complete function. Only used from core-infinite-loading.
   */
  showMoreActivities(infiniteComplete) {
    let modulesLoaded = 0;
    while (this.lastShownSectionIndex < this.sections.length - 1 && modulesLoaded < CoreCourseFormatComponent.LOAD_MORE_ACTIVITIES) {
      this.lastShownSectionIndex++;
      // Skip sections without content, with stealth modules or collapsed.
      if (!this.sections[this.lastShownSectionIndex].hasContent || !this.sections[this.lastShownSectionIndex].contents || !this.sections[this.lastShownSectionIndex].expanded) {
        continue;
      }
      const sectionModules = _features_course_services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.getSectionsModules([this.sections[this.lastShownSectionIndex]]);
      modulesLoaded += sectionModules.reduce((total, module) => !_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.isModuleStealth(module, this.sections[this.lastShownSectionIndex]) ? total + 1 : total, 0);
    }
    this.canLoadMore = this.lastShownSectionIndex < this.sections.length - 1;
    infiniteComplete?.();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.selectTabObserver?.off();
    this.modViewedObserver?.off();
  }
  /**
   * User entered the page that contains the component.
   */
  ionViewDidEnter() {
    this.dynamicComponents()?.forEach(component => {
      component.callComponentMethod('ionViewDidEnter');
    });
  }
  /**
   * User left the page that contains the component.
   */
  ionViewDidLeave() {
    this.dynamicComponents()?.forEach(component => {
      component.callComponentMethod('ionViewDidLeave');
    });
  }
  /**
   * Log view.
   *
   * @param sectionNumber Section loaded (if any).
   * @param firstLoad Whether it's the first load when opening the course.
   */
  logView(_x2) {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sectionNumber, firstLoad = false) {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(_features_course_services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.logView(_this10.course.id, sectionNumber));
      let extraParams = sectionNumber !== undefined ? `&section=${sectionNumber}` : '';
      if (firstLoad && sectionNumber !== undefined) {
        // If course is configured to show all sections in one page, don't include section in URL in first load.
        const courseDisplay = 'courseformatoptions' in _this10.course && _this10.course.courseformatoptions?.find(option => option.name === 'coursedisplay');
        if (!courseDisplay || Number(courseDisplay.value) !== 0) {
          extraParams = '';
        }
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_15__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_15__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'core_course_view_course',
        name: _this10.course.fullname,
        data: {
          id: _this10.course.id,
          sectionnumber: sectionNumber,
          category: 'course'
        },
        url: `/course/view.php?id=${_this10.course.id}${extraParams}`
      });
    }).apply(this, arguments);
  }
  /**
   * Set all sections is preferred for the course.
   *
   * @param show Whether if all sections is preferred.
   */
  setAllSectionsPreferred(show) {
    var _this11 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this11.currentSite?.setLocalSiteConfig(`${_features_course_constants__WEBPACK_IMPORTED_MODULE_20__.CORE_COURSE_ALL_SECTIONS_PREFERRED_PREFIX}${_this11.course.id}`, show ? 1 : 0);
    })();
  }
  /**
   * Check if all sections is preferred for the course.
   *
   * @returns Whether if all sections is preferred.
   */
  isAllSectionsPreferred() {
    var _this12 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const showAllSections = yield _this12.currentSite?.getLocalSiteConfig(`${_features_course_constants__WEBPACK_IMPORTED_MODULE_20__.CORE_COURSE_ALL_SECTIONS_PREFERRED_PREFIX}${_this12.course.id}`, 0);
      return !!showAllSections;
    })();
  }
  /**
   * Save expanded sections for the course.
   */
  saveExpandedSections() {
    var _this13 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const expandedSections = _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.flattenSections(_this13.sections).filter(section => section.expanded && section.id > 0).map(section => section.id);
      yield _this13.currentSite?.setLocalSiteConfig(`${_features_course_constants__WEBPACK_IMPORTED_MODULE_20__.CORE_COURSE_EXPANDED_SECTIONS_PREFIX}${_this13.course.id}`, expandedSections.join(','));
    })();
  }
  /**
   * Initializes the expanded sections for the course.
   */
  initializeExpandedSections() {
    var _this14 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const expandedSections = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(_this14.currentSite?.getLocalSiteConfig(`${_features_course_constants__WEBPACK_IMPORTED_MODULE_20__.CORE_COURSE_EXPANDED_SECTIONS_PREFIX}${_this14.course.id}`));
      if (expandedSections === undefined) {
        _this14.accordionMultipleValue = [];
        // Expand all sections if not defined.
        _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.flattenSections(_this14.sections).forEach(section => {
          section.expanded = true;
          _this14.accordionMultipleValue.push(section.id.toString());
        });
        return;
      }
      _this14.accordionMultipleValue = expandedSections.split(',');
      _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.flattenSections(_this14.sections).forEach(section => {
        section.expanded = _this14.accordionMultipleValue.includes(section.id.toString());
      });
    })();
  }
  /**
   * Toogle the visibility of a section (expand/collapse).
   *
   * @param ev The event of the accordion.
   */
  accordionMultipleChange(ev) {
    const sectionIds = ev.value;
    this.accordionMultipleValue = ev.value;
    const allSections = _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.flattenSections(this.sections);
    allSections.forEach(section => {
      section.expanded = false;
    });
    sectionIds?.forEach(sectionId => {
      const section = allSections.find(section => section.id === Number(sectionId));
      if (section) {
        section.expanded = true;
      }
    });
    // Save course expanded sections.
    this.saveExpandedSections();
    this.infiteLoading()?.fireInfiniteScrollIfNeeded();
  }
  /**
   * Expands a section and save state.
   *
   * @param section The section to expand.
   */
  setSectionExpanded(section) {
    section.expanded = true;
    if (!this.accordionMultipleValue.includes(section.id.toString())) {
      // Force detect changes to update the view.
      this.accordionMultipleValue = [...this.accordionMultipleValue, section.id.toString()];
      this.saveExpandedSections();
    }
  }
  static #_ = (() => _staticBlock = () => (this.LOAD_MORE_ACTIVITIES = 10, this.ɵfac = function CoreCourseFormatComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseFormatComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreCourseFormatComponent,
    selectors: [["core-course-format"]],
    viewQuery: function CoreCourseFormatComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.dynamicComponents, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_4__.CoreDynamicComponent, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.infiteLoading, _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_22__.CoreInfiniteLoadingComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"](2);
      }
    },
    inputs: {
      course: "course",
      sections: "sections",
      initialSectionId: "initialSectionId",
      initialSectionNumber: "initialSectionNumber",
      initialBlockInstanceId: "initialBlockInstanceId",
      moduleId: "moduleId",
      isGuest: [2, "isGuest", "isGuest", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_21__.toBoolean]
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]],
    decls: 11,
    vars: 11,
    consts: [["slot", "end", "prepend", ""], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-cloud-arrow-down", "slot", "icon-only", "aria-hidden", "true"], [3, "component", "data"], ["placeholderType", "listwithicon", "placeholderHeight", "128px", "placeholderWidth", "44px", 3, "hideUntil"], [1, "list-item-limited-width"], ["collapsible-footer", "", "appearOnBottom", "", "slot", "fixed"], ["slot", "fixed", "contextLevel", "course", 3, "instanceId"], ["slot", "fixed", "core-fab", "", "vertical", "bottom", "horizontal", "end"], [3, "ionChange", "multiple", "value"], [3, "course", "section", "lastModuleViewed", "viewedModules", "collapsible"], ["icon", "fas-table-cells-large", 3, "message"], [3, "action", "enabled"], [3, "sectionChange", "currentSectionId", "allSections", "courseId"], ["size", "small", "core-link", "", 3, "href", "capture"], ["color", "secondary"], ["name", "far-comments", "aria-hidden", "true"], ["color", "secondary", 3, "click"], ["name", "fas-list-ul", "aria-hidden", "true"]],
    template: function CoreCourseFormatComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "core-navbar-buttons", 0)(1, "ion-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CoreCourseFormatComponent_Template_ion_button_click_1_listener() {
          return ctx.gotoCourseDownloads();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "ion-icon", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "core-dynamic-component", 3)(5, "core-loading", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](6, CoreCourseFormatComponent_Conditional_6_Template, 5, 6, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](7, CoreCourseFormatComponent_Conditional_7_Template, 6, 5, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](8, CoreCourseFormatComponent_Conditional_8_Template, 2, 3, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](9, CoreCourseFormatComponent_Conditional_9_Template, 1, 1, "core-block-side-blocks-button", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](10, CoreCourseFormatComponent_Conditional_10_Template, 3, 2, "ion-fab", 8);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 9, "addon.storagemanager.coursedownloads"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("component", ctx.courseFormatComponent)("data", ctx.data);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.selectedSection && ctx.selectedSection.id !== ctx.allSectionsId ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.selectedSection && ctx.selectedSection.id === ctx.allSectionsId ? 7 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.displayCourseIndex && ctx.selectedSection && ctx.selectedSection.id !== ctx.allSectionsId && ctx.sections.length > 1 ? 8 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.loaded && ctx.course && ctx.displayBlocks && ctx.hasBlocks ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.loaded && (ctx.displayCourseIndex || ctx.communicationRoomUrl) ? 10 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_17__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonAccordionGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonFab, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonFabButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonIcon, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_4__.CoreDynamicComponent, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_28__.CoreEmptyBoxComponent, _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_22__.CoreInfiniteLoadingComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_29__.CoreLoadingComponent, _components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_30__.CoreNavBarButtonsComponent, _directives_fab__WEBPACK_IMPORTED_MODULE_31__.CoreFabDirective, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_32__.CoreFaIconDirective, _directives_link__WEBPACK_IMPORTED_MODULE_33__.CoreLinkDirective, _directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_34__.CoreCollapsibleFooterDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_35__.CoreUpdateNonReactiveAttributesDirective, _course_section_course_section__WEBPACK_IMPORTED_MODULE_23__.CoreCourseSectionComponent, _block_components_side_blocks_button_side_blocks_button__WEBPACK_IMPORTED_MODULE_18__.CoreBlockSideBlocksButtonComponent, _section_nav_buttons_section_nav_buttons__WEBPACK_IMPORTED_MODULE_24__.CoreCourseSectionNavButtonsComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_36__.TranslatePipe],
    styles: ["/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 87368
/*!****************************************************************************************!*\
  !*** ./src/core/features/course/components/section-nav-buttons/section-nav-buttons.ts ***!
  \****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseSectionNavButtonsComponent: () => (/* binding */ CoreCourseSectionNavButtonsComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/constants */ 86123);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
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












function CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-button", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      const previousSectionValue_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](0);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.sectionChange.emit(previousSectionValue_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "ion-icon", 3)(3, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    const previousSectionValue_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](1, 3, "core.previous") + ": " + previousSectionValue_r3.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("text", previousSectionValue_r3.name)("contextInstanceId", ctx_r1.courseId());
  }
}
function CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-button", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      const nextSectionValue_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](1);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.sectionChange.emit(nextSectionValue_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "core-format-text", 4)(3, "ion-icon", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    const nextSectionValue_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](1, 3, "core.next") + ": " + nextSectionValue_r5.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("text", nextSectionValue_r5.name)("contextInstanceId", ctx_r1.courseId());
  }
}
function CoreCourseSectionNavButtonsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](1, CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_1_Template, 4, 5, "ion-button", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](2, CoreCourseSectionNavButtonsComponent_Conditional_2_Conditional_2_Template, 4, 5, "ion-button", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    const previousSectionValue_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](0);
    const nextSectionValue_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreadContextLet"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](previousSectionValue_r3 ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](nextSectionValue_r5 ? 2 : -1);
  }
}
/**
 * Component to display previous/next section navigation buttons.
 *
 * Example usage:
 * <core-course-section-nav-buttons [currentSectionId]="selectedSection?.id" [allSections]="sections"
 *     [courseId]="course.id" (sectionChange)="sectionChanged($event)" />
 */
class CoreCourseSectionNavButtonsComponent {
  constructor() {
    this.currentSectionId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "currentSectionId"
    }] : []));
    this.allSections = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "allSections"
    }] : []));
    this.courseId = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "courseId"
    }] : []));
    this.enabled = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "enabled"
    }] : []));
    this.previousSection = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const enabled = this.enabled();
      const currentSectionId = this.currentSectionId();
      const allSections = this.allSections();
      if (!enabled || currentSectionId === undefined || !allSections) {
        return undefined;
      }
      if (currentSectionId === _features_course_constants__WEBPACK_IMPORTED_MODULE_4__.CORE_COURSE_ALL_SECTIONS_ID) {
        return undefined;
      }
      const currentIndex = allSections.findIndex(section => section.id === currentSectionId);
      for (let i = currentIndex - 1; i >= 1; i--) {
        if (_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_5__.CoreCourseHelper.canDisplaySectionOnCourse(allSections[i])) {
          return allSections[i];
        }
      }
      return undefined;
    }, ...(ngDevMode ? [{
      debugName: "previousSection"
    }] : []));
    this.nextSection = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const enabled = this.enabled();
      const currentSectionId = this.currentSectionId();
      const allSections = this.allSections();
      if (!enabled || currentSectionId === undefined || !allSections) {
        return undefined;
      }
      if (currentSectionId === _features_course_constants__WEBPACK_IMPORTED_MODULE_4__.CORE_COURSE_ALL_SECTIONS_ID) {
        return undefined;
      }
      const currentIndex = allSections.findIndex(section => section.id === currentSectionId);
      for (let i = currentIndex + 1; i < allSections.length; i++) {
        if (_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_5__.CoreCourseHelper.canDisplaySectionOnCourse(allSections[i])) {
          return allSections[i];
        }
      }
      return undefined;
    }, ...(ngDevMode ? [{
      debugName: "nextSection"
    }] : []));
    this.sectionChange = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.output)();
    const siteId = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId();
    this.updateSiteObserver = _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.SITE_UPDATED, () => {
      this.checkFeatureEnabled();
    }, siteId);
    this.checkFeatureEnabled();
  }
  /**
   * Check if the feature is enabled.
   */
  checkFeatureEnabled() {
    const site = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getRequiredCurrentSite();
    const disabled = site.isFeatureDisabled(CoreCourseSectionNavButtonsComponent.FEATURE_NAME);
    this.enabled.set(!disabled);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.updateSiteObserver.off();
  }
  static #_ = (() => _staticBlock = () => (this.FEATURE_NAME = 'NoDelegate_CoreCourseSectionNavigation', this.ɵfac = function CoreCourseSectionNavButtonsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseSectionNavButtonsComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
    type: CoreCourseSectionNavButtonsComponent,
    selectors: [["core-course-section-nav-buttons"]],
    inputs: {
      currentSectionId: [1, "currentSectionId"],
      allSections: [1, "allSections"],
      courseId: [1, "courseId"]
    },
    outputs: {
      sectionChange: "sectionChange"
    },
    decls: 3,
    vars: 3,
    consts: [[1, "core-course-section-nav-buttons", "list-item-limited-width"], ["expand", "block", 1, "ion-text-nowrap", 3, "ariaLabel"], ["expand", "block", 1, "ion-text-nowrap", 3, "click", "ariaLabel"], ["name", "fas-arrow-left", "slot", "start", "aria-hidden", "true"], ["contextLevel", "course", 3, "text", "contextInstanceId"], ["name", "fas-arrow-right", "slot", "end", "aria-hidden", "true"]],
    template: function CoreCourseSectionNavButtonsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdeclareLet"](0)(1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](2, CoreCourseSectionNavButtonsComponent_Conditional_2_Template, 3, 2, "div", 0);
      }
      if (rf & 2) {
        const previousSectionValue_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstoreLet"](ctx.previousSection());
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
        const nextSectionValue_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstoreLet"](ctx.nextSection());
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](previousSectionValue_r6 || nextSectionValue_r7 ? 2 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_3__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonIcon, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_10__.CoreFaIconDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_11__.CoreFormatTextDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__.TranslatePipe],
    styles: [".core-course-section-nav-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding-left: 8px;\n  padding-right: 8px;\n}\n.core-course-section-nav-buttons[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  flex: 1;\n  margin-left: 4px;\n  margin-right: 4px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2NvdXJzZS9jb21wb25lbnRzL3NlY3Rpb24tbmF2LWJ1dHRvbnMvc2VjdGlvbi1uYXYtYnV0dG9ucy5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksYUFBQTtFQUNBLDhCQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtBQUNKO0FBQ0k7RUFDSSxPQUFBO0VBQ0EsZ0JBQUE7RUFDQSxpQkFBQTtBQUNSIiwic291cmNlc0NvbnRlbnQiOlsiLmNvcmUtY291cnNlLXNlY3Rpb24tbmF2LWJ1dHRvbnMge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIHBhZGRpbmctbGVmdDogOHB4O1xuICAgIHBhZGRpbmctcmlnaHQ6IDhweDtcblxuICAgIGlvbi1idXR0b24ge1xuICAgICAgICBmbGV4OiAxO1xuICAgICAgICBtYXJnaW4tbGVmdDogNHB4O1xuICAgICAgICBtYXJnaW4tcmlnaHQ6IDRweDtcbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_course_components_course-format_course-format_ts.js.map