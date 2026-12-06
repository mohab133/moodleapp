"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_workshop_components_index_index_ts"],{

/***/ 48049
/*!***********************************************************!*\
  !*** ./src/addons/mod/workshop/components/index/index.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopIndexComponent: () => (/* binding */ AddonModWorkshopIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/classes/main-activity-component */ 69006);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_workshop__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../services/workshop */ 67193);
/* harmony import */ var _services_workshop_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../services/workshop-helper */ 80178);
/* harmony import */ var _services_workshop_offline__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../services/workshop-offline */ 26327);
/* harmony import */ var _services_workshop_sync__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/workshop-sync */ 36553);
/* harmony import */ var _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @addons/mod/workshop/constants */ 81552);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_opener__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @static/opener */ 70584);
/* harmony import */ var _submission_submission__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../submission/submission */ 61919);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_item__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-item */ 35407);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;

































const _c0 = () => [];
function AddonModWorkshopIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModWorkshopIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModWorkshopIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("action", function AddonModWorkshopIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "ion-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "addon.mod_workshop.tasktodo"));
  }
}
function AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "addon.mod_workshop.taskfail"));
  }
}
function AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "addon.mod_workshop.taskinfo"));
  }
}
function AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "addon.mod_workshop.taskdone"));
  }
}
function AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "p", 18);
  }
  if (rf & 2) {
    const task_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("innerHTML", task_r6.details, _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵsanitizeHtml"]);
  }
}
function AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "ion-icon", 19);
  }
}
function AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Template_ion_item_click_0_listener() {
      const task_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r5).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.runTask(task_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Case_1_Template, 2, 3, "ion-icon", 13)(2, AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Case_2_Template, 2, 3, "ion-icon", 14)(3, AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Case_3_Template, 2, 3, "ion-icon", 15)(4, AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Case_4_Template, 2, 3, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "ion-label")(6, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](8, AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Conditional_8_Template, 1, 1, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](9, AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Conditional_9_Template, 1, 0, "ion-icon", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    let tmp_6_0;
    const task_r6 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵclassProp"]("item-dimmed", task_r6.code === "submit" && !ctx_r1.showSubmit);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"]((tmp_6_0 = task_r6.completed) === null ? 1 : tmp_6_0 === "" ? 2 : tmp_6_0 === "info" ? 3 : tmp_6_0 === "1" ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](task_r6.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](task_r6.details ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](task_r6.link && task_r6.code !== "submit" ? 9 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](0, AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_ion_item_0_Template, 10, 7, "ion-item", 11);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", ctx_r1.phases[ctx_r1.workshop.phase].tasks);
  }
}
function AddonModWorkshopIndexComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModWorkshopIndexComponent_Conditional_5_Template_ion_item_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.viewPhaseInfo());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](2, "ion-label")(3, "h2", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, AddonModWorkshopIndexComponent_Conditional_5_Conditional_5_Template, 1, 1, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.phases[ctx_r1.workshop.phase].title);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.phases[ctx_r1.workshop.phase] && ctx_r1.phases[ctx_r1.workshop.phase].tasks && ctx_r1.phases[ctx_r1.workshop.phase].tasks.length ? 5 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 9)(2, "ion-label")(3, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](6, "core-format-text", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 6, "core.description"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("text", ctx_r1.description)("component", ctx_r1.component)("componentId", ctx_r1.componentId)("contextInstanceId", ctx_r1.module.id)("courseId", ctx_r1.courseId);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 9)(2, "ion-label")(3, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](6, "core-format-text", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 6, "addon.mod_workshop.conclusion"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.module.id)("text", ctx_r1.workshop.conclusion)("contextInstanceId", ctx_r1.module.id)("courseId", ctx_r1.courseId);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_1_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "addon.mod_workshop.submissiongrade"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.userGrades.submissionlongstrgrade);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_1_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "addon.mod_workshop.gradinggrade"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.userGrades.assessmentlongstrgrade);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card")(1, "ion-item-divider", 9)(2, "ion-label")(3, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_1_Conditional_1_Conditional_6_Template, 7, 4, "ion-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](7, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_1_Conditional_1_Conditional_7_Template, 7, 4, "ion-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 3, "addon.mod_workshop.yourgrades"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.userGrades.submissionlongstrgrade ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.userGrades.assessmentlongstrgrade ? 7 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](0, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_1_Conditional_0_Template, 7, 8, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_1_Conditional_1_Template, 8, 5, "ion-card");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.workshop.conclusion ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.userGrades ? 1 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 9)(2, "ion-label")(3, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](6, "core-format-text", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 6, "addon.mod_workshop.areainstructauthors"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.module.id)("text", ctx_r1.workshop.instructauthors)("contextInstanceId", ctx_r1.module.id)("courseId", ctx_r1.courseId);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "addon.mod_workshop.yoursubmission"), " ");
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "addon.mod_workshop.yoursubmissionwithassessments"), " ");
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 1, "addon.mod_workshop.noyoursubmission"));
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_3_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "addon-mod-workshop-submission", 22);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("submission", ctx_r1.submission)("courseId", ctx_r1.workshop.course)("module", ctx_r1.module)("workshop", ctx_r1.workshop)("access", ctx_r1.access);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card")(1, "ion-item-divider", 9)(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](3, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_3_Conditional_3_Template, 3, 3, "h3", 17)(4, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_3_Conditional_4_Template, 3, 3, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_3_Conditional_5_Template, 5, 3, "ion-item", 9)(6, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_3_Conditional_6_Template, 1, 5, "addon-mod-workshop-submission", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.workshop.phase !== ctx_r1.phaseClosed || !ctx_r1.submission ? 3 : 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx_r1.submission ? 5 : 6);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_4_Conditional_0_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](1, "addon-mod-workshop-submission", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const submission_r7 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("submission", submission_r7)("courseId", ctx_r1.workshop.course)("module", ctx_r1.module)("workshop", ctx_r1.workshop)("access", ctx_r1.access)("summary", true);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card")(1, "ion-item-divider", 9)(2, "ion-label")(3, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](6, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_4_Conditional_0_ng_container_6_Template, 2, 6, "ng-container", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 2, "addon.mod_workshop.publishedsubmissions"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", ctx_r1.publishedSubmissions);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](0, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_4_Conditional_0_Template, 7, 4, "ion-card");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.publishedSubmissions && ctx_r1.publishedSubmissions.length ? 0 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 9)(2, "ion-label")(3, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](6, "core-format-text", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 6, "addon.mod_workshop.areainstructreviewers"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.module.id)("text", ctx_r1.workshop.instructreviewers)("contextInstanceId", ctx_r1.module.id)("courseId", ctx_r1.courseId);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_5_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 1, "addon.mod_workshop.assignedassessmentsnone"));
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_5_Conditional_1_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](1, "addon-mod-workshop-submission", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const assessment_r8 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("submission", assessment_r8.submission)("assessment", assessment_r8)("courseId", ctx_r1.workshop.course)("module", ctx_r1.module)("workshop", ctx_r1.workshop)("access", ctx_r1.access)("summary", true);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card")(1, "ion-item-divider", 9)(2, "ion-label")(3, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_5_Conditional_1_Conditional_6_Template, 5, 3, "ion-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](7, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_5_Conditional_1_ng_container_7_Template, 2, 7, "ng-container", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 3, "addon.mod_workshop.assignedassessments"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx_r1.assessments || !ctx_r1.assessments.length ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", ctx_r1.assessments || _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction0"](5, _c0));
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](0, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_5_Conditional_0_Template, 7, 8, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_5_Conditional_1_Template, 8, 6, "ion-card");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.workshop.phase === ctx_r1.phaseAssessment && ctx_r1.workshop.instructreviewers ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.canAssess ? 1 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "addon.mod_workshop.submissionsreport"));
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "addon.mod_workshop.gradesreport"), " ");
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](1, "addon-mod-workshop-submission", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const submission_r10 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("submission", submission_r10)("courseId", ctx_r1.workshop.course)("module", ctx_r1.module)("workshop", ctx_r1.workshop)("access", ctx_r1.access)("summary", true);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-col")(1, "ion-button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_7_Conditional_2_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r11);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.gotoSubmissionsPage(ctx_r1.page - 1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 1, "core.previous"), " ");
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-col")(1, "ion-button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_7_Conditional_3_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r12);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.gotoSubmissionsPage(ctx_r1.page + 1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](4, "ion-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](3, 1, "core.next"), " ");
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-grid")(1, "ion-row", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](2, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_7_Conditional_2_Template, 5, 3, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](3, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_7_Conditional_3_Template, 5, 3, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.page > 0 ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.hasNextPage ? 3 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card")(1, "ion-item-divider", 9)(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](3, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_3_Template, 3, 3, "h3", 17)(4, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_4_Template, 3, 3, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "core-group-selector", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayListener"]("selectedChange", function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Template_core_group_selector_selectedChange_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r9);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayBindingSet"](ctx_r1.group, $event) || (ctx_r1.group = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("selectedChange", function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Template_core_group_selector_selectedChange_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r9);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.setGroup(ctx_r1.group));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](6, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_ng_container_6_Template, 2, 6, "ng-container", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](7, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Conditional_7_Template, 4, 2, "ion-grid");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.workshop.phase === ctx_r1.phaseSubmission ? 3 : ctx_r1.workshop.phase > ctx_r1.phaseSubmission ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("groupInfo", ctx_r1.groupInfo);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayProperty"]("selected", ctx_r1.group);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("courseId", ctx_r1.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", ctx_r1.grades);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.page > 0 || ctx_r1.hasNextPage ? 7 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_1_Template, 2, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](2, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_2_Template, 7, 8, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](3, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_3_Template, 7, 2, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](4, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_4_Template, 1, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_5_Template, 2, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Conditional_6_Template, 8, 6, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.workshop.phase >= ctx_r1.phaseClosed ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.workshop.phase === ctx_r1.phaseSubmission && ctx_r1.workshop.instructauthors ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.canSubmit ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.workshop.phase >= ctx_r1.phaseClosed ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.workshop.phase >= ctx_r1.phaseAssessment ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.access.canviewallsubmissions && ctx_r1.workshop.phase >= ctx_r1.phaseSubmission && (ctx_r1.grades && ctx_r1.grades.length || ctx_r1.groupInfo && (ctx_r1.groupInfo.separateGroups || ctx_r1.groupInfo.visibleGroups)) ? 6 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](0, AddonModWorkshopIndexComponent_Conditional_6_Conditional_0_Template, 7, 8, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModWorkshopIndexComponent_Conditional_6_Conditional_1_Template, 7, 6, "div");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.description && ctx_r1.workshop.phase === ctx_r1.phaseSetup ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.access && ctx_r1.workshop.phase >= ctx_r1.phaseSubmission ? 1 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_7_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModWorkshopIndexComponent_Conditional_7_Conditional_1_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r13);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.gotoSubmit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](1, "ion-icon", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](3, 1, "addon.mod_workshop.createsubmission"), " ");
  }
}
function AddonModWorkshopIndexComponent_Conditional_7_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModWorkshopIndexComponent_Conditional_7_Conditional_1_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r14);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.gotoSubmit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](1, "ion-icon", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](3, 1, "addon.mod_workshop.editsubmission"), " ");
  }
}
function AddonModWorkshopIndexComponent_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModWorkshopIndexComponent_Conditional_7_Conditional_1_Conditional_1_Template, 4, 3, "ion-button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](2, AddonModWorkshopIndexComponent_Conditional_7_Conditional_1_Conditional_2_Template, 4, 3, "ion-button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.access.creatingsubmissionallowed && !ctx_r1.submission ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.access.modifyingsubmissionallowed && ctx_r1.submission ? 2 : -1);
  }
}
function AddonModWorkshopIndexComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModWorkshopIndexComponent_Conditional_7_Conditional_1_Template, 3, 2, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "core-course-module-navigation", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.access && (ctx_r1.workshop == null ? null : ctx_r1.workshop.phase) >= ctx_r1.phaseSubmission && ctx_r1.showSubmit ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("courseId", ctx_r1.courseId)("currentModuleId", ctx_r1.module.id);
  }
}
/**
 * Component that displays a workshop index page.
 */
