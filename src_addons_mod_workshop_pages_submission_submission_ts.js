"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_pages_submission_submission_ts"],{

/***/ 40803
/*!*********************************************************************!*\
  !*** ./src/addons/mod/workshop/components/assessment/assessment.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopAssessmentComponent: () => (/* binding */ AddonModWorkshopAssessmentComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_workshop_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/workshop-helper */ 80178);
/* harmony import */ var _services_workshop_offline__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/workshop-offline */ 26327);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;















const _c0 = a0 => ({
  $a: a0
});
function AddonModWorkshopAssessmentComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r0.profile.fullname);
  }
}
function AddonModWorkshopAssessmentComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](2, 2, "addon.mod_workshop.submissiongradeof", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction1"](5, _c0, ctx_r0.workshop.grade)), ": ", ctx_r0.assessment.grade, " ");
  }
}
function AddonModWorkshopAssessmentComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](2, 2, "addon.mod_workshop.gradinggradeof", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction1"](5, _c0, ctx_r0.workshop.gradinggrade)), ": ", ctx_r0.assessment.gradinggrade, " ");
  }
}
function AddonModWorkshopAssessmentComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](2, 2, "addon.mod_workshop.gradinggradeof", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction1"](5, _c0, ctx_r0.workshop.gradinggrade)), ": ", ctx_r0.assessment.gradinggradeover, " ");
  }
}
function AddonModWorkshopAssessmentComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](2, 1, "addon.mod_workshop.weightinfo", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction1"](4, _c0, ctx_r0.assessment.weight)), " ");
  }
}
function AddonModWorkshopAssessmentComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-badge", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "addon.mod_workshop.notassessed"));
  }
}
function AddonModWorkshopAssessmentComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function AddonModWorkshopAssessmentComponent_Conditional_10_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r0.gotoOwnAssessment($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "addon.mod_workshop.assess"), " ");
  }
}
function AddonModWorkshopAssessmentComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-note", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "ion-icon", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "core.notsent"), " ");
  }
}
/**
 * Component that displays workshop assessment.
 */
class AddonModWorkshopAssessmentComponent {
  constructor() {
    this.canViewAssessment = false;
    this.canSelfAssess = false;
    this.offline = false;
    this.loaded = false;
    this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteUserId();
    this.showGrade = _services_workshop_helper__WEBPACK_IMPORTED_MODULE_4__.AddonModWorkshopHelper.showGrade;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    const canAssess = this.access && this.access.assessingallowed;
    const userId = this.assessment.reviewerid;
    const promises = [];
    this.assessmentId = this.assessment.id;
    this.canViewAssessment = !!this.assessment.grade;
    this.canSelfAssess = canAssess && userId == this.currentUserId;
    if (userId) {
      promises.push(_features_user_services_user__WEBPACK_IMPORTED_MODULE_1__.CoreUser.getProfile(userId, this.courseId, true).then(profile => {
        this.profile = profile;
        return;
      }));
    }
    let assessOffline;
    if (userId == this.currentUserId) {
      assessOffline = _services_workshop_offline__WEBPACK_IMPORTED_MODULE_5__.AddonModWorkshopOffline.getAssessment(this.workshop.id, this.assessmentId).then(offlineAssess => {
        this.offline = true;
        this.assessment.weight = offlineAssess.inputdata.weight;
        return;
      });
    } else {
      assessOffline = _services_workshop_offline__WEBPACK_IMPORTED_MODULE_5__.AddonModWorkshopOffline.getEvaluateAssessment(this.workshop.id, this.assessmentId).then(offlineAssess => {
        this.offline = true;
        this.assessment.gradinggradeover = offlineAssess.gradinggradeover;
        this.assessment.weight = offlineAssess.weight;
        return;
      });
    }
    promises.push(assessOffline.catch(() => {
      this.offline = false;
      // Ignore errors.
    }));
    Promise.all(promises).finally(() => {
      this.loaded = true;
    });
  }
  /**
   * Navigate to the assessment.
   *
   * @param event Event.
   */
  gotoAssessment(event) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.canSelfAssess && _this.canViewAssessment) {
        event.preventDefault();
        event.stopPropagation();
        const params = {
          assessment: _this.assessment,
          submission: _this.submission,
          profile: _this.profile
        };
        if (!_this.submission) {
          const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_6__.CoreLoadings.show();
          try {
            params.submission = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_4__.AddonModWorkshopHelper.getSubmissionById(_this.workshop.id, _this.assessment.submissionid, {
              cmId: _this.workshop.coursemodule,
              canEdit: _this.assessment.reviewerid === _this.currentUserId && _this.access.modifyingsubmissionallowed
            });
            _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.navigate(String(_this.assessmentId), {
              params
            });
          } catch (error) {
            _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__.CoreAlerts.showError(error, {
              default: 'Cannot load submission'
            });
          } finally {
            modal.dismiss();
          }
        } else {
          _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.navigate(String(_this.assessmentId), {
            params
          });
        }
      }
    })();
  }
  /**
   * Navigate to my own assessment.
   *
   * @param event Event.
   */
  gotoOwnAssessment(event) {
    if (!this.canSelfAssess) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const params = {
      module: this.module,
      workshop: this.workshop,
      access: this.access,
      profile: this.profile,
      submission: this.submission,
      assessment: this.assessment
    };
    _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.navigate(String(this.submission.id), params);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWorkshopAssessmentComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWorkshopAssessmentComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: AddonModWorkshopAssessmentComponent,
    selectors: [["addon-mod-workshop-assessment"]],
    inputs: {
      assessment: "assessment",
      courseId: "courseId",
      workshop: "workshop",
      access: "access",
      submission: "submission",
      module: "module"
    },
    decls: 12,
    vars: 13,
    consts: [[3, "hideUntil"], [1, "ion-text-wrap", 3, "click", "detail", "button"], ["slot", "start", 3, "user", "courseId"], [1, "core-overridden-grade"], ["color", "danger"], ["expand", "block"], ["slot", "end"], ["expand", "block", 3, "click"], ["name", "fas-clock", "aria-hidden", "true"]],
    template: function AddonModWorkshopAssessmentComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "core-loading", 0)(1, "ion-item", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function AddonModWorkshopAssessmentComponent_Template_ion_item_click_1_listener($event) {
          return ctx.gotoAssessment($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "core-user-avatar", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "ion-label");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](4, AddonModWorkshopAssessmentComponent_Conditional_4_Template, 2, 1, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](5, AddonModWorkshopAssessmentComponent_Conditional_5_Template, 3, 7, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](6, AddonModWorkshopAssessmentComponent_Conditional_6_Template, 3, 7, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](7, AddonModWorkshopAssessmentComponent_Conditional_7_Template, 3, 7, "p", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](8, AddonModWorkshopAssessmentComponent_Conditional_8_Template, 3, 6, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](9, AddonModWorkshopAssessmentComponent_Conditional_9_Template, 3, 3, "ion-badge", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](10, AddonModWorkshopAssessmentComponent_Conditional_10_Template, 3, 3, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](11, AddonModWorkshopAssessmentComponent_Conditional_11_Template, 4, 3, "ion-note", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("detail", ctx.canViewAssessment && !ctx.canSelfAssess)("button", ctx.canViewAssessment && !ctx.canSelfAssess);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("user", ctx.profile)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.profile && ctx.profile.fullname ? 4 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.showGrade(ctx.assessment.grade) ? 5 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.access.canviewallsubmissions && !ctx.showGrade(ctx.assessment.gradinggradeover) && ctx.showGrade(ctx.assessment.gradinggrade) ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.access.canviewallsubmissions && ctx.showGrade(ctx.assessment.gradinggradeover) ? 7 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.assessment.weight && ctx.assessment.weight !== 1 ? 8 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](!ctx.assessment.grade ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.canSelfAssess && !ctx.showGrade(ctx.assessment.grade) ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.offline ? 11 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_8__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonNote, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__.CoreLoadingComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_13__.CoreUserAvatarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__.CoreFaIconDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_15__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 17443
/*!****************************************************************!*\
  !*** ./src/addons/mod/workshop/pages/submission/submission.ts ***!
  \****************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModWorkshopSubmissionPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/grades/services/grades-helper */ 97383);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _components_assessment_strategy_assessment_strategy__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../components/assessment-strategy/assessment-strategy */ 45157);
