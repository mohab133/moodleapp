"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_workshop_components_assessment-strategy_assessment-strategy_ts"],{

/***/ 45157
/*!***************************************************************************************!*\
  !*** ./src/addons/mod/workshop/components/assessment-strategy/assessment-strategy.ts ***!
  \***************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopAssessmentStrategyComponent: () => (/* binding */ AddonModWorkshopAssessmentStrategyComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader */ 16082);
/* harmony import */ var _services_file__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/file */ 45507);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _services_file_session__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/file-session */ 24942);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _services_assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/assessment-strategy-delegate */ 65964);
/* harmony import */ var _services_workshop__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/workshop */ 67193);
/* harmony import */ var _services_workshop_helper__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../services/workshop-helper */ 80178);
/* harmony import */ var _services_workshop_offline__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../services/workshop-offline */ 26327);
/* harmony import */ var _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @addons/mod/workshop/constants */ 81552);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/components/attachments/attachments */ 95638);
/* harmony import */ var _core_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _core_components_files_files__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/components/files/files */ 31498);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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







































const _c0 = ["assessmentForm"];
const _c1 = a0 => ({
  $a: a0
});
const _c2 = a0 => ({
  asid: a0
});
const _c3 = a0 => ({
  header: a0
});
function AddonModWorkshopAssessmentStrategyComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](0, "core-dynamic-component", 4);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("component", ctx_r0.componentClass)("data", ctx_r0.data);
  }
}
function AddonModWorkshopAssessmentStrategyComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](0, "core-alert-card", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind2"](1, 1, "addon.mod_workshop.assessmentstrategynotsupported", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpureFunction1"](4, _c1, ctx_r0.strategy)));
  }
}
function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](0, "core-input-errors", 11);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("errorText", ctx_r0.data.fieldErrors["feedbackauthor"]);
  }
}
function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](0, "core-attachments", 12);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("files", ctx_r0.data.assessment == null ? null : ctx_r0.data.assessment.feedbackattachmentfiles)("maxSize", ctx_r0.workshop.overallfeedbackmaxbytes)("maxSubmissions", ctx_r0.workshop.overallfeedbackfiles)("component", ctx_r0.component)("componentId", ctx_r0.componentId)("allowOffline", true)("courseId", ctx_r0.workshop.course);
  }
}
function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Conditional_8_ion_select_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-select-option", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const w_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("value", w_r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](w_r4);
  }
}
function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item")(1, "ion-select", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtwoWayListener"]("ngModelChange", function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Conditional_8_Template_ion_select_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtwoWayBindingSet"](ctx_r0.weight, $event) || (ctx_r0.weight = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](4, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtemplate"](7, AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Conditional_8_ion_select_option_7_Template, 2, 2, "ion-select-option", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.weight);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](2, 6, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpureFunction1"](12, _c3, _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](3, 8, "addon.mod_workshop.assessmentweight")));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](6, 10, "addon.mod_workshop.assessmentweight"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ngForOf", ctx_r0.weights);
  }
}
function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item")(1, "ion-label", 8)(2, "span", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](5, "core-rich-text-editor", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵlistener"]("contentChanged", function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Template_core_rich_text_editor_contentChanged_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r0.onFeedbackChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](6, AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Conditional_6_Template, 1, 1, "core-input-errors", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](7, AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Conditional_7_Template, 1, 7, "core-attachments", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](8, AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Conditional_8_Template, 8, 14, "ion-item");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("core-mark-required", ctx_r0.overallFeedkbackRequired);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](4, 11, "addon.mod_workshop.feedbackauthor"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("control", ctx_r0.feedbackControl)("component", ctx_r0.component)("componentId", ctx_r0.workshop.coursemodule)("autoSave", true)("contextInstanceId", ctx_r0.workshop.coursemodule)("draftExtraParams", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpureFunction1"](13, _c2, ctx_r0.assessmentId));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r0.overallFeedkbackRequired && ctx_r0.data.fieldErrors && ctx_r0.data.fieldErrors["feedbackauthor"] ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r0.workshop.overallfeedbackfiles ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r0.access && ctx_r0.access.canallocate ? 8 : -1);
  }
}
function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 6)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](2, "core-format-text", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.data.assessment == null ? null : ctx_r0.data.assessment.feedbackauthor)("contextInstanceId", ctx_r0.workshop.coursemodule)("courseId", ctx_r0.workshop.course);
  }
}
function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item")(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](2, "core-files", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("files", ctx_r0.data.assessment == null ? null : ctx_r0.data.assessment.feedbackattachmentfiles)("component", ctx_r0.component)("componentId", ctx_r0.componentId);
  }
}
function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](0, AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_7_Conditional_0_Template, 3, 5, "ion-item", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](1, AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_7_Conditional_1_Template, 3, 3, "ion-item");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"]((ctx_r0.data.assessment == null ? null : ctx_r0.data.assessment.feedbackauthor) ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r0.workshop.overallfeedbackfiles && (ctx_r0.data.assessment == null ? null : ctx_r0.data.assessment.feedbackattachmentfiles == null ? null : ctx_r0.data.assessment.feedbackattachmentfiles.length) ? 1 : -1);
  }
}
function AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 6)(2, "ion-label")(3, "h3", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](6, AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_6_Template, 9, 15)(7, AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Conditional_7_Template, 2, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](5, 2, "addon.mod_workshop.overallfeedback"));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r0.edit ? 6 : 7);
  }
}
/**
 * Component that displays workshop assessment strategy form.
 */