class AddonModWorkshopIndexComponent extends _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_2__.CoreCourseModuleMainActivityComponent {
  constructor() {
    super();
    this.group = 0;
    this.component = _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WORKSHOP_COMPONENT;
    this.pluginName = 'workshop';
    this.page = 0;
    this.grades = [];
    this.assessments = [];
    this.publishedSubmissions = [];
    this.groupInfo = {
      groups: [],
      separateGroups: false,
      visibleGroups: false,
      defaultGroupId: 0,
      canAccessAllGroups: false
    };
    this.canSubmit = false;
    this.showSubmit = false;
    this.canAssess = false;
    this.hasNextPage = false;
    this.phaseSetup = 10 /* AddonModWorkshopPhase.PHASE_SETUP */;
    this.phaseSubmission = 20 /* AddonModWorkshopPhase.PHASE_SUBMISSION */;
    this.phaseAssessment = 30 /* AddonModWorkshopPhase.PHASE_ASSESSMENT */;
    this.phaseEvaluation = 40 /* AddonModWorkshopPhase.PHASE_EVALUATION */;
    this.phaseClosed = 50 /* AddonModWorkshopPhase.PHASE_CLOSED */;
    this.offlineSubmissions = [];
    this.syncEventName = _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WORKSHOP_AUTO_SYNCED;
    // Listen to submission and assessment changes.
    this.obsSubmissionChanged = _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.on(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WORKSHOP_SUBMISSION_CHANGED, data => {
      this.eventReceived(data);
    }, this.siteId);
    // Listen to submission and assessment changes.
    this.obsAssessmentSaved = _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.on(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WORKSHOP_ASSESSMENT_SAVED, data => {
      this.eventReceived(data);
    }, this.siteId);
    // Since most actions will take the user out of the app, we should refresh the view when the app is resumed.
    this.appResumeSubscription = _services_platform__WEBPACK_IMPORTED_MODULE_5__.CorePlatform.resume.subscribe(() => {
      this.showLoadingAndRefresh(true);
    });
    // Refresh workshop on sync.
    this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.on(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WORKSHOP_AUTO_SYNCED, data => {
      // Update just when all database is synced.
      this.eventReceived(data);
    }, this.siteId);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _superprop_getNgOnInit().call(_this);
      yield _this.loadContent(false, true);
    })();
  }
  /**
   * Function called when we receive an event of submission changes.
   *
   * @param data Data received by the event.
   */
  eventReceived(data) {
    if (this.workshop?.id === data.workshopId) {
      this.showLoadingAndRefresh(true);
      // Check completion since it could be configured to complete once the user adds a new discussion or replies.
      this.checkCompletion();
    }
  }
  /**
   * Perform the invalidate content function.
   *
   * @returns Resolved when done.
   */
  invalidateContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.invalidateWorkshopData(_this2.courseId));
      if (_this2.workshop) {
        promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.invalidateWorkshopAccessInformationData(_this2.workshop.id));
        promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.invalidateUserPlanPhasesData(_this2.workshop.id));
        if (_this2.canSubmit) {
          promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.invalidateSubmissionsData(_this2.workshop.id));
        }
        if (_this2.submission) {
          promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.invalidateSubmissionData(_this2.workshop.id, _this2.submission.id));
        }
        if (_this2.access?.canviewallsubmissions) {
          promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.invalidateGradeReportData(_this2.workshop.id));
          promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.invalidateActivityAllowedGroups(_this2.workshop.coursemodule));
          promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.invalidateActivityGroupMode(_this2.workshop.coursemodule));
        }
        if (_this2.canAssess) {
          promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.invalidateReviewerAssesmentsData(_this2.workshop.id));
        }
        promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.invalidateGradesData(_this2.workshop.id));
        promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.invalidateWorkshopWSData(_this2.workshop.id));
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * Compares sync event data with current data to check if refresh content is needed.
   *
   * @param syncEventData Data receiven on sync observer.
   * @returns True if refresh is needed, false otherwise.
   */
  isRefreshSyncNeeded(syncEventData) {
    if (this.workshop && syncEventData.workshopId == this.workshop.id) {
      // Refresh the data.
      this.content?.scrollToTop();
      return true;
    }
    return false;
  }
  /**
   * @inheritdoc
   */
  fetchContent(_x) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      _this3.workshop = yield _services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getWorkshop(_this3.courseId, _this3.module.id);
      _this3.description = _this3.workshop.intro;
      _this3.dataRetrieved.emit(_this3.workshop);
      if (sync) {
        // Try to synchronize the feedback.
        yield _this3.syncActivity(showErrors);
      }
      // Check if there are answers stored in offline.
      _this3.access = yield _services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getWorkshopAccessInformation(_this3.workshop.id, {
        cmId: _this3.module.id
      });
      if (_this3.access.canviewallsubmissions) {
        _this3.groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.getActivityGroupInfo(_this3.workshop.coursemodule);
        _this3.group = _services_groups__WEBPACK_IMPORTED_MODULE_3__.CoreGroups.validateGroupId(_this3.group, _this3.groupInfo);
      }
      _this3.phases = yield _services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getUserPlanPhases(_this3.workshop.id, {
        cmId: _this3.module.id
      });
      _this3.phases[_this3.workshop.phase].tasks.forEach(task => {
        if (!task.link && (task.code === 'examples' || task.code === 'prepareexamples')) {
          // Add links to manage examples.
          task.link = _this3.module.url || '';
        }
      });
      // Check if there are info stored in offline.
      _this3.hasOffline = yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.hasWorkshopOfflineData(_this3.workshop.id);
      if (_this3.hasOffline) {
        _this3.offlineSubmissions = yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.getSubmissions(_this3.workshop.id);
      } else {
        _this3.offlineSubmissions = [];
      }
      yield _this3.setPhaseInfo();
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.workshop) {
        return; // Shouldn't happen.
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.logView(_this4.workshop.id));
      _this4.analyticsLogEvent('mod_workshop_view_workshop');
    })();
  }
  /**
   * Retrieves and shows submissions grade page.
   *
   * @param page Page number to be retrieved.
   * @returns Resolved when done.
   */
  gotoSubmissionsPage(page) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.workshop) {
        return;
      }
      const workshop = _this5.workshop;
      const report = yield _services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getGradesReport(workshop.id, {
        groupId: _this5.group,
        page,
        cmId: _this5.module.id
      });
      const numEntries = report && report.grades && report.grades.length || 0;
      _this5.page = page;
      _this5.hasNextPage = numEntries >= _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WORKSHOP_PER_PAGE && (_this5.page + 1) * _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WORKSHOP_PER_PAGE < report.totalcount;
      const grades = report.grades || [];
      _this5.grades = [];
      yield Promise.all(grades.map(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (grade) {
          const submission = {
            id: grade.submissionid || 0,
            workshopid: workshop.id,
            example: false,
            authorid: grade.userid,
            timecreated: grade.submissionmodified || 0,
            timemodified: grade.submissionmodified || 0,
            title: grade.submissiontitle || '',
            content: '',
            contenttrust: 0,
            attachment: 0,
            grade: grade.submissiongrade,
            gradeover: grade.submissiongradeover,
            gradeoverby: grade.submissiongradeoverby,
            published: !!grade.submissionpublished,
            gradinggrade: grade.gradinggrade,
            late: 0,
            reviewedby: _this5.parseReviewer(grade.reviewedby),
            reviewerof: _this5.parseReviewer(grade.reviewerof)
          };
          if (workshop.phase == 30 /* AddonModWorkshopPhase.PHASE_ASSESSMENT */) {
            submission.reviewedbydone = grade.reviewedby?.reduce((a, b) => a + (b.grade ? 1 : 0), 0) || 0;
            submission.reviewerofdone = grade.reviewerof?.reduce((a, b) => a + (b.grade ? 1 : 0), 0) || 0;
            submission.reviewedbycount = grade.reviewedby?.length || 0;
            submission.reviewerofcount = grade.reviewerof?.length || 0;
          }
          const offlineData = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.applyOfflineData(submission, _this5.offlineSubmissions);
          if (offlineData !== undefined) {
            _this5.grades.push(offlineData);
          }
        });
        return function (_x2) {
          return _ref.apply(this, arguments);
        };
      }()));
    })();
  }
  parseReviewer(reviewers = []) {
    return reviewers.map(reviewer => {
      const parsed = {
        grade: reviewer.grade,
        gradinggrade: reviewer.gradinggrade,
        gradinggradeover: reviewer.gradinggradeover,
        id: reviewer.assessmentid,
        reviewerid: reviewer.userid,
        submissionid: reviewer.submissionid,
        weight: reviewer.weight,
        timecreated: 0,
        timemodified: 0,
        feedbackauthor: '',
        gradinggradeoverby: 0,
        feedbackattachmentfiles: [],
        feedbackcontentfiles: [],
        feedbackauthorattachment: 0
      };
      return parsed;
    });
  }
  /**
   * Open task.
   *
   * @param task Task to be done.
   */
  runTask(task) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (task.code === 'submit') {
        _this6.gotoSubmit();
      } else if (task.link) {
        _static_opener__WEBPACK_IMPORTED_MODULE_15__.CoreOpener.openInBrowser(task.link);
      }
    })();
  }
  /**
   * Go to submit page.
   */
  gotoSubmit() {
    if (!this.canSubmit || !this.access) {
      return;
    }
    if (this.access.creatingsubmissionallowed && !this.submission || this.access.modifyingsubmissionallowed && this.submission) {
      const params = {
        module: this.module,
        access: this.access
      };
      const submissionId = this.submission?.id || 0;
      _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.navigateToSitePath(`${_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WORKSHOP_PAGE_NAME}/${this.courseId}/${this.module.id}/${submissionId}/edit`, {
        params
      });
    }
  }
  /**
   * View Phase info.
   */
  viewPhaseInfo() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.phases || !_this7.workshop) {
        return;
      }
      const {
        AddonModWorkshopPhaseInfoModalComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_workshop_components_phase-modal_phase-modal_ts").then(__webpack_require__.bind(__webpack_require__, /*! @addons/mod/workshop/components/phase-modal/phase-modal */ 69489));
      const modalData = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_6__.CoreModals.openModal({
        component: AddonModWorkshopPhaseInfoModalComponent,
        componentProps: {
          phases: _static_object__WEBPACK_IMPORTED_MODULE_7__.CoreObject.toArray(_this7.phases),
          workshopPhase: _this7.workshop.phase,
          externalUrl: _this7.module.url,
          showSubmit: _this7.showSubmit
        }
      });
      if (modalData === true) {
        _this7.gotoSubmit();
      }
    })();
  }
  /**
   * Set group to see the workshop.
   *
   * @param groupId Group Id.
   * @returns Promise resolved when done.
   */
  setGroup(groupId) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this8.group = groupId;
      yield _this8.gotoSubmissionsPage(0);
    })();
  }
  /**
   * Convenience function to set current phase information.
   *
   * @returns Promise resolved when done.
   */
  setPhaseInfo() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this9.phases || !_this9.workshop || !_this9.access) {
        return;
      }
      _this9.submission = undefined;
      _this9.canAssess = false;
      _this9.assessments = [];
      _this9.userGrades = undefined;
      _this9.publishedSubmissions = [];
      const workshop = _this9.workshop;
      _this9.canSubmit = _services_workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canSubmit(_this9.workshop, _this9.access, _this9.phases[20 /* AddonModWorkshopPhase.PHASE_SUBMISSION */].tasks);
      const promises = [];
      if (_this9.canSubmit) {
        promises.push(_this9.loadUserSubmission());
      }
      if (_this9.access.canviewallsubmissions && _this9.workshop.phase >= 20 /* AddonModWorkshopPhase.PHASE_SUBMISSION */) {
        promises.push(_this9.gotoSubmissionsPage(_this9.page));
      }
      let assessPromise = Promise.resolve();
      if (_this9.workshop.phase >= 30 /* AddonModWorkshopPhase.PHASE_ASSESSMENT */) {
        _this9.canAssess = _services_workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canAssess(_this9.workshop, _this9.access);
        if (_this9.canAssess) {
          assessPromise = _services_workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.getReviewerAssessments(_this9.workshop.id, {
            cmId: _this9.module.id,
            canAssess: _services_workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canEditAssessments(_this9.workshop, _this9.access)
          }).then(/*#__PURE__*/function () {
            var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (assessments) {
              yield Promise.all(assessments.map(/*#__PURE__*/function () {
                var _ref3 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (assessment) {
                  assessment.strategy = workshop.strategy;
                  if (!_this9.hasOffline) {
                    return;
                  }
                  try {
                    const offlineAssessment = yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.getAssessment(workshop.id, assessment.id);
                    assessment.offline = true;
                    assessment.timemodified = Math.floor(offlineAssessment.timemodified / 1000);
                  } catch {
                    // Ignore errors.
                  }
                });
                return function (_x4) {
                  return _ref3.apply(this, arguments);
                };
              }()));
              _this9.assessments = assessments;
              return;
            });
            return function (_x3) {
              return _ref2.apply(this, arguments);
            };
          }());
        }
      }
      if (_this9.workshop.phase === 50 /* AddonModWorkshopPhase.PHASE_CLOSED */) {
        promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getGrades(_this9.workshop.id, {
          cmId: _this9.module.id
        }).then(grades => {
          _this9.userGrades = grades.submissionlongstrgrade || grades.assessmentlongstrgrade ? grades : undefined;
          return;
        }));
        if (_this9.access.canviewpublishedsubmissions) {
          promises.push(assessPromise.then(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
            const submissions = yield _services_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getSubmissions(workshop.id, {
              cmId: _this9.module.id
            });
            _this9.publishedSubmissions = submissions.filter(submission => {
              if (submission.published) {
                submission.reviewedby = _this9.assessments.filter(assessment => assessment.submissionid === submission.id).map(assessment => _services_workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.realGradeValue(workshop, assessment));
                return true;
              }
              return false;
            });
            return;
          })));
        }
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * Load user submission.
   */
  loadUserSubmission() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this0.workshop || !_this0.access) {
        return;
      }
      const access = _this0.access;
      const submission = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.getUserSubmission(_this0.workshop.id, {
        cmId: _this0.module.id,
        canEdit: _this0.access.modifyingsubmissionallowed
      });
      _this0.showSubmit = access.creatingsubmissionallowed && !submission || access.modifyingsubmissionallowed && !!submission;
      _this0.submission = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.applyOfflineData(submission, _this0.offlineSubmissions);
    })();
  }
  /**
   * @inheritdoc
   */
  sync() {
    if (!this.workshop) {
      throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError('Cannot sync without a workshop.');
    }
    return _services_workshop_sync__WEBPACK_IMPORTED_MODULE_12__.AddonModWorkshopSync.syncWorkshop(this.workshop.id);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.obsSubmissionChanged?.off();
    this.obsAssessmentSaved?.off();
    this.appResumeSubscription?.unsubscribe();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWorkshopIndexComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWorkshopIndexComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵdefineComponent"]({
    type: AddonModWorkshopIndexComponent,
    selectors: [["addon-mod-workshop-index"]],
    inputs: {
      group: "group"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵInheritDefinitionFeature"]],
    decls: 8,
    vars: 10,
    consts: [["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "component", "componentId", "courseId", "hasDataToSync"], ["collapsible-footer", "", "slot", "fixed"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], ["button", "", 3, "click", "detail"], [1, "ion-text-wrap"], ["button", "", 1, "ion-text-wrap", 3, "item-dimmed", "detail"], ["button", "", "class", "ion-text-wrap", 3, "item-dimmed", "detail", "click", 4, "ngFor", "ngForOf"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["slot", "start", "name", "far-circle"], ["slot", "start", "name", "fas-circle-xmark", "color", "danger"], ["slot", "start", "name", "fas-circle-info", "color", "info"], ["slot", "start", "name", "fas-circle-check", "color", "success"], [1, "item-heading"], [3, "innerHTML"], ["slot", "end", "name", "fas-up-right-from-square", "aria-hidden", "true"], ["contextLevel", "module", 3, "text", "component", "componentId", "contextInstanceId", "courseId"], ["collapsible-item", "", "contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId"], [3, "submission", "courseId", "module", "workshop", "access"], [4, "ngFor", "ngForOf"], [1, "core-as-item", 3, "submission", "courseId", "module", "workshop", "access", "summary"], [1, "core-as-item", 3, "submission", "assessment", "courseId", "module", "workshop", "access", "summary"], [3, "selectedChange", "groupInfo", "selected", "courseId"], [1, "ion-align-items-center"], ["expand", "block", "fill", "outline", 3, "click"], ["name", "fas-chevron-left", "slot", "start", "aria-hidden", "true"], ["expand", "block", 3, "click"], ["name", "fas-chevron-right", "slot", "end", "aria-hidden", "true"], [1, "list-item-limited-width"], [3, "courseId", "currentModuleId"], ["expand", "block", 1, "ion-text-wrap", "ion-margin"], ["expand", "block", 1, "ion-text-wrap", "ion-margin", 3, "click"], ["slot", "start", "name", "fas-plus", "aria-hidden", "true"], ["slot", "start", "name", "fas-pen", "aria-hidden", "true"]],
    template: function AddonModWorkshopIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModWorkshopIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 1)(2, AddonModWorkshopIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](3, "core-loading", 2)(4, "core-course-module-info", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("completionChanged", function AddonModWorkshopIndexComponent_Template_core_course_module_info_completionChanged_4_listener() {
          return ctx.onCompletionChange();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, AddonModWorkshopIndexComponent_Conditional_5_Template, 6, 3, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, AddonModWorkshopIndexComponent_Conditional_6_Template, 2, 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](7, AddonModWorkshopIndexComponent_Conditional_7_Template, 3, 3, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("module", ctx.module)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId)("hasDataToSync", ctx.hasOffline);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.phases && ctx.workshop ? 5 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.workshop ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx.showLoading ? 7 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_17__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonGrid, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonRow, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_24__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_25__.CoreContextMenuItemComponent, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_26__.CoreGroupSelectorComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_27__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_28__.CoreNavBarButtonsComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_29__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_30__.CoreFormatTextDirective, _core_directives_collapsible_item__WEBPACK_IMPORTED_MODULE_31__.CoreCollapsibleItemDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_32__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_33__.CoreUpdateNonReactiveAttributesDirective, _submission_submission__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshopSubmissionComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_18__.CoreCourseModuleNavigationComponent, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_19__.CoreCourseModuleInfoComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_34__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 69006
/*!*********************************************************************!*\
  !*** ./src/core/features/course/classes/main-activity-component.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleMainActivityComponent: () => (/* binding */ CoreCourseModuleMainActivityComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _main_resource_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./main-resource-component */ 23063);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_course__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/course */ 44682);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../services/course-module-helper */ 95384);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);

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
 * Template class to easily create CoreCourseModuleMainComponent of activities.
 */
class CoreCourseModuleMainActivityComponent extends _main_resource_component__WEBPACK_IMPORTED_MODULE_3__.CoreCourseModuleMainResourceComponent {
  constructor() {
    super(...arguments);
    this.moduleName = ''; // Translated module name. Calculated from pluginName.
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonContent);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _superprop_getNgOnInit().call(_this);
      _this.hasOffline = false;
      _this.moduleName = _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.translateModuleName(_this.pluginName || _this.moduleName || '');
      if (_this.syncEventName) {
        // Refresh data if this discussion is synchronized automatically.
        _this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_this.syncEventName, data => {
          _this.autoSyncEventReceived(data);
        }, _this.siteId);
      }
    })();
  }
  /**
   * Compares sync event data with current data to check if refresh content is needed.
   *
   * @param syncEventData Data received on sync observer.
   * @returns True if refresh is needed, false otherwise.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isRefreshSyncNeeded(syncEventData) {
    return false;
  }
  /**
   * An autosync event has been received, check if refresh is needed and update the view.
   *
   * @param syncEventData Data receiven on sync observer.
   */
  autoSyncEventReceived(syncEventData) {
    if (this.isRefreshSyncNeeded(syncEventData)) {
      // Refresh the data.
      this.showLoadingAndRefresh(false);
    }
  }
  /**
   * Perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  refreshContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      if (!_this2.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(Promise.all([_this2.invalidateContent(), _this2.showCompletion ? _services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.invalidateModule(_this2.module.id) : undefined]));
      yield _this2.loadContent(true, sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Show loading and perform the load content function.
   *
   * @param sync If the fetch needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  showLoadingAndFetch() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      _this3.showLoading = true;
      _this3.content?.scrollToTop();
      yield _this3.loadContent(false, sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Show loading and perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  showLoadingAndRefresh(sync = false, showErrors = false) {
    this.showLoading = true;
    this.content?.scrollToTop();
    return this.refreshContent(sync, showErrors);
  }
  /**
   * Download the component contents.
   *
   * @param refresh Whether we're refreshing data.
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Promise resolved when done.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  fetchContent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false, sync = false, showErrors = false) {
      return;
    }).apply(this, arguments);
  }
  /**
   * Loads the component contents and shows the corresponding error.
   *
   * @param refresh Whether we're refreshing data.
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Promise resolved when done.
   */
  loadContent(_x) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      if (!_this4.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      try {
        if (refresh && _this4.showCompletion) {
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_this4.fetchModule());
        }
        yield _this4.fetchContent(refresh, sync, showErrors);
        _this4.finishSuccessfulFetch();
      } catch (error) {
        if (!refresh && !_services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSite()?.isOfflineDisabled() && _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.isNotFoundError(error)) {
          // Module not found, retry without using cache.
          return yield _this4.refreshContent(sync);
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant(_this4.fetchContentDefaultError)
        });
      } finally {
        _this4.showLoading = false;
      }
    }).apply(this, arguments);
  }
  /**
   * Performs the sync of the activity.
   *
   * @returns Promise resolved when done.
   */
  sync() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return {
        updated: false,
        warnings: []
      };
    })();
  }
  /**
   * Checks if sync has updated data on the server.
   *
   * @param result Data returned on the sync function.
   * @returns If data has been updated or not.
   */
  hasSyncSucceed(result) {
    return result.updated;
  }
  /**
   * Tries to synchronize the activity.
   *
   * @param showErrors If show errors to the user of hide them.
   * @returns Promise resolved with true if sync hast updated data to the server, false otherwise.
   */
  syncActivity() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (showErrors = false) {
      try {
        const result = yield _this5.sync();
        if (result.warnings.length) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.show({
            message: result.warnings[0]
          });
        }
        return _this5.hasSyncSucceed(result);
      } catch (error) {
        if (showErrors) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.errorsync')
          });
        }
        return false;
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.syncObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreCourseModuleMainActivityComponent_BaseFactory;
    return function CoreCourseModuleMainActivityComponent_Factory(__ngFactoryType__) {
      return (ɵCoreCourseModuleMainActivityComponent_BaseFactory || (ɵCoreCourseModuleMainActivityComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetInheritedFactory"](CoreCourseModuleMainActivityComponent)))(__ngFactoryType__ || CoreCourseModuleMainActivityComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: CoreCourseModuleMainActivityComponent,
    selectors: [["ng-component"]],
    inputs: {
      group: "group"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵInheritDefinitionFeature"]],
    decls: 0,
    vars: 0,
    template: function CoreCourseModuleMainActivityComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_workshop_components_index_index_ts.js.map