/* harmony import */ var _services_workshop__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../services/workshop */ 67193);
/* harmony import */ var _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../services/workshop-helper */ 80178);
/* harmony import */ var _services_workshop_offline__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../services/workshop-offline */ 26327);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @addons/mod/workshop/constants */ 81552);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _components_assessment_assessment__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../components/assessment/assessment */ 40803);
/* harmony import */ var _components_submission_submission__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../components/submission/submission */ 61919);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* module decorator */ module = __webpack_require__.hmd(module);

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








































const _c0 = ["feedbackFormEl"];
const _c1 = a0 => ({
  $a: a0
});
const _c2 = a0 => ({
  header: a0
});
const _c3 = a0 => ({
  id: a0
});
function AddonModWorkshopSubmissionPage_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "core-format-text", 3);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("text", ctx_r0.title)("contextInstanceId", ctx_r0.module.id)("courseId", ctx_r0.courseId);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("click", function AddonModWorkshopSubmissionPage_Conditional_9_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.saveAssessment());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](2, 1, "core.save"), " ");
  }
}
function AddonModWorkshopSubmissionPage_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("click", function AddonModWorkshopSubmissionPage_Conditional_10_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.saveEvaluation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](2, 1, "core.save"), " ");
  }
}
function AddonModWorkshopSubmissionPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-refresher", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("ionRefresh", function AddonModWorkshopSubmissionPage_Conditional_12_Template_ion_refresher_ionRefresh_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.refreshSubmission($event.target));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](1, "ion-refresher-content", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("disabled", !ctx_r0.loaded);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](2, 3, "core.pulltorefresh")));
  }
}
function AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("click", function AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.editSubmission());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](1, "ion-icon", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](3, 1, "addon.mod_workshop.editsubmission"), " ");
  }
}
function AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("click", function AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Conditional_3_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.deleteSubmission());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](1, "ion-icon", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](3, 1, "addon.mod_workshop.deletesubmission"), " ");
  }
}
function AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵlistener"]("click", function AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Conditional_4_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.undoDeleteSubmission());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](1, "ion-icon", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](3, 1, "core.restore"), " ");
  }
}
function AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](2, AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Conditional_2_Template, 4, 3, "ion-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](3, AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Conditional_3_Template, 4, 3, "ion-button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](4, AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Conditional_4_Template, 4, 3, "ion-button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.canEdit ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](!ctx_r0.submission.deleted && ctx_r0.canDelete ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.submission.deleted && ctx_r0.canDelete ? 4 : -1);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](1, "addon-mod-workshop-submission", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](2, AddonModWorkshopSubmissionPage_Conditional_14_Conditional_2_Template, 5, 3, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("submission", ctx_r0.submission)("courseId", ctx_r0.courseId)("module", ctx_r0.module)("workshop", ctx_r0.workshop)("access", ctx_r0.access)("submissionPage", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.canEdit || ctx_r0.canDelete ? 2 : -1);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "core-user-avatar", 23);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("user", ctx_r0.evaluateByProfile)("courseId", ctx_r0.courseId);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind2"](2, 1, "addon.mod_workshop.feedbackby", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpureFunction1"](4, _c1, ctx_r0.evaluateByProfile.fullname)), " ");
  }
}
function AddonModWorkshopSubmissionPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-list")(1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](2, AddonModWorkshopSubmissionPage_Conditional_15_Conditional_2_Template, 1, 2, "core-user-avatar", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](3, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](4, AddonModWorkshopSubmissionPage_Conditional_15_Conditional_4_Template, 3, 6, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](5, "core-format-text", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.evaluateByProfile ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.evaluateByProfile && ctx_r0.evaluateByProfile.fullname ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("text", ctx_r0.evaluate == null ? null : ctx_r0.evaluate.text)("contextInstanceId", ctx_r0.module.id)("courseId", ctx_r0.courseId);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-list")(1, "ion-item-divider", 13)(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](6, "addon-mod-workshop-assessment", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](5, 7, "addon.mod_workshop.yourassessment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("submission", ctx_r0.submission)("assessment", ctx_r0.ownAssessment)("courseId", ctx_r0.courseId)("access", ctx_r0.access)("module", ctx_r0.module)("workshop", ctx_r0.workshop);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_17_ng_container_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "addon-mod-workshop-assessment", 24);
  }
  if (rf & 2) {
    const reviewer_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("submission", ctx_r0.submission)("assessment", reviewer_r8)("courseId", ctx_r0.courseId)("access", ctx_r0.access)("module", ctx_r0.module)("workshop", ctx_r0.workshop);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_17_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](1, AddonModWorkshopSubmissionPage_Conditional_17_ng_container_6_Conditional_1_Template, 1, 6, "addon-mod-workshop-assessment", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const reviewer_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](!reviewer_r8.ownAssessment ? 1 : -1);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-list")(1, "ion-item-divider", 13)(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtemplate"](6, AddonModWorkshopSubmissionPage_Conditional_17_ng_container_6_Template, 2, 1, "ng-container", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](5, 2, "addon.mod_workshop.receivedgrades"));
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ngForOf", ctx_r0.submissionInfo.reviewedby);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_18_addon_mod_workshop_assessment_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "addon-mod-workshop-assessment", 27);
  }
  if (rf & 2) {
    const reviewer_r9 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("submission", ctx_r0.submission)("assessment", reviewer_r9)("courseId", ctx_r0.courseId)("module", ctx_r0.module)("workshop", ctx_r0.workshop)("access", ctx_r0.access);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-list")(1, "ion-item-divider", 13)(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtemplate"](6, AddonModWorkshopSubmissionPage_Conditional_18_addon_mod_workshop_assessment_6_Template, 1, 6, "addon-mod-workshop-assessment", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](5, 2, "addon.mod_workshop.givengrades"));
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ngForOf", ctx_r0.submissionInfo.reviewerof);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_19_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-item-divider", 13)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](5, "core-alert-card", 29);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](4, 2, "addon.mod_workshop.feedbackauthor"));
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("message", ctx_r0.loadFeedbackToEditErrorMessage);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_19_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-toggle", 34)(2, "p", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](4, 2, "addon.mod_workshop.publishsubmission"));
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](7, 4, "addon.mod_workshop.publishsubmission_help"));
  }
}
function AddonModWorkshopSubmissionPage_Conditional_19_Conditional_1_ion_select_option_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-select-option", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const grade_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("value", grade_r10.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", grade_r10.label, " ");
  }
}
function AddonModWorkshopSubmissionPage_Conditional_19_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "form", 28, 0)(2, "ion-item-divider", 13)(3, "ion-label")(4, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](7, AddonModWorkshopSubmissionPage_Conditional_19_Conditional_1_Conditional_7_Template, 8, 6, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](8, "ion-item-divider", 13)(9, "ion-label")(10, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](13, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](15, "ion-item", 13)(16, "ion-select", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](17, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](18, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](19, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtemplate"](20, AddonModWorkshopSubmissionPage_Conditional_19_Conditional_1_ion_select_option_20_Template, 2, 2, "ion-select-option", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](21, "ion-item")(22, "ion-label", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](24, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](25, "core-rich-text-editor", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("formGroup", ctx_r0.feedbackForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](6, 14, "addon.mod_workshop.feedbackauthor"));
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.access.canpublishsubmissions ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](12, 16, "addon.mod_workshop.gradecalculated"));
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](ctx_r0.submission.grade);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](17, 18, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpureFunction1"](26, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](18, 20, "addon.mod_workshop.gradeover")))("label", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](19, 22, "addon.mod_workshop.gradeover"));
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("ngForOf", ctx_r0.evaluationGrades);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](24, 24, "addon.mod_workshop.feedbackauthor"));
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("control", ctx_r0.feedbackForm.controls["text"])("autoSave", true)("contextInstanceId", ctx_r0.module.id)("draftExtraParams", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpureFunction1"](28, _c3, ctx_r0.submissionId));
  }
}
function AddonModWorkshopSubmissionPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](0, AddonModWorkshopSubmissionPage_Conditional_19_Conditional_0_Template, 6, 4)(1, AddonModWorkshopSubmissionPage_Conditional_19_Conditional_1_Template, 26, 30, "form", 28);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.loadFeedbackToEditErrorMessage ? 0 : 1);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_20_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "core-user-avatar", 23);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("user", ctx_r0.evaluateGradingByProfile)("courseId", ctx_r0.courseId);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_20_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "h3", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind2"](2, 1, "addon.mod_workshop.feedbackby", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpureFunction1"](4, _c1, ctx_r0.evaluateGradingByProfile.fullname)), " ");
  }
}
function AddonModWorkshopSubmissionPage_Conditional_20_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-list")(1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](2, AddonModWorkshopSubmissionPage_Conditional_20_Conditional_1_Conditional_2_Template, 1, 2, "core-user-avatar", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](3, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](4, AddonModWorkshopSubmissionPage_Conditional_20_Conditional_1_Conditional_4_Template, 3, 6, "h3", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](5, "core-format-text", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.evaluateGradingByProfile ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx_r0.evaluateGradingByProfile && ctx_r0.evaluateGradingByProfile.fullname ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("text", ctx_r0.assessment.feedbackreviewer)("contextInstanceId", ctx_r0.module.id)("courseId", ctx_r0.courseId);
  }
}
function AddonModWorkshopSubmissionPage_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](0, "addon-mod-workshop-assessment-strategy", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](1, AddonModWorkshopSubmissionPage_Conditional_20_Conditional_1_Template, 6, 5, "ion-list");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("workshop", ctx_r0.workshop)("access", ctx_r0.access)("assessmentId", ctx_r0.assessmentId)("userId", ctx_r0.assessmentUserId)("strategy", ctx_r0.strategy)("edit", ctx_r0.access.assessingallowed);
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](!ctx_r0.access.assessingallowed && (ctx_r0.assessment == null ? null : ctx_r0.assessment.feedbackreviewer) && ctx_r0.workshop.phase === ctx_r0.phaseClosed ? 1 : -1);
  }
}
/**
 * Page that displays a workshop submission.
 */