class AddonModWorkshopAssessmentStrategyComponent {
  constructor() {
    this.edit = false;
    this.formElement = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required('assessmentForm');
    this.data = {
      workshopId: 0,
      assessment: undefined,
      edit: false,
      selectedValues: [],
      fieldErrors: {},
      strategy: '',
      moduleId: 0,
      courseId: undefined
    };
    this.assessmentStrategyLoaded = false;
    this.notSupported = false;
    this.feedbackText = '';
    this.feedbackControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormControl(null);
    this.overallFeedkback = false;
    this.overallFeedkbackRequired = false;
    this.component = _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WORKSHOP_COMPONENT;
    this.weights = [];
    this.hasOffline = false;
    this.originalData = {
      text: '',
      files: [],
      weight: 1,
      selectedValues: []
    };
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.assessmentId || !_this.strategy) {
        _this.assessmentStrategyLoaded = true;
        return;
      }
      _this.data.workshopId = _this.workshop.id;
      _this.data.edit = _this.edit;
      _this.data.strategy = _this.strategy;
      _this.data.moduleId = _this.workshop.coursemodule;
      _this.data.courseId = _this.workshop.course;
      _this.componentClass = yield _services_assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_14__.AddonWorkshopAssessmentStrategyDelegate.getComponentForPlugin(_this.strategy);
      if (_this.componentClass) {
        _this.overallFeedkback = _this.workshop.overallfeedbackmode != 0 /* AddonModWorkshopOverallFeedbackMode.DISABLED */;
        _this.overallFeedkbackRequired = _this.workshop.overallfeedbackmode == 2 /* AddonModWorkshopOverallFeedbackMode.ENABLED_REQUIRED */;
        _this.componentId = _this.workshop.coursemodule;
        // Load Weights selector.
        if (_this.edit && _this.access.canallocate) {
          _this.weights = [];
          for (let i = 16; i >= 0; i--) {
            _this.weights[i] = i;
          }
        }
        // Check if rich text editor is enabled.
        if (_this.edit) {
          // Block the workshop.
          _services_sync__WEBPACK_IMPORTED_MODULE_9__.CoreSync.blockOperation(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WORKSHOP_COMPONENT, _this.workshop.id);
        }
        try {
          yield _this.load();
          _this.obsInvalidated = _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.on(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WORKSHOP_ASSESSMENT_INVALIDATED, () => _this.load(), _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteId());
        } catch (error) {
          _this.componentClass = undefined;
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_24__.CoreAlerts.showError(error, {
            default: 'Error loading assessment.'
          });
        } finally {
          _this.assessmentStrategyLoaded = true;
        }
      } else {
        // Helper data and fallback.
        _this.notSupported = !_services_assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_14__.AddonWorkshopAssessmentStrategyDelegate.isPluginSupported(_this.strategy);
        _this.assessmentStrategyLoaded = true;
      }
    })();
  }
  /**
   * Convenience function to load the assessment data.
   */
  load() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.data.assessment = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshopHelper.getReviewerAssessmentById(_this2.workshop.id, _this2.assessmentId, {
        userId: _this2.userId,
        cmId: _this2.workshop.coursemodule,
        filter: _this2.edit ? false : undefined,
        readingStrategy: _this2.edit ? 3 /* CoreSitesReadingStrategy.PREFER_NETWORK */ : undefined
      });
      if (!_this2.data.assessment.form) {
        return;
      }
      if (_this2.edit) {
        try {
          const offlineAssessment = yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopOffline.getAssessment(_this2.workshop.id, _this2.assessmentId);
          const offlineData = offlineAssessment.inputdata;
          _this2.hasOffline = true;
          _this2.data.assessment.feedbackauthor = offlineData.feedbackauthor;
          if (_this2.access.canallocate) {
            _this2.data.assessment.weight = offlineData.weight;
          }
          // Override assessment plugins values.
          _this2.data.assessment.form.current = _services_workshop__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshop.parseFields(_static_object__WEBPACK_IMPORTED_MODULE_23__.CoreObject.toArrayOfObjects(offlineData, 'name', 'value'));
          // Override offline files.
          if (offlineData) {
            _this2.data.assessment.feedbackattachmentfiles = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshopHelper.getAssessmentFilesFromOfflineFilesObject(offlineData.feedbackauthorattachmentsid, _this2.workshop.id, _this2.assessmentId);
          }
        } catch {
          _this2.hasOffline = false;
          // Ignore errors.
        } finally {
          _this2.feedbackText = _services_file_helper__WEBPACK_IMPORTED_MODULE_6__.CoreFileHelper.replacePluginfileUrls(_this2.data.assessment.feedbackauthor, _this2.data.assessment.feedbackcontentfiles);
          _this2.feedbackControl.setValue(_this2.feedbackText);
          _this2.originalData.text = _this2.data.assessment.feedbackauthor;
          if (_this2.access.canallocate) {
            _this2.originalData.weight = _this2.data.assessment.weight;
          }
          _this2.originalData.files = [];
          _this2.data.assessment.feedbackattachmentfiles.forEach(file => {
            let filename = _services_file__WEBPACK_IMPORTED_MODULE_5__.CoreFile.getFileName(file);
            if (!filename) {
              // We don't have filename, extract it from the path.
              filename = _services_file_helper__WEBPACK_IMPORTED_MODULE_6__.CoreFileHelper.getFilenameFromPath(file) || '';
            }
            _this2.originalData.files.push({
              filename,
              fileurl: '' // No needed to compare.
            });
          });
        }
      }
      try {
        _this2.data.selectedValues = yield _services_assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_14__.AddonWorkshopAssessmentStrategyDelegate.getOriginalValues(_this2.strategy, _this2.data.assessment.form, _this2.workshop.id);
      } finally {
        _this2.originalData.selectedValues = _static_utils__WEBPACK_IMPORTED_MODULE_10__.CoreUtils.clone(_this2.data.selectedValues);
        if (_this2.edit) {
          _services_file_session__WEBPACK_IMPORTED_MODULE_7__.CoreFileSession.setFiles(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WORKSHOP_COMPONENT, `${_this2.workshop.id}_${_this2.assessmentId}`, _this2.data.assessment.feedbackattachmentfiles);
          if (_this2.access.canallocate) {
            _this2.weight = _this2.data.assessment.weight;
          }
        }
      }
    })();
  }
  /**
   * Check if data has changed.
   *
   * @returns True if data has changed.
   */
  hasDataChanged() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.assessmentStrategyLoaded || !_this3.workshop.strategy || !_this3.edit) {
        return false;
      }
      // Compare feedback text.
      const text = _services_file_helper__WEBPACK_IMPORTED_MODULE_6__.CoreFileHelper.restorePluginfileUrls(_this3.feedbackText, _this3.data.assessment?.feedbackcontentfiles || []);
      if (_this3.originalData.text != text) {
        return true;
      }
      if (_this3.access.canallocate && _this3.originalData.weight != _this3.weight) {
        return true;
      }
      // Compare feedback files.
      const files = _services_file_session__WEBPACK_IMPORTED_MODULE_7__.CoreFileSession.getFiles(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WORKSHOP_COMPONENT, `${_this3.workshop.id}_${_this3.assessmentId}`) || [];
      if (_features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_4__.CoreFileUploader.areFileListDifferent(files, _this3.originalData.files)) {
        return true;
      }
      return yield _services_assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_14__.AddonWorkshopAssessmentStrategyDelegate.hasDataChanged(_this3.workshop.strategy, _this3.originalData.selectedValues, _this3.data.selectedValues);
    })();
  }
  /**
   * Save the assessment.
   *
   * @returns Promise resolved when done, rejected if assessment could not be saved.
   */
  saveAssessment() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.data.assessment?.form) {
        return;
      }
      const files = _services_file_session__WEBPACK_IMPORTED_MODULE_7__.CoreFileSession.getFiles(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WORKSHOP_COMPONENT, `${_this4.workshop.id}_${_this4.assessmentId}`) || [];
      let saveOffline = false;
      let allowOffline = !files.length;
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_20__.CoreLoadings.show('core.sending', true);
      _this4.data.fieldErrors = {};
      try {
        let attachmentsId;
        try {
          // Upload attachments first if any.
          attachmentsId = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshopHelper.uploadOrStoreAssessmentFiles(_this4.workshop.id, _this4.assessmentId, files, saveOffline);
        } catch (error) {
          if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_22__.CoreWSError.isWebServiceError(error)) {
            throw error;
          }
          // Cannot upload them in online, save them in offline.
          saveOffline = true;
          allowOffline = true;
          attachmentsId = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshopHelper.uploadOrStoreAssessmentFiles(_this4.workshop.id, _this4.assessmentId, files, saveOffline);
        }
        const text = _services_file_helper__WEBPACK_IMPORTED_MODULE_6__.CoreFileHelper.restorePluginfileUrls(_this4.feedbackText, _this4.data.assessment?.feedbackcontentfiles || []);
        let assessmentData;
        try {
          assessmentData = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshopHelper.prepareAssessmentData(_this4.workshop, _this4.data.selectedValues, text, _this4.data.assessment.form, attachmentsId);
        } catch (errors) {
          _this4.data.fieldErrors = errors;
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_3__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.errorinvalidform'));
        }
        let gradeUpdated = false;
        if (saveOffline) {
          // Save assessment in offline.
          yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopOffline.saveAssessment(_this4.workshop.id, _this4.assessmentId, _this4.workshop.course, assessmentData);
        } else {
          // Try to send it to server.
          // Don't allow offline if there are attachments since they were uploaded fine.
          gradeUpdated = yield _services_workshop__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshop.updateAssessment(_this4.workshop.id, _this4.assessmentId, _this4.workshop.course, assessmentData, undefined, allowOffline);
        }
        _static_form__WEBPACK_IMPORTED_MODULE_13__.CoreForms.triggerFormSubmittedEvent(_this4.formElement(), !!gradeUpdated, _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteId());
        const promises = [];
        // If sent to the server, invalidate and clean.
        if (gradeUpdated) {
          promises.push(_services_workshop_helper__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshopHelper.deleteAssessmentStoredFiles(_this4.workshop.id, _this4.assessmentId));
          promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshop.invalidateAssessmentFormData(_this4.workshop.id, _this4.assessmentId));
          promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshop.invalidateAssessmentData(_this4.workshop.id, _this4.assessmentId));
        }
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_21__.CorePromiseUtils.ignoreErrors(Promise.all(promises));
        _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.trigger(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WORKSHOP_ASSESSMENT_SAVED, {
          workshopId: _this4.workshop.id,
          assessmentId: _this4.assessmentId,
          userId: _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteUserId()
        }, _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteId());
        if (files) {
          // Delete the local files from the tmp folder.
          _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_4__.CoreFileUploader.clearTmpFiles(files);
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_24__.CoreAlerts.showError(error, {
          default: 'Error saving assessment.'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Feedback text changed.
   *
   * @param text The new text.
   */
  onFeedbackChange(text) {
    this.feedbackText = text ?? '';
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.obsInvalidated?.off();
    if (this.data.assessment?.feedbackattachmentfiles) {
      // Delete the local files from the tmp folder.
      _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_4__.CoreFileUploader.clearTmpFiles(this.data.assessment.feedbackattachmentfiles);
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWorkshopAssessmentStrategyComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWorkshopAssessmentStrategyComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵdefineComponent"]({
    type: AddonModWorkshopAssessmentStrategyComponent,
    selectors: [["addon-mod-workshop-assessment-strategy"]],
    viewQuery: function AddonModWorkshopAssessmentStrategyComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      workshop: "workshop",
      access: "access",
      assessmentId: "assessmentId",
      userId: "userId",
      strategy: "strategy",
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_19__.toBoolean]
    },
    decls: 9,
    vars: 7,
    consts: [["assessmentForm", ""], [1, "ion-padding"], ["name", "mma-mod_workshop-assessment-form"], [3, "hideUntil"], [3, "component", "data"], ["type", "info", 3, "message"], [1, "ion-text-wrap"], [1, "item-heading"], ["position", "stacked"], [3, "core-mark-required"], ["contextLevel", "module", "elementId", "feedbackauthor_editor", 3, "contentChanged", "control", "component", "componentId", "autoSave", "contextInstanceId", "draftExtraParams"], [3, "errorText"], [3, "files", "maxSize", "maxSubmissions", "component", "componentId", "allowOffline", "courseId"], ["labelPlacement", "stacked", "interface", "action-sheet", "name", "weight", 3, "ngModelChange", "ngModel", "cancelText", "interfaceOptions"], ["slot", "label", 3, "core-mark-required"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId"], [3, "files", "component", "componentId"]],
    template: function AddonModWorkshopAssessmentStrategyComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "h2", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](3, "form", 2, 0)(5, "core-loading", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](6, AddonModWorkshopAssessmentStrategyComponent_Conditional_6_Template, 1, 2, "core-dynamic-component", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](7, AddonModWorkshopAssessmentStrategyComponent_Conditional_7_Template, 2, 6, "core-alert-card", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](8, AddonModWorkshopAssessmentStrategyComponent_Conditional_8_Template, 8, 4, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](2, 5, "addon.mod_workshop.assessmentform"));
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("hideUntil", ctx.assessmentStrategyLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx.componentClass && ctx.assessmentStrategyLoaded ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx.notSupported ? 7 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx.assessmentStrategyLoaded && ctx.overallFeedkback && (ctx.edit || (ctx.data.assessment == null ? null : ctx.data.assessment.feedbackauthor) || (ctx.data.assessment == null ? null : ctx.data.assessment.feedbackattachmentfiles == null ? null : ctx.data.assessment.feedbackattachmentfiles.length)) ? 8 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_26__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_29__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_30__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_30__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_30__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_30__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_30__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_30__.SelectValueAccessor, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_31__.CoreAlertCardComponent, _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_32__.CoreAttachmentsComponent, _core_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_33__.CoreDynamicComponent, _core_components_files_files__WEBPACK_IMPORTED_MODULE_34__.CoreFilesComponent, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_35__.CoreInputErrorsComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_36__.CoreLoadingComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_37__.CoreMarkRequiredComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_38__.CoreFormatTextDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_25__.CoreEditorRichTextEditorComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_39__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_workshop_components_assessment-strategy_assessment-strategy_ts.js.map