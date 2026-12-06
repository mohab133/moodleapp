"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_qtype_essay_component_essay_ts"],{

/***/ 43999
/*!***************************************************!*\
  !*** ./src/addons/qtype/essay/component/essay.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonQtypeEssayComponent: () => (/* binding */ AddonQtypeEssayComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/question/classes/base-question-component */ 1762);
/* harmony import */ var _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/question/services/question-helper */ 69319);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _services_file_session__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/file-session */ 24942);
/* harmony import */ var _features_question_services_question__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/question/services/question */ 54090);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../core/components/attachments/attachments */ 95638);
/* harmony import */ var _core_components_files_files__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../core/components/files/files */ 31498);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
















function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "input", 2);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("name", ctx_r0.question.formatInput.name)("value", ctx_r0.question.formatInput.value);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "input", 2);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("name", ctx_r0.question.answerDraftIdInput.name)("value", ctx_r0.question.answerDraftIdInput.value);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "ion-textarea", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("core-monospaced", ctx_r0.question.isMonospaced);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 7, "core.question.answer")))("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 9, "core.question.answer"))("ngModel", ctx_r0.question.textarea.text);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("name", ctx_r0.question.textarea.name);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "core-rich-text-editor", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 8, "core.question.answer")))("control", ctx_r0.formControl)("name", ctx_r0.question.textarea.name)("component", ctx_r0.component)("componentId", ctx_r0.componentId)("autoSave", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 10, "core.question.answer"));
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](1, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_0_Conditional_1_Template, 1, 2, "input", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](2, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_0_Conditional_2_Template, 1, 2, "input", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](3, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_0_Conditional_3_Template, 3, 11, "ion-textarea", 3)(4, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_0_Conditional_4_Template, 3, 12, "core-rich-text-editor", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.question.formatInput ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.question.answerDraftIdInput ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.question.isPlainText ? 3 : 4);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 6)(1, "ion-label", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "ion-item", 0)(5, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](6, "core-format-text", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 7, "core.question.errorembeddedfilesnotsupportedinsite"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.question.textarea.text)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "core-attachments", 8);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("files", ctx_r0.attachments)("component", ctx_r0.component)("componentId", ctx_r0.componentId)("maxSize", ctx_r0.question.attachmentsMaxBytes)("maxSubmissions", ctx_r0.question.attachmentsMaxFiles)("allowOffline", ctx_r0.offlineEnabled)("acceptedTypes", ctx_r0.question.attachmentsAcceptedTypes)("courseId", ctx_r0.courseId);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "input", 2);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("name", ctx_r0.question.attachmentsDraftIdInput.name)("value", ctx_r0.question.attachmentsDraftIdInput.value);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 6)(1, "ion-label", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "core.question.errorattachmentsnotsupportedinsite"), " ");
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_2_Conditional_0_Template, 1, 8, "core-attachments", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](1, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_2_Conditional_1_Template, 1, 2, "input", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](2, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_2_Conditional_2_Template, 4, 3, "ion-item", 6);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.uploadFilesSupported && ctx_r0.question.attachmentsDraftIdInput ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.question.attachmentsDraftIdInput ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](!ctx_r0.uploadFilesSupported ? 2 : -1);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_0_Template, 5, 3, "ion-item")(1, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_1_Template, 7, 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](2, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Conditional_2_Template, 3, 3);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.question.textarea && (!ctx_r0.question.hasDraftFiles || ctx_r0.uploadFilesSupported) ? 0 : ctx_r0.question.textarea ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.question.allowsAttachments ? 2 : -1);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "core-format-text", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("core-monospaced", ctx_r0.question.isMonospaced);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.question.answer)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "core-format-text", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.question.wordCountInfo)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "core-format-text", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.question.answerPlagiarism)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "core-files", 9);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("files", ctx_r0.question.attachments)("component", ctx_r0.component)("componentId", ctx_r0.componentId)("extraHtml", ctx_r0.question.attachmentsPlagiarisms);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, AddonQtypeEssayComponent_Conditional_0_Conditional_5_Conditional_0_Template, 3, 8, "ion-item", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](1, AddonQtypeEssayComponent_Conditional_0_Conditional_5_Conditional_1_Template, 3, 6, "ion-item", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](2, AddonQtypeEssayComponent_Conditional_0_Conditional_5_Conditional_2_Template, 3, 6, "ion-item", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](3, AddonQtypeEssayComponent_Conditional_0_Conditional_5_Conditional_3_Template, 1, 4, "core-files", 9);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.question.answer || ctx_r0.question.answer === "" ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.question.wordCountInfo ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.question.answerPlagiarism ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.question.attachments ? 3 : -1);
  }
}
function AddonQtypeEssayComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-list")(1, "ion-item", 0)(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](3, "core-format-text", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](4, AddonQtypeEssayComponent_Conditional_0_Conditional_4_Template, 3, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](5, AddonQtypeEssayComponent_Conditional_0_Conditional_5_Template, 4, 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.question.text)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](!ctx_r0.review ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.review ? 5 : -1);
  }
}
/**
 * Component to render an essay question.
 */