class AddonModWorkshopSubmissionPage {
  constructor() {
    this.assessmentStrategy = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_assessment_strategy_assessment_strategy__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshopAssessmentStrategyComponent, ...(ngDevMode ? [{
      debugName: "assessmentStrategy"
    }] : []));
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('feedbackFormEl', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.phaseClosed = 50 /* AddonModWorkshopPhase.PHASE_CLOSED */;
    this.loaded = false;
    this.canAddFeedback = false;
    this.canEdit = false;
    this.canDelete = false;
    this.evaluationGrades = [];
    this.originalEvaluation = {
      published: false,
      text: '',
      grade: ''
    };
    this.hasOffline = false;
    this.component = _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_WORKSHOP_COMPONENT;
    this.forceLeave = false;
    this.isDestroyed = false;
    this.fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder);
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonContent, {
      optional: true
    });
    this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteUserId();
    this.siteId = _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteId();
    this.feedbackForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({});
    this.feedbackForm.addControl('published', this.fb.control(false));
    this.feedbackForm.addControl('grade', this.fb.control(''));
    this.feedbackForm.addControl('text', this.fb.control(''));
    this.obsAssessmentSaved = _static_events__WEBPACK_IMPORTED_MODULE_13__.CoreEvents.on(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_WORKSHOP_ASSESSMENT_SAVED, data => {
      this.eventReceived(data);
    }, this.siteId);
    // Refresh workshop on sync.
    this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_13__.CoreEvents.on(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_WORKSHOP_AUTO_SYNCED, data => {
      // Update just when all database is synced.
      this.eventReceived(data);
    }, this.siteId);
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_20__.CoreTime.once(() => this.performLogView());
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.submissionId = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteNumberParam('submissionId');
        _this.module = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteParam('module');
        _this.workshop = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteParam('workshop');
        _this.access = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteParam('access');
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        _this.profile = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRouteParam('profile');
        _this.submissionInfo = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteParam('submission');
        _this.assessment = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRouteParam('assessment');
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.back();
        return;
      }
      _this.title = _this.module.name;
      _this.workshopId = _this.module.instance || _this.workshop.id;
      _this.userId = _this.submissionInfo?.authorid;
      _this.strategy = _this.assessment && _this.assessment.strategy || _this.workshop && _this.workshop.strategy;
      _this.assessmentId = _this.assessment?.id;
      _this.assessmentUserId = _this.assessment?.reviewerid;
      yield _this.fetchSubmissionData();
      _this.logView();
    })();
  }
  /**
   * Check if we can leave the page or not.
   *
   * @returns Resolved if we can leave it, rejected if not.
   */
  canLeave() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const assessmentStrategy = _this2.assessmentStrategy();
      const assessmentHasChanged = yield assessmentStrategy?.hasDataChanged();
      if (_this2.forceLeave || !_this2.hasEvaluationChanged() && !assessmentHasChanged) {
        return true;
      }
      // Show confirmation if some data has been modified.
      yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.confirmLeaveWithChanges();
      _static_form__WEBPACK_IMPORTED_MODULE_14__.CoreForms.triggerFormCancelledEvent(_this2.formElement(), _this2.siteId);
      _static_form__WEBPACK_IMPORTED_MODULE_14__.CoreForms.triggerFormCancelledEvent(assessmentStrategy?.formElement(), _this2.siteId);
      return true;
    })();
  }
  /**
   * Goto edit submission page.
   */
  editSubmission() {
    const params = {
      module: module,
      access: this.access
    };
    _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.navigate(`${this.submissionId}/edit`, params);
  }
  /**
   * Function called when we receive an event of submission changes.
   *
   * @param data Event data received.
   */
  eventReceived(data) {
    if (this.workshopId === data.workshopId) {
      this.content?.scrollToTop();
      this.loaded = false;
      this.refreshAllData();
    }
  }
  /**
   * Fetch the submission data.
   *
   * @returns Resolved when done.
   */
  fetchSubmissionData() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this3.canAddFeedback = !_this3.assessmentId && _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.canAddFeedback(_this3.workshop, _this3.access);
        _this3.submission = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.getSubmissionById(_this3.workshopId, _this3.submissionId, {
          cmId: _this3.module.id,
          canEdit: _this3.userId === _this3.currentUserId && _this3.access.modifyingsubmissionallowed
        });
        const promises = [];
        _this3.submission.grade = _this3.submissionInfo?.grade;
        _this3.submission.gradinggrade = _this3.submissionInfo?.gradinggrade;
        _this3.submission.gradeover = _this3.submissionInfo?.gradeover;
        _this3.userId = _this3.submission.authorid || _this3.userId;
        _this3.canEdit = _this3.currentUserId == _this3.userId && _this3.access.cansubmit && _this3.access.modifyingsubmissionallowed;
        _this3.canDelete = _this3.access.candeletesubmissions;
        _this3.ownAssessment = undefined;
        if (_this3.access.canviewallassessments) {
          // Get new data, different that came from stateParams.
          promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.getSubmissionAssessments(_this3.workshopId, _this3.submissionId, {
            cmId: _this3.module.id
          }).then(subAssessments => {
            // Only allow the student to delete their own submission if it's still editable and hasn't been assessed.
            if (_this3.canDelete) {
              _this3.canDelete = !subAssessments.length;
            }
            _this3.submissionInfo.reviewedby = subAssessments;
            _this3.submissionInfo.reviewedby.forEach(assessment => {
              assessment = _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.realGradeValue(_this3.workshop, assessment);
              if (_this3.currentUserId == assessment.reviewerid) {
                _this3.ownAssessment = assessment;
                assessment.ownAssessment = true;
              }
            });
            return;
          }));
        } else if (_this3.currentUserId === _this3.userId && _this3.assessmentId) {
          // Get new data, different that came from stateParams.
          promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.getAssessment(_this3.workshopId, _this3.assessmentId, {
            cmId: _this3.module.id,
            canAssess: _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.canEditAssessments(_this3.workshop, _this3.access)
          }).then(assessment => {
            // Only allow the student to delete their own submission if it's still editable and hasn't been assessed.
            if (_this3.canDelete) {
              _this3.canDelete = !assessment;
            }
            _this3.submissionInfo.reviewedby = [_this3.parseAssessment(assessment)];
            return;
          }));
        } else if (_this3.workshop.phase === 50 /* AddonModWorkshopPhase.PHASE_CLOSED */ && _this3.userId === _this3.currentUserId) {
          const assessments = yield _services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.getSubmissionAssessments(_this3.workshopId, _this3.submissionId, {
            cmId: _this3.module.id
          });
          _this3.submissionInfo.reviewedby = assessments.map(assessment => _this3.parseAssessment(assessment));
        }
        if (_this3.canAddFeedback || _this3.workshop.phase === 50 /* AddonModWorkshopPhase.PHASE_CLOSED */) {
          _this3.evaluate = {
            published: _this3.submission.published,
            text: _this3.submission.feedbackauthor || ''
          };
        }
        if (_this3.canAddFeedback) {
          if (!_this3.isDestroyed) {
            // Block the workshop.
            _services_sync__WEBPACK_IMPORTED_MODULE_10__.CoreSync.blockOperation(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_WORKSHOP_COMPONENT, _this3.workshopId);
          }
          promises.push(_this3.fillEvaluationsGrades());
        } else if (_this3.workshop.phase === 50 /* AddonModWorkshopPhase.PHASE_CLOSED */ && _this3.submission.gradeoverby && _this3.evaluate && _this3.evaluate.text) {
          promises.push(_features_user_services_user__WEBPACK_IMPORTED_MODULE_6__.CoreUser.getProfile(_this3.submission.gradeoverby, _this3.courseId, true).then(profile => {
            _this3.evaluateByProfile = profile;
            return;
          }));
        }
        if (_this3.assessment && !_this3.access.assessingallowed && _this3.assessment.feedbackreviewer && _this3.assessment.gradinggradeoverby) {
          promises.push(_features_user_services_user__WEBPACK_IMPORTED_MODULE_6__.CoreUser.getProfile(_this3.assessment.gradinggradeoverby, _this3.courseId, true).then(profile => {
            _this3.evaluateGradingByProfile = profile;
            return;
          }));
        }
        yield Promise.all(promises);
        const submissionsActions = yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_18__.AddonModWorkshopOffline.getSubmissions(_this3.workshopId);
        _this3.submission = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.applyOfflineData(_this3.submission, submissionsActions);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.course.errorgetmodule')
        });
      } finally {
        _this3.loaded = true;
      }
    })();
  }
  /**
   * Fill evaluation grade info.
   */
  fillEvaluationsGrades() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const defaultGrade = _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.mod_workshop.notoverridden');
      _this4.evaluationGrades = yield _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_5__.CoreGradesHelper.makeGradesMenu(_this4.workshop.grade || 0, undefined, defaultGrade, -1);
      if (!_this4.evaluate) {
        // Should not happen.
        return;
      }
      _this4.evaluate.grade = {
        label: _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_5__.CoreGradesHelper.getGradeLabelFromValue(_this4.evaluationGrades, _this4.submissionInfo.gradeover) || defaultGrade,
        value: _this4.submissionInfo.gradeover || -1
      };
      try {
        const offlineSubmission = yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_18__.AddonModWorkshopOffline.getEvaluateSubmission(_this4.workshopId, _this4.submissionId);
        _this4.hasOffline = true;
        _this4.evaluate.published = offlineSubmission.published;
        _this4.evaluate.text = offlineSubmission.feedbacktext;
        _this4.evaluate.grade = {
          label: _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_5__.CoreGradesHelper.getGradeLabelFromValue(_this4.evaluationGrades, parseInt(offlineSubmission.gradeover, 10)) || defaultGrade,
          value: offlineSubmission.gradeover || -1
        };
      } catch {
        // Ignore errors.
        _this4.hasOffline = false;
        yield _this4.loadFeedbackToEdit();
      } finally {
        _this4.originalEvaluation.published = _this4.evaluate.published;
        _this4.originalEvaluation.text = _this4.evaluate.text;
        _this4.originalEvaluation.grade = _this4.evaluate.grade.value;
        _this4.feedbackForm.controls['published'].setValue(_this4.evaluate.published);
        _this4.feedbackForm.controls['grade'].setValue(_this4.evaluate.grade.value);
        _this4.feedbackForm.controls['text'].setValue(_this4.evaluate.text);
      }
    })();
  }
  /**
   * Load submission feedback to edit it (for teachers).
   */
  loadFeedbackToEdit() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.workshop || !_this5.evaluate) {
        return;
      }
      try {
        // Retrieve the unfiltered evaluate text to edit it.
        const submission = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.getSubmissionById(_this5.workshopId, _this5.submissionId, {
          cmId: _this5.module.id,
          filter: false,
          readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
        });
        _this5.evaluate.text = submission.feedbackauthor || '';
        _this5.loadFeedbackToEditErrorMessage = undefined;
      } catch (error) {
        _this5.loadFeedbackToEditErrorMessage = !_services_network__WEBPACK_IMPORTED_MODULE_28__.CoreNetwork.isOnline() ? _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.notavailableoffline') : _services_error_helper__WEBPACK_IMPORTED_MODULE_29__.CoreErrorHelper.getErrorMessageFromError(error) || _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.networkerrormsg');
      }
    })();
  }
  /**
   * Parse assessment to be shown.
   *
   * @param assessment Original assessment.
   * @returns Parsed assessment.
   */
  parseAssessment(assessment) {
    assessment = _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.realGradeValue(this.workshop, assessment);
    if (this.currentUserId == assessment.reviewerid) {
      this.ownAssessment = assessment;
      assessment.ownAssessment = true;
    }
    return assessment;
  }
  /**
   * Force leaving the page, without checking for changes.
   */
  forceLeavePage() {
    this.forceLeave = true;
    _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.back();
  }
  /**
   * Check if data has changed.
   *
   * @returns True if changed, false otherwise.
   */
  hasEvaluationChanged() {
    if (!this.loaded || !this.access.canoverridegrades) {
      return false;
    }
    const inputData = this.feedbackForm.value;
    if (this.originalEvaluation.published !== inputData.published) {
      return true;
    }
    if ((this.originalEvaluation.text ?? '') !== (inputData.text ?? '')) {
      return true;
    }
    if (this.originalEvaluation.grade !== inputData.grade) {
      return true;
    }
    return false;
  }
  /**
   * Convenience function to refresh all the data.
   *
   * @returns Resolved when done.
   */
  refreshAllData() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.invalidateSubmissionData(_this6.workshopId, _this6.submissionId));
      promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.invalidateSubmissionsData(_this6.workshopId));
      promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.invalidateSubmissionAssesmentsData(_this6.workshopId, _this6.submissionId));
      if (_this6.assessmentId) {
        promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.invalidateAssessmentFormData(_this6.workshopId, _this6.assessmentId));
        promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.invalidateAssessmentData(_this6.workshopId, _this6.assessmentId));
      }
      if (_this6.assessmentUserId) {
        promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.invalidateReviewerAssesmentsData(_this6.workshopId, _this6.assessmentId));
      }
      try {
        yield Promise.all(promises);
      } finally {
        _static_events__WEBPACK_IMPORTED_MODULE_13__.CoreEvents.trigger(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_WORKSHOP_ASSESSMENT_INVALIDATED, null, _this6.siteId);
        yield _this6.fetchSubmissionData();
        _this6.logView();
      }
    })();
  }
  /**
   * Pull to refresh.
   *
   * @param refresher Refresher.
   */
  refreshSubmission(refresher) {
    if (this.loaded) {
      this.refreshAllData().finally(() => {
        refresher?.complete();
      });
    }
  }
  /**
   * Save the assessment.
   */
  saveAssessment() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const assessmentStrategy = _this7.assessmentStrategy();
      const assessmentHasChanged = yield assessmentStrategy?.hasDataChanged();
      if (assessmentHasChanged) {
        try {
          yield assessmentStrategy?.saveAssessment();
          _this7.forceLeavePage();
        } catch {
          // Error, stay on the page.
        }
      } else {
        // Nothing to save, just go back.
        _this7.forceLeavePage();
      }
    })();
  }
  /**
   * Save the submission evaluation.
   */
  saveEvaluation() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Check if data has changed.
      if (_this8.hasEvaluationChanged()) {
        yield _this8.sendEvaluation();
        _this8.forceLeavePage();
      } else {
        // Nothing to save, just go back.
        _this8.forceLeavePage();
      }
    })();
  }
  /**
   * Sends the evaluation to be saved on the server.
   *
   * @returns Resolved when done.
   */
  sendEvaluation() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_22__.CoreLoadings.show('core.sending', true);
      const inputData = _this9.feedbackForm.value;
      inputData.grade = Number(inputData.grade) >= 0 ? inputData.grade : '';
      // Add some HTML to the message if needed.
      inputData.text = _static_text__WEBPACK_IMPORTED_MODULE_11__.CoreText.formatHtmlLines(inputData.text);
      // Try to send it to server.
      try {
        const result = yield _services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.evaluateSubmission(_this9.workshopId, _this9.submissionId, _this9.courseId, inputData.text, inputData.published, String(inputData.grade));
        _static_form__WEBPACK_IMPORTED_MODULE_14__.CoreForms.triggerFormSubmittedEvent(_this9.formElement(), !!result, _this9.siteId);
        yield _services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.invalidateSubmissionData(_this9.workshopId, _this9.submissionId).finally(() => {
          const data = {
            workshopId: _this9.workshopId,
            submissionId: _this9.submissionId
          };
          _static_events__WEBPACK_IMPORTED_MODULE_13__.CoreEvents.trigger(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_WORKSHOP_SUBMISSION_CHANGED, data, _this9.siteId);
        });
      } catch (message) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(message, {
          default: 'Cannot save submission evaluation'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Perform the submission delete action.
   */
  deleteSubmission() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.mod_workshop.submissiondeleteconfirm'));
      } catch {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_22__.CoreLoadings.show('core.deleting', true);
      let success = false;
      try {
        yield _services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.deleteSubmission(_this0.workshopId, _this0.submissionId, _this0.courseId);
        success = true;
        yield _services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.invalidateSubmissionData(_this0.workshopId, _this0.submissionId);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error, {
          default: 'Cannot delete submission'
        });
      } finally {
        modal.dismiss();
        if (success) {
          const data = {
            workshopId: _this0.workshopId,
            submissionId: _this0.submissionId
          };
          _static_events__WEBPACK_IMPORTED_MODULE_13__.CoreEvents.trigger(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_WORKSHOP_SUBMISSION_CHANGED, data, _this0.siteId);
          _this0.forceLeavePage();
        }
      }
    })();
  }
  /**
   * Undo the submission delete action.
   *
   * @returns Resolved when done.
   */
  undoDeleteSubmission() {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_18__.AddonModWorkshopOffline.deleteSubmissionAction(_this1.workshopId, "delete" /* AddonModWorkshopAction.DELETE */).finally(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        const data = {
          workshopId: _this1.workshopId,
          submissionId: _this1.submissionId
        };
        _static_events__WEBPACK_IMPORTED_MODULE_13__.CoreEvents.trigger(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_WORKSHOP_SUBMISSION_CHANGED, data, _this1.siteId);
        yield _this1.refreshAllData();
      }));
    })();
  }
  /**
   * Log submission viewed.
   */
  performLogView() {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.logViewSubmission(_this10.submissionId, _this10.workshopId);
        _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__.CoreCourse.checkModuleCompletion(_this10.courseId, _this10.module.completiondata);
      } catch {
        // Ignore errors.
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_19__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_19__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'mod_workshop_view_submission',
        name: _this10.workshop.name,
        data: {
          id: _this10.workshop.id,
          submissionid: _this10.submissionId,
          category: 'workshop'
        },
        url: `/mod/workshop/submission.php?cmid=${_this10.module.id}&id=${_this10.submissionId}`
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    this.syncObserver?.off();
    this.obsAssessmentSaved?.off();
    // Restore original back functions.
    _services_sync__WEBPACK_IMPORTED_MODULE_10__.CoreSync.unblockOperation(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_WORKSHOP_COMPONENT, this.workshopId);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWorkshopSubmissionPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWorkshopSubmissionPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵdefineComponent"]({
    type: AddonModWorkshopSubmissionPage,
    selectors: [["page-addon-mod-workshop-submission-page"]],
    viewQuery: function AddonModWorkshopSubmissionPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵviewQuerySignal"](ctx.assessmentStrategy, _components_assessment_strategy_assessment_strategy__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshopAssessmentStrategyComponent, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵqueryAdvance"](2);
      }
    },
    decls: 21,
    vars: 16,
    consts: [["feedbackFormEl", ""], ["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end", 3, "hidden"], ["fill", "clear"], [1, "limited-width"], ["slot", "fixed", 3, "disabled"], [3, "hideUntil"], ["fill", "clear", 3, "click"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "submission", "courseId", "module", "workshop", "access", "submissionPage"], [1, "ion-text-wrap"], ["expand", "block"], ["expand", "block", "color", "danger"], ["expand", "block", "fill", "outline", "color", "danger"], ["expand", "block", 3, "click"], ["name", "fas-pen", "slot", "start", "aria-hidden", "true"], ["expand", "block", "color", "danger", 3, "click"], ["name", "fas-trash", "slot", "start", "aria-hidden", "true"], ["expand", "block", "fill", "outline", "color", "danger", 3, "click"], ["name", "fas-rotate-left", "slot", "start", "aria-hidden", "true"], ["slot", "start", 3, "user", "courseId"], [3, "submission", "assessment", "courseId", "access", "module", "workshop"], [4, "ngFor", "ngForOf"], [3, "submission", "assessment", "courseId", "module", "workshop", "access", 4, "ngFor", "ngForOf"], [3, "submission", "assessment", "courseId", "module", "workshop", "access"], [3, "formGroup"], ["type", "warning", 3, "message"], ["labelPlacement", "stacked", "formControlName", "grade", "interface", "action-sheet", 3, "cancelText", "interfaceOptions", "label"], [3, "value", 4, "ngFor", "ngForOf"], ["position", "stacked"], ["name", "text", "contextLevel", "module", "elementId", "feedbackauthor_editor", 3, "control", "autoSave", "contextInstanceId", "draftExtraParams"], ["formControlName", "published"], [1, "item-heading"], [3, "value"], [3, "workshop", "access", "assessmentId", "userId", "strategy", "edit"]],
    template: function AddonModWorkshopSubmissionPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](7, AddonModWorkshopSubmissionPage_Conditional_7_Template, 1, 3, "core-format-text", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](8, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](9, AddonModWorkshopSubmissionPage_Conditional_9_Template, 3, 3, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](10, AddonModWorkshopSubmissionPage_Conditional_10_Template, 3, 3, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](11, "ion-content", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](12, AddonModWorkshopSubmissionPage_Conditional_12_Template, 3, 5, "ion-refresher", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementStart"](13, "core-loading", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](14, AddonModWorkshopSubmissionPage_Conditional_14_Template, 3, 7, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](15, AddonModWorkshopSubmissionPage_Conditional_15_Template, 6, 5, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](16, AddonModWorkshopSubmissionPage_Conditional_16_Template, 7, 9, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](17, AddonModWorkshopSubmissionPage_Conditional_17_Template, 7, 4, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](18, AddonModWorkshopSubmissionPage_Conditional_18_Template, 7, 4, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](19, AddonModWorkshopSubmissionPage_Conditional_19_Template, 2, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditionalCreate"](20, AddonModWorkshopSubmissionPage_Conditional_20_Template, 2, 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵpipeBind1"](4, 14, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.title ? 7 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("hidden", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.assessmentId && ctx.access.assessingallowed ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.canAddFeedback && !ctx.loadFeedbackToEditErrorMessage ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](!(ctx.assessmentId && ctx.access.assessingallowed || ctx.canAddFeedback) ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.submission ? 14 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](!ctx.canAddFeedback && (ctx.evaluate == null ? null : ctx.evaluate.text) ? 15 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.ownAssessment && !ctx.assessment ? 16 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.submissionInfo && ctx.submissionInfo.reviewedby && ctx.submissionInfo.reviewedby.length && !ctx.assessment ? 17 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.submissionInfo && ctx.submissionInfo.reviewerof && ctx.submissionInfo.reviewerof.length && !ctx.assessment ? 18 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.canAddFeedback && ctx.submission ? 19 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_30__["ɵɵconditional"](ctx.assessmentId ? 20 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_27__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_31__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonBackButton, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_32__.CoreAlertCardComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_33__.CoreLoadingComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_34__.CoreUserAvatarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_35__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_36__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_37__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_38__.CoreUpdateNonReactiveAttributesDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_24__.CoreEditorRichTextEditorComponent, _components_assessment_assessment__WEBPACK_IMPORTED_MODULE_25__.AddonModWorkshopAssessmentComponent, _components_assessment_strategy_assessment_strategy__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshopAssessmentStrategyComponent, _components_submission_submission__WEBPACK_IMPORTED_MODULE_26__.AddonModWorkshopSubmissionComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_39__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_pages_submission_submission_ts.js.map