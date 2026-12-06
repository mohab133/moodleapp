"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_workshop_components_submission_submission_ts"],{

/***/ 61919
/*!*********************************************************************!*\
  !*** ./src/addons/mod/workshop/components/submission/submission.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopSubmissionComponent: () => (/* binding */ AddonModWorkshopSubmissionComponent)
/* harmony export */ });
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_workshop_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/workshop-helper */ 80178);
/* harmony import */ var _services_workshop_offline__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/workshop-offline */ 26327);
/* harmony import */ var _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @addons/mod/workshop/constants */ 81552);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_files_files__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../../core/components/files/files */ 31498);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_date_day_or_time__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/pipes/date-day-or-time */ 2423);
var _staticBlock;


















const _c0 = a0 => ({
  $a: a0
});
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "core-format-text", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", ctx_r0.submission.title)("contextInstanceId", ctx_r0.module.id)("courseId", ctx_r0.courseId)("sanitize", ctx_r0.submission.offline)("wsNotFiltered", true);
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r0.profile.fullname);
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("addon-has-overridden-grade", ctx_r0.showGrade(ctx_r0.submission.gradeover));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](2, 4, "addon.mod_workshop.submissiongradeof", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction1"](7, _c0, ctx_r0.workshop.grade)), ": ", ctx_r0.submission.grade, " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 2, "addon.mod_workshop.gradeover"), ": ", ctx_r0.submission.gradeover, " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](2, 2, "addon.mod_workshop.gradinggradeof", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction1"](5, _c0, ctx_r0.workshop.gradinggrade)), ": ", ctx_r0.submission.gradinggrade, " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-note", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "ion-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](3, 1, "core.notsent"), " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "ion-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](3, 1, "core.notsent"), " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_10_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "ion-icon", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](3, 1, "core.deletedoffline"), " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-note", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "coreDateDayOrTime");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](3, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_10_Conditional_3_Template, 4, 3, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](4, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_10_Conditional_4_Template, 4, 3, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 3, ctx_r0.submission.timemodified), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.submission.offline ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.submission.deleted ? 4 : -1);
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.submission.content)("contextInstanceId", ctx_r0.module.id)("courseId", ctx_r0.courseId)("sanitize", ctx_r0.submission.offline);
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "core-user-avatar", 3);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("user", ctx_r0.evaluateByProfile)("courseId", ctx_r0.courseId);
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](2, 1, "addon.mod_workshop.feedbackby", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction1"](4, _c0, ctx_r0.evaluateByProfile.fullname)), " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](1, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_13_Conditional_1_Template, 1, 2, "core-user-avatar", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](3, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_13_Conditional_3_Template, 3, 6, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](4, "core-format-text", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.evaluateByProfile ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.evaluateByProfile && ctx_r0.evaluateByProfile.fullname ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", ctx_r0.submission.feedbackauthor)("contextInstanceId", ctx_r0.module.id)("courseId", ctx_r0.courseId);
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "ion-button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_14_Template_ion_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r0.gotoSubmission());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](5, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](4, 1, "core.showmore"), " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div")(1, "ion-item", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "core-user-avatar", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](4, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_4_Template, 2, 5, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](5, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_5_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](6, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_6_Template, 3, 9, "p", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](7, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_7_Template, 3, 4, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](8, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_8_Template, 3, 7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](9, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_9_Template, 4, 3, "ion-note", 6)(10, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_10_Template, 5, 5, "ion-note", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](11, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_11_Template, 3, 6, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](12, "core-files", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](13, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_13_Template, 5, 5, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](14, AddonModWorkshopSubmissionComponent_Conditional_1_Conditional_14_Template, 6, 3, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("user", ctx_r0.profile)("courseId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.submission.title ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.profile && (ctx_r0.profile == null ? null : ctx_r0.profile.fullname) ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.showGrade(ctx_r0.submission.grade) ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.showGrade(ctx_r0.submission.gradeover) ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.access.canviewallsubmissions && ctx_r0.showGrade(ctx_r0.submission.gradinggrade) ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](!ctx_r0.submission.timemodified ? 9 : 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.submission.content ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("files", ctx_r0.submission.attachmentfiles)("component", ctx_r0.component)("componentId", ctx_r0.componentId);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.viewDetails && ctx_r0.submission.feedbackauthor ? 13 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.viewDetails ? 14 : -1);
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "core-format-text", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", ctx_r0.submission.title)("contextInstanceId", ctx_r0.module.id)("courseId", ctx_r0.courseId)("sanitize", ctx_r0.submission.offline)("wsNotFiltered", true);
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r0.profile.fullname);
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate3"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 3, "addon.mod_workshop.receivedgrades"), ": ", ctx_r0.submission.reviewedbydone, " / ", ctx_r0.submission.reviewedbycount, " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate3"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 3, "addon.mod_workshop.givengrades"), ": ", ctx_r0.submission.reviewerofdone, " / ", ctx_r0.submission.reviewerofcount, " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](2, 2, "addon.mod_workshop.submissiongradeof", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction1"](5, _c0, ctx_r0.workshop.grade)), ": ", ctx_r0.submission.grade, " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](2, 2, "addon.mod_workshop.submissiongradeof", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction1"](5, _c0, ctx_r0.workshop.grade)), ": ", ctx_r0.submission.gradeover, " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](2, 2, "addon.mod_workshop.gradinggradeof", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction1"](5, _c0, ctx_r0.workshop.gradinggrade)), ": ", ctx_r0.submission.gradinggrade, " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-badge", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "addon.mod_workshop.assessedsubmission"), " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-badge", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "addon.mod_workshop.notassessed"), " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "ion-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](3, 1, "core.notsent"), " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "ion-icon", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](3, 1, "core.deletedoffline"), " ");
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-note", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "coreDateDayOrTime");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](3, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_12_Conditional_3_Template, 4, 3, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](4, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_12_Conditional_4_Template, 4, 3, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 3, ctx_r0.submission.timemodified), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.offline ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.submission.deleted ? 4 : -1);
  }
}
function AddonModWorkshopSubmissionComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function AddonModWorkshopSubmissionComponent_Conditional_2_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r0.gotoSubmission());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "core-user-avatar", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](3, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_3_Template, 2, 5, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](4, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_4_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](5, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_5_Template, 3, 5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](6, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_6_Template, 3, 5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](7, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_7_Template, 3, 7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](8, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_8_Template, 3, 7, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](9, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_9_Template, 3, 7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](10, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_10_Template, 3, 3, "ion-badge", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](11, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_11_Template, 3, 3, "ion-badge", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](12, AddonModWorkshopSubmissionComponent_Conditional_2_Conditional_12_Template, 5, 5, "ion-note", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("detail", ctx_r0.submission.timemodified)("button", ctx_r0.submission.timemodified);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("user", ctx_r0.profile)("courseId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.submission.title ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.profile && ctx_r0.profile.fullname ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.submission.reviewedbydone ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.submission.reviewerofdone ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](!ctx_r0.showGrade(ctx_r0.submission.gradeover) && ctx_r0.showGrade(ctx_r0.submission.grade) ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.showGrade(ctx_r0.submission.gradeover) ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.access.canviewallsubmissions && ctx_r0.showGrade(ctx_r0.submission.gradinggrade) ? 9 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.assessment && (ctx_r0.showGrade(ctx_r0.assessment.grade) || ctx_r0.assessment.offline) ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.assessment && !ctx_r0.showGrade(ctx_r0.assessment.grade) && !ctx_r0.assessment.offline ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.submission.timemodified ? 12 : -1);
  }
}
/**
 * Component that displays workshop submission.
 */