class AddonQtypeEssayComponent extends _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_3__.CoreQuestionBaseComponent {
  constructor() {
    super(...arguments);
    this.uploadFilesSupported = false;
    this.fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormBuilder);
  }
  /**
   * @inheritdoc
   */
  init() {
    if (!this.question) {
      this.onReadyPromise.resolve();
      return;
    }
    this.uploadFilesSupported = this.question.responsefileareas !== undefined;
    this.initEssayComponent(this.review);
    this.formControl = this.fb.control(this.question?.textarea?.text ?? null);
    if (this.question?.allowsAttachments && this.uploadFilesSupported && !this.review) {
      this.loadAttachments();
    }
    this.onReadyPromise.resolve();
  }
  /**
   * Load attachments.
   *
   * @returns Promise resolved when done.
   */
  loadAttachments() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.question) {
        return;
      }
      if (_this.offlineEnabled && _this.question.localAnswers?.attachments_offline) {
        const attachmentsData = _static_text__WEBPACK_IMPORTED_MODULE_5__.CoreText.parseJSON(_this.question.localAnswers.attachments_offline, {
          online: [],
          offline: 0
        });
        let offlineFiles = [];
        if (attachmentsData.offline) {
          offlineFiles = yield _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_4__.CoreQuestionHelper.getStoredQuestionFiles(_this.question, _this.component || '', _this.componentId || -1);
        }
        _this.attachments = [...attachmentsData.online, ...offlineFiles];
      } else {
        _this.attachments = Array.from(_features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_4__.CoreQuestionHelper.getResponseFileAreaFiles(_this.question, 'attachments'));
      }
      _services_file_session__WEBPACK_IMPORTED_MODULE_6__.CoreFileSession.setFiles(_this.component || '', _features_question_services_question__WEBPACK_IMPORTED_MODULE_7__.CoreQuestion.getQuestionComponentId(_this.question, _this.componentId || -1), _this.attachments);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonQtypeEssayComponent_BaseFactory;
    return function AddonQtypeEssayComponent_Factory(__ngFactoryType__) {
      return (ɵAddonQtypeEssayComponent_BaseFactory || (ɵAddonQtypeEssayComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetInheritedFactory"](AddonQtypeEssayComponent)))(__ngFactoryType__ || AddonQtypeEssayComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: AddonQtypeEssayComponent,
    selectors: [["addon-qtype-essay"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 1,
    consts: [[1, "ion-text-wrap"], [3, "component", "componentId", "text", "contextLevel", "contextInstanceId", "courseId"], ["type", "hidden", 3, "name", "value"], [1, "core-question-textarea", 3, "ariaLabel", "core-monospaced", "placeholder", "ngModel"], [3, "placeholder", "control", "name", "component", "componentId", "autoSave"], [1, "core-question-textarea", 3, "ariaLabel", "placeholder", "ngModel"], [1, "ion-text-wrap", "core-danger-item"], [1, "core-question-warning"], [3, "files", "component", "componentId", "maxSize", "maxSubmissions", "allowOffline", "acceptedTypes", "courseId"], [3, "files", "component", "componentId", "extraHtml"]],
    template: function AddonQtypeEssayComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, AddonQtypeEssayComponent_Conditional_0_Template, 6, 8, "ion-list");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.question && (ctx.question.text || ctx.question.text === "") ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_9__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonTextarea, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.TextValueAccessor, _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_12__.CoreAttachmentsComponent, _core_components_files_files__WEBPACK_IMPORTED_MODULE_13__.CoreFilesComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_14__.CoreFormatTextDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_8__.CoreEditorRichTextEditorComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_qtype_essay_component_essay_ts.js.map