class AddonModWorkshopSubmissionComponent {
  constructor() {
    this.summary = false;
    this.submissionPage = false;
    this.component = _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_WORKSHOP_COMPONENT;
    this.loaded = false;
    this.offline = false;
    this.viewDetails = false;
    this.userId = _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteUserId();
    this.showGrade = _services_workshop_helper__WEBPACK_IMPORTED_MODULE_3__.AddonModWorkshopHelper.showGrade;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.componentId = this.module.instance;
    this.userId = this.submission.authorid || this.userId;
    const promises = [];
    this.offline = !!this.submission?.offline || !!this.assessment?.offline;
    if (this.submission.id) {
      promises.push(_services_workshop_offline__WEBPACK_IMPORTED_MODULE_4__.AddonModWorkshopOffline.getEvaluateSubmission(this.workshop.id, this.submission.id).then(offlineSubmission => {
        this.submission.gradeover = parseInt(offlineSubmission.gradeover, 10);
        this.offline = true;
        return;
      }).catch(() => {
        // Ignore errors.
      }));
    }
    if (this.userId) {
      promises.push(_features_user_services_user__WEBPACK_IMPORTED_MODULE_0__.CoreUser.getProfile(this.userId, this.courseId, true).then(profile => {
        this.profile = profile;
        return;
      }));
    }
    this.viewDetails = !this.submissionPage && !this.summary && this.workshop.phase === 50 /* AddonModWorkshopPhase.PHASE_CLOSED */;
    if (this.viewDetails && this.submission.gradeoverby) {
      promises.push(_features_user_services_user__WEBPACK_IMPORTED_MODULE_0__.CoreUser.getProfile(this.submission.gradeoverby, this.courseId, true).then(profile => {
        this.evaluateByProfile = profile;
        return;
      }));
    }
    Promise.all(promises).finally(() => {
      this.loaded = true;
    });
  }
  /**
   * Navigate to the submission.
   */
  gotoSubmission() {
    if (this.submission.timemodified) {
      const params = {
        module: this.module,
        workshop: this.workshop,
        access: this.access,
        profile: this.profile,
        submission: this.submission,
        assessment: this.assessment
      };
      _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.navigateToSitePath(`${_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_WORKSHOP_PAGE_NAME}/${this.courseId}/${this.module.id}/${this.submission.id}`, {
        params
      });
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWorkshopSubmissionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWorkshopSubmissionComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: AddonModWorkshopSubmissionComponent,
    selectors: [["addon-mod-workshop-submission"]],
    inputs: {
      submission: "submission",
      module: "module",
      workshop: "workshop",
      access: "access",
      courseId: "courseId",
      assessment: "assessment",
      summary: [2, "summary", "summary", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_6__.toBoolean],
      submissionPage: [2, "submissionPage", "submissionPage", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_6__.toBoolean]
    },
    decls: 3,
    vars: 3,
    consts: [[3, "hideUntil"], [1, "ion-text-wrap", 3, "detail", "button"], [1, "ion-text-wrap", "addon-workshop-submission-title"], ["slot", "start", 3, "user", "courseId"], [3, "addon-has-overridden-grade"], [1, "addon-overridden-grade"], ["slot", "end"], [1, "ion-text-wrap"], [3, "files", "component", "componentId"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId", "sanitize", "wsNotFiltered"], ["name", "fas-clock", "aria-hidden", "true"], ["name", "fas-trash", "aria-hidden", "true"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId", "sanitize"], [1, "item-heading"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["expand", "block", 3, "click"], ["name", "fas-chevron-right", "slot", "end", "aria-hidden", "true"], [1, "ion-text-wrap", 3, "click", "detail", "button"], ["color", "success", 1, "ion-text-wrap"], ["color", "danger", 1, "ion-text-wrap"]],
    template: function AddonModWorkshopSubmissionComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "core-loading", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](1, AddonModWorkshopSubmissionComponent_Conditional_1_Template, 15, 14, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](2, AddonModWorkshopSubmissionComponent_Conditional_2_Template, 13, 14, "ion-item", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](!ctx.summary ? 1 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx.summary ? 2 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_7__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonNote, _core_components_files_files__WEBPACK_IMPORTED_MODULE_11__.CoreFilesComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__.CoreLoadingComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_13__.CoreUserAvatarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_15__.CoreFormatTextDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_16__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__.TranslatePipe, _core_pipes_date_day_or_time__WEBPACK_IMPORTED_MODULE_18__.CoreDateDayOrTimePipe],
    styles: ["[_nghost-%COMP%]   p.addon-overridden-grade[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n[_nghost-%COMP%]   p.addon-has-overridden-grade[_ngcontent-%COMP%] {\n  color: var(--danger);\n  text-decoration: line-through;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL3dvcmtzaG9wL2NvbXBvbmVudHMvc3VibWlzc2lvbi9zdWJtaXNzaW9uLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0U7RUFDRSxxQkFBQTtBQUFKO0FBR0U7RUFDRSxvQkFBQTtFQUNBLDZCQUFBO0FBREoiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gIHAuYWRkb24tb3ZlcnJpZGRlbi1ncmFkZSB7XG4gICAgY29sb3I6IHZhcigtLXN1Y2Nlc3MpO1xuICB9XG5cbiAgcC5hZGRvbi1oYXMtb3ZlcnJpZGRlbi1ncmFkZSB7XG4gICAgY29sb3I6IHZhcigtLWRhbmdlcik7XG4gICAgdGV4dC1kZWNvcmF0aW9uOiBsaW5lLXRocm91Z2g7XG4gIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_workshop_components_submission_submission_ts.js.map