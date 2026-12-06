"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_assign_components_submission_submission_ts"],{

/***/ 29905
/*!*****************************************************************************!*\
  !*** ./src/addons/mod/assign/components/feedback-plugin/feedback-plugin.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignFeedbackPluginComponent: () => (/* binding */ AddonModAssignFeedbackPluginComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../core/components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _services_assign_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/assign-helper */ 20218);
/* harmony import */ var _services_feedback_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/feedback-delegate */ 62007);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants */ 66016);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_file_file__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../../core/components/file/file */ 6128);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_item__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-item */ 35407);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;
















function AddonModAssignFeedbackPluginComponent_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-badge", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.feedbacknotsupported"), " ");
  }
}
function AddonModAssignFeedbackPluginComponent_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "core-format-text", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.assign.cmid)("text", ctx_r0.text)("contextInstanceId", ctx_r0.assign.cmid)("courseId", ctx_r0.assign.course);
  }
}
function AddonModAssignFeedbackPluginComponent_Conditional_2_core_file_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "core-file", 6);
  }
  if (rf & 2) {
    const file_r2 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("file", file_r2)("component", ctx_r0.component)("componentId", ctx_r0.assign.cmid)("alwaysDownload", true);
  }
}
function AddonModAssignFeedbackPluginComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-item", 2)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](4, AddonModAssignFeedbackPluginComponent_Conditional_2_Conditional_4_Template, 3, 3, "ion-badge", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](5, AddonModAssignFeedbackPluginComponent_Conditional_2_Conditional_5_Template, 2, 5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](6, AddonModAssignFeedbackPluginComponent_Conditional_2_core_file_6_Template, 1, 4, "core-file", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r0.plugin.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](ctx_r0.notSupported ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](ctx_r0.text ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r0.files);
  }
}
/**
 * Component that displays an assignment feedback plugin.
 */
class AddonModAssignFeedbackPluginComponent {
  constructor() {
    this.dynamicComponent = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_2__.CoreDynamicComponent);
    this.canEdit = false; // Whether the user can edit.
    this.edit = false; // Whether the user is editing.
    this.markerFeedbacks = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "markerFeedbacks"
    }] : [])); // The marker feedbacks for the plugin.
    // Data to render the plugin if it isn't supported.
    this.component = _constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_ASSIGN_COMPONENT_LEGACY;
    this.text = '';
    this.files = [];
    this.notSupported = false;
    this.pluginLoaded = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.plugin) {
        _this.pluginLoaded = true;
        return;
      }
      const name = _services_feedback_delegate__WEBPACK_IMPORTED_MODULE_4__.AddonModAssignFeedbackDelegate.getPluginName(_this.plugin);
      if (!name) {
        _this.pluginLoaded = true;
        return;
      }
      _this.plugin.name = name;
      // Check if the plugin has defined its own component to render itself.
      _this.pluginComponent = yield _services_feedback_delegate__WEBPACK_IMPORTED_MODULE_4__.AddonModAssignFeedbackDelegate.getComponentForPlugin(_this.plugin);
      if (_this.pluginComponent) {
        // Prepare the data to pass to the component.
        _this.data = {
          assign: _this.assign,
          submission: _this.submission,
          plugin: _this.plugin,
          userId: _this.userId,
          configs: _services_assign_helper__WEBPACK_IMPORTED_MODULE_3__.AddonModAssignHelper.getPluginConfig(_this.assign, 'assignfeedback', _this.plugin.type),
          edit: _this.edit,
          canEdit: _this.canEdit,
          markerFeedbacks: _this.markerFeedbacks()
        };
      } else {
        // Data to render the plugin.
        _this.text = yield _services_assign_helper__WEBPACK_IMPORTED_MODULE_3__.AddonModAssignHelper.getPluginExpandedText(_this.plugin, {
          markerFeedbacks: _this.markerFeedbacks()
        });
        _this.files = _services_assign_helper__WEBPACK_IMPORTED_MODULE_3__.AddonModAssignHelper.getSubmissionPluginAttachmentsWithMultipleMarkers(_this.plugin);
        _this.notSupported = _services_feedback_delegate__WEBPACK_IMPORTED_MODULE_4__.AddonModAssignFeedbackDelegate.isPluginSupported(_this.plugin.type);
        _this.pluginLoaded = true;
      }
    })();
  }
  /**
   * Invalidate the plugin data.
   *
   * @returns Promise resolved when done.
   */
  invalidate() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.dynamicComponent().callComponentMethod('invalidate');
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignFeedbackPluginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignFeedbackPluginComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
    type: AddonModAssignFeedbackPluginComponent,
    selectors: [["addon-mod-assign-feedback-plugin"]],
    viewQuery: function AddonModAssignFeedbackPluginComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuerySignal"](ctx.dynamicComponent, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_2__.CoreDynamicComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      assign: "assign",
      submission: "submission",
      plugin: "plugin",
      userId: "userId",
      canEdit: [2, "canEdit", "canEdit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_6__.toBoolean],
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_6__.toBoolean],
      markerFeedbacks: [1, "markerFeedbacks"]
    },
    decls: 3,
    vars: 4,
    consts: [[3, "component", "data"], [3, "hideUntil"], [1, "ion-text-wrap"], ["color", "primary"], [3, "file", "component", "componentId", "alwaysDownload", 4, "ngFor", "ngForOf"], ["collapsible-item", "", "contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId"], [3, "file", "component", "componentId", "alwaysDownload"]],
    template: function AddonModAssignFeedbackPluginComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "core-dynamic-component", 0)(1, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](2, AddonModAssignFeedbackPluginComponent_Conditional_2_Template, 7, 4, "ion-item", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("component", ctx.pluginComponent)("data", ctx.data);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("hideUntil", ctx.pluginLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](ctx.text.length > 0 || ctx.files.length > 0 ? 2 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_7__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_9__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonLabel, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_2__.CoreDynamicComponent, _core_components_file_file__WEBPACK_IMPORTED_MODULE_11__.CoreFileComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__.CoreLoadingComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_13__.CoreFormatTextDirective, _core_directives_collapsible_item__WEBPACK_IMPORTED_MODULE_14__.CoreCollapsibleItemDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 58841
/*!*********************************************************************************!*\
  !*** ./src/addons/mod/assign/components/submission-plugin/submission-plugin.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignSubmissionPluginComponent: () => (/* binding */ AddonModAssignSubmissionPluginComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../core/components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _services_assign__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/assign */ 5505);
/* harmony import */ var _services_assign_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/assign-helper */ 20218);
/* harmony import */ var _services_submission_delegate__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/submission-delegate */ 95790);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../constants */ 66016);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_file_file__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../core/components/file/file */ 6128);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_item__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-item */ 35407);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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

















function AddonModAssignSubmissionPluginComponent_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-badge", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.submissionnotsupported"), " ");
  }
}
function AddonModAssignSubmissionPluginComponent_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "core-format-text", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.assign.cmid)("text", ctx_r0.text)("contextInstanceId", ctx_r0.assign.cmid)("courseId", ctx_r0.assign.course);
  }
}
function AddonModAssignSubmissionPluginComponent_Conditional_2_core_file_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "core-file", 6);
  }
  if (rf & 2) {
    const file_r2 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("file", file_r2)("component", ctx_r0.component)("componentId", ctx_r0.assign.cmid)("alwaysDownload", true);
  }
}
function AddonModAssignSubmissionPluginComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 2)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](4, AddonModAssignSubmissionPluginComponent_Conditional_2_Conditional_4_Template, 3, 3, "ion-badge", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](5, AddonModAssignSubmissionPluginComponent_Conditional_2_Conditional_5_Template, 2, 5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](6, AddonModAssignSubmissionPluginComponent_Conditional_2_core_file_6_Template, 1, 4, "core-file", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r0.plugin.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.notSupported ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r0.text ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r0.files);
  }
}
/**
 * Component that displays an assignment submission plugin.
 */
class AddonModAssignSubmissionPluginComponent {
  constructor() {
    this.dynamicComponent = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_2__.CoreDynamicComponent);
    this.edit = false; // Whether the user is editing.
    this.allowOffline = false; // Whether to allow offline.
    // Data to render the plugin if it isn't supported.
    this.component = _constants__WEBPACK_IMPORTED_MODULE_6__.ADDON_MOD_ASSIGN_COMPONENT_LEGACY;
    this.text = '';
    this.files = [];
    this.notSupported = false;
    this.pluginLoaded = false;
  }
  /**
   * @inheritdoc
   */
  ngOnChanges(changes) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.plugin) {
        _this.pluginLoaded = true;
        return;
      }
      const name = _services_submission_delegate__WEBPACK_IMPORTED_MODULE_5__.AddonModAssignSubmissionDelegate.getPluginName(_this.plugin);
      if (!name) {
        _this.pluginLoaded = true;
        return;
      }
      _this.plugin.name = name;
      if (changes.plugin || changes.edit) {
        // Check if the plugin has defined its own component to render itself.
        _this.pluginComponent = yield _services_submission_delegate__WEBPACK_IMPORTED_MODULE_5__.AddonModAssignSubmissionDelegate.getComponentForPlugin(_this.plugin, _this.edit);
        _this.pluginLoaded = !_this.pluginComponent;
        if (!_this.pluginComponent) {
          // Data to render the plugin.
          _this.text = _services_assign__WEBPACK_IMPORTED_MODULE_3__.AddonModAssign.getSubmissionPluginText(_this.plugin);
          _this.files = _services_assign__WEBPACK_IMPORTED_MODULE_3__.AddonModAssign.getSubmissionPluginAttachments(_this.plugin);
          _this.notSupported = _services_submission_delegate__WEBPACK_IMPORTED_MODULE_5__.AddonModAssignSubmissionDelegate.isPluginSupported(_this.plugin.type);
        }
      }
      if (_this.pluginComponent) {
        // Prepare the data to pass to the component.
        _this.data = {
          assign: _this.assign,
          submission: _this.submission,
          plugin: _this.plugin,
          configs: _services_assign_helper__WEBPACK_IMPORTED_MODULE_4__.AddonModAssignHelper.getPluginConfig(_this.assign, 'assignsubmission', _this.plugin.type),
          edit: _this.edit,
          allowOffline: _this.allowOffline
        };
      }
    })();
  }
  /**
   * Invalidate the plugin data.
   *
   * @returns Promise resolved when done.
   */
  invalidate() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.dynamicComponent().callComponentMethod('invalidate');
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignSubmissionPluginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignSubmissionPluginComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: AddonModAssignSubmissionPluginComponent,
    selectors: [["addon-mod-assign-submission-plugin"]],
    viewQuery: function AddonModAssignSubmissionPluginComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵviewQuerySignal"](ctx.dynamicComponent, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_2__.CoreDynamicComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      assign: "assign",
      submission: "submission",
      plugin: "plugin",
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean],
      allowOffline: [2, "allowOffline", "allowOffline", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean]
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵNgOnChangesFeature"]],
    decls: 3,
    vars: 4,
    consts: [[3, "component", "data"], [3, "hideUntil"], [1, "ion-text-wrap"], ["color", "primary"], [3, "file", "component", "componentId", "alwaysDownload", 4, "ngFor", "ngForOf"], ["collapsible-item", "", "contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId"], [3, "file", "component", "componentId", "alwaysDownload"]],
    template: function AddonModAssignSubmissionPluginComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "core-dynamic-component", 0)(1, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](2, AddonModAssignSubmissionPluginComponent_Conditional_2_Template, 7, 4, "ion-item", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("component", ctx.pluginComponent)("data", ctx.data);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("hideUntil", ctx.pluginLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx.text.length > 0 || ctx.files.length > 0 ? 2 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_8__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonLabel, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_2__.CoreDynamicComponent, _core_components_file_file__WEBPACK_IMPORTED_MODULE_12__.CoreFileComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_13__.CoreLoadingComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_14__.CoreFormatTextDirective, _core_directives_collapsible_item__WEBPACK_IMPORTED_MODULE_15__.CoreCollapsibleItemDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 81679
/*!*******************************************************************!*\
  !*** ./src/addons/mod/assign/components/submission/submission.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignSubmissionComponent: () => (/* binding */ AddonModAssignSubmissionComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_assign__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/assign */ 5505);
/* harmony import */ var _services_assign_sync__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/assign-sync */ 75217);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @components/split-view/split-view */ 29492);
/* harmony import */ var _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/grades/services/grades-helper */ 97383);
/* harmony import */ var _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../services/assign-helper */ 20218);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_assign_offline__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../services/assign-offline */ 4175);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _features_fileuploader_services_fileuploader_helper__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader-helper */ 64847);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _submission_plugin_submission_plugin__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../submission-plugin/submission-plugin */ 58841);
/* harmony import */ var _static_colors__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @static/colors */ 5463);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../constants */ 66016);
/* harmony import */ var _features_viewer_services_viewer__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @features/viewer/services/viewer */ 69534);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _feedback_plugin_feedback_plugin__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../feedback-plugin/feedback-plugin */ 29905);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_timer_timer__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../../core/components/timer/timer */ 34198);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_link__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../../../../core/directives/link */ 23007);
/* harmony import */ var _core_directives_user_link__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ../../../../../core/directives/user-link */ 37557);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_duration__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! ../../../../../core/pipes/duration */ 49780);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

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
  "$a": a0
});
const _c1 = (a0, a1) => ({
  "current": a0,
  "total": a1
});
const _c2 = a0 => ["ion-text-wrap", a0];
const _c3 = () => [300, 900];
const _c4 = () => ({
  $a: ""
});
const _forTrack0 = ($index, $item) => $item.id;
const _forTrack1 = ($index, $item) => $item.attemptnumber;
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "core-alert-card", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](1, 1, "addon.mod_assign.caneditsubmission"));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](1, "core-user-avatar", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](2, "ion-label")(3, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("userId", ctx_r0.submitId)("courseId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵattribute"]("aria-label", ctx_r0.user.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("user", ctx_r0.user)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](ctx_r0.user.fullname);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate2"]("", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.hiddenuser"), " ", ctx_r0.blindId);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind2"](1, 1, "addon.mod_assign.attempt", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpureFunction1"](4, _c0, ctx_r0.currentAttemptNumber)), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind2"](2, 4, "addon.mod_assign.attempt", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpureFunction1"](12, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind2"](1, 1, "addon.mod_assign.outof", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpureFunction1"](10, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpureFunction2"](7, _c1, ctx_r0.currentAttemptNumber, ctx_r0.assign.maxattempts))))), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_2_Conditional_7_Conditional_0_Template, 2, 6)(1, AddonModAssignSubmissionComponent_Conditional_2_Conditional_7_Conditional_1_Template, 3, 14);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.assign.maxattempts === ctx_r0.unlimitedAttempts ? 0 : 1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](1, 1, "addon.mod_assign.submission"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](1, "core-format-text", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("text", ctx_r0.lastAttempt.submissiongroupname)("contextInstanceId", ctx_r0.courseId)("wsNotFiltered", true);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_5_Conditional_0_Template, 2, 3, "p", 15);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.lastAttempt.submissiongroupname ? 0 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p", 17)(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](4, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](3, 2, "addon.mod_assign.multipleteams"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](6, 4, "addon.mod_assign.multipleteams_desc"));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p", 17)(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](4, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](3, 2, "addon.mod_assign.noteam"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](6, 4, "addon.mod_assign.noteam_desc"));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_6_Conditional_0_Template, 7, 6)(1, AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_6_Conditional_1_Template, 7, 6);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.lastAttempt.usergroups && ctx_r0.lastAttempt.usergroups.length > 1 ? 0 : 1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.defaultteam"));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](5, AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_5_Template, 1, 1)(6, AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_6_Template, 2, 1)(7, AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Conditional_7_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.submissionteam"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.lastAttempt.submissiongroup ? 5 : ctx_r0.assign.preventsubmissionnotingroup ? 6 : 7);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p")(6, "ion-badge", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 3, "addon.mod_assign.submissionstatus"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("color", ctx_r0.submissionStatusBadge.color);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](8, 5, ctx_r0.submissionStatusBadge.translationId), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p")(6, "ion-badge", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 3, "addon.mod_assign.gradingstatus"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("color", ctx_r0.gradingStatusBadge.color);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](8, 5, ctx_r0.gradingStatusBadge.translationId), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 1, "addon.mod_assign.submissionslocked"));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_13_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("innerHTML", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind2"](1, 1, "addon.mod_assign.allowsubmissionsfromdatesummary", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpureFunction1"](4, _c0, ctx_r0.fromDate)), _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵsanitizeHtml"]);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_13_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("innerHTML", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind2"](1, 1, "addon.mod_assign.allowsubmissionsanddescriptionfromdatesummary", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpureFunction1"](4, _c0, ctx_r0.fromDate)), _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵsanitizeHtml"]);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](2, AddonModAssignSubmissionComponent_Conditional_2_Conditional_13_Conditional_0_Conditional_2_Template, 2, 6, "p", 19)(3, AddonModAssignSubmissionComponent_Conditional_2_Conditional_13_Conditional_0_Conditional_3_Template, 2, 6, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.assign.intro ? 2 : 3);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](7, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.duedate"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](7, 4, ctx_r0.assign.duedate * 1000));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_2_Conditional_13_Conditional_0_Template, 4, 1, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionComponent_Conditional_2_Conditional_13_Conditional_1_Template, 8, 6, "ion-item", 5);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.fromDate ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.assign.duedate ? 1 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_14_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](7, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.cutoffdate"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](7, 4, ctx_r0.assign.cutoffdate * 1000));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](7, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.extensionduedate"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](7, 4, ctx_r0.lastAttempt.extensionduedate * 1000));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_2_Conditional_14_Conditional_0_Template, 8, 6, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionComponent_Conditional_2_Conditional_14_Conditional_1_Template, 8, 6, "ion-item", 5);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.assign.cutoffdate && ctx_r0.isSubmittedForGrading ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"]((ctx_r0.lastAttempt == null ? null : ctx_r0.lastAttempt.extensionduedate) && !ctx_r0.isSubmittedForGrading ? 1 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_15_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "core-timer", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵlistener"]("finished", function AddonModAssignSubmissionComponent_Conditional_2_Conditional_15_Conditional_5_Template_core_timer_finished_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.timeUp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("endTime", ctx_r0.timeLimitEndTime)("timeLeftClassThreshold", -1)("underTimeClassThresholds", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpureFunction0"](3, _c3));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_15_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "p", 19);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("innerHTML", ctx_r0.timeRemaining, _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵsanitizeHtml"]);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](5, AddonModAssignSubmissionComponent_Conditional_2_Conditional_15_Conditional_5_Template, 1, 4, "core-timer", 20)(6, AddonModAssignSubmissionComponent_Conditional_2_Conditional_15_Conditional_6_Template, 1, 1, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpureFunction1"](6, _c2, ctx_r0.timeRemainingClass));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 4, "addon.mod_assign.timeremaining"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.timeLimitEndTime > 0 ? 5 : 6);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](7, "coreDuration");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.timelimit"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](7, 4, ctx_r0.assign.timelimit));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_17_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.submissioneditable"));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_17_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.submissionnoteditable"));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](5, AddonModAssignSubmissionComponent_Conditional_2_Conditional_17_Conditional_5_Template, 3, 3, "p")(6, AddonModAssignSubmissionComponent_Conditional_2_Conditional_17_Conditional_6_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵclassProp"]("submissioneditable", ctx_r0.lastAttempt.caneditowner)("submissionnoteditable", !ctx_r0.lastAttempt.caneditowner);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 6, "addon.mod_assign.editingstatus"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.lastAttempt.caneditowner ? 5 : 6);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](7, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.timemodified"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](7, 4, ctx_r0.userSubmission.timemodified * 1000));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_addon_mod_assign_submission_plugin_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "addon-mod-assign-submission-plugin", 22);
  }
  if (rf & 2) {
    const plugin_r3 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("assign", ctx_r0.assign)("submission", ctx_r0.userSubmission)("plugin", plugin_r3);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_20_Conditional_5_For_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](1, "core-user-avatar", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](2, "ion-label")(3, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const member_r4 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("userId", member_r4.id)("courseId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵattribute"]("aria-label", member_r4.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("user", member_r4)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](member_r4.fullname);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_20_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeaterCreate"](0, AddonModAssignSubmissionComponent_Conditional_2_Conditional_20_Conditional_5_For_1_Template, 5, 6, "ion-item", 4, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeater"](ctx_r0.membersToSubmit);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_20_Conditional_6_For_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const blindId_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate2"]("", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](3, 2, "addon.mod_assign.hiddenuser"), " ", blindId_r5);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_20_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeaterCreate"](0, AddonModAssignSubmissionComponent_Conditional_2_Conditional_20_Conditional_6_For_1_Template, 4, 4, "ion-item", 5, _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeaterTrackByIdentity"]);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeater"](ctx_r0.membersToSubmitBlind);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item-divider", 5)(1, "ion-label")(2, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](5, AddonModAssignSubmissionComponent_Conditional_2_Conditional_20_Conditional_5_Template, 2, 0)(6, AddonModAssignSubmissionComponent_Conditional_2_Conditional_20_Conditional_6_Template, 2, 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind2"](4, 2, "addon.mod_assign.userswhoneedtosubmit", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpureFunction0"](5, _c4)));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](!ctx_r0.blindMarking ? 5 : 6);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_21_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵlistener"]("click", function AddonModAssignSubmissionComponent_Conditional_2_Conditional_21_Conditional_5_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.remove());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](1, "ion-icon", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](3, 1, "addon.mod_assign.removesubmission"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "div", 11)(1, "ion-button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵlistener"]("click", function AddonModAssignSubmissionComponent_Conditional_2_Conditional_21_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.goToEdit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](2, "ion-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](5, AddonModAssignSubmissionComponent_Conditional_2_Conditional_21_Conditional_5_Template, 4, 3, "ion-button", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.editsubmission"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.isRemoveAvailable ? 5 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "ion-icon", 30);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_6_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", ctx_r0.feedback.penalty, " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵlistener"]("click", function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_6_Conditional_10_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.showAdvancedGrade(ctx_r0.feedback.gradefordisplay));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](2, "ion-icon", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](1, 1, "core.showadvanced"));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 28)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](6, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_6_Conditional_6_Template, 1, 0, "ion-icon", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](7, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](8, "core-format-text", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](9, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_6_Conditional_9_Template, 2, 1, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](10, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_6_Conditional_10_Template, 3, 3, "ion-button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 6, "core.gradenoun"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.feedback.penalty ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("text", ctx_r0.feedback.gradefordisplay)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.feedback.penalty ? 9 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.feedback.advancedgrade ? 10 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.markingworkflowstate"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](7, 4, ctx_r0.workflowStatusTranslationId));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_8_Conditional_0_Conditional_1_For_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](1, "core-user-avatar", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const grader_r9 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("userId", grader_r9.id)("courseId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("user", grader_r9)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", grader_r9.fullname, " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_8_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 37)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeaterCreate"](5, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_8_Conditional_0_Conditional_1_For_6_Template, 4, 5, "div", 38, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"]();
    const gradedBy_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵreadContextLet"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.gradedby"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeater"](gradedBy_r10);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵdeclareLet"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_8_Conditional_0_Conditional_1_Template, 7, 4, "ion-item", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](2, "ion-item", 5)(3, "ion-label")(4, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](9, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    const gradedBy_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵstoreLet"](ctx_r0.graders());
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](gradedBy_r11.length > 0 ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](6, 4, "addon.mod_assign.gradedon"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](9, 6, ctx_r0.feedback.gradeddate * 1000));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "addon-mod-assign-feedback-plugin", 36);
  }
  if (rf & 2) {
    const plugin_r12 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("assign", ctx_r0.assign)("submission", ctx_r0.userSubmission)("userId", ctx_r0.submitId)("plugin", plugin_r12)("markerFeedbacks", plugin_r12.multiplemarkers);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_8_Conditional_0_Template, 10, 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeaterCreate"](1, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_8_For_2_Template, 1, 5, "addon-mod-assign-feedback-plugin", 36, _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeaterTrackByIdentity"]);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.feedback.gradeddate ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeater"](ctx_r0.feedbackPlugins());
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 6)(2, "ion-label")(3, "h2", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](6, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_6_Template, 11, 8, "ion-item", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](7, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_7_Template, 8, 6, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](8, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Conditional_8_Template, 3, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](5, 4, "addon.mod_assign.feedback"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.feedback && ctx_r0.feedback.gradefordisplay ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.workflowStatusTranslationId ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.feedback ? 8 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 1, attempt_r13.submission.timemodified * 1000));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p")(6, "ion-badge", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 3, "addon.mod_assign.submissionstatus"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("color", attempt_r13.submissionStatusBadge.color);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](8, 5, attempt_r13.submissionStatusBadge.translationId), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_8_addon_mod_assign_submission_plugin_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "addon-mod-assign-submission-plugin", 22);
  }
  if (rf & 2) {
    const plugin_r14 = ctx.$implicit;
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2).$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("assign", ctx_r0.assign)("submission", attempt_r13.submission)("plugin", plugin_r14);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_8_Conditional_0_Template, 9, 7, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtemplate"](1, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_8_addon_mod_assign_submission_plugin_1_Template, 1, 3, "addon-mod-assign-submission-plugin", 10);
  }
  if (rf & 2) {
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](attempt_r13.submissionStatusBadge ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("ngForOf", attempt_r13.submission.plugins);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "ion-icon", 30);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", attempt_r13.penalty, " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_5_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵlistener"]("click", function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_5_Conditional_9_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r15);
      const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.showAdvancedGrade(attempt_r13.grade.gradefordisplay));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](2, "ion-icon", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](1, 1, "core.showadvanced"));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 28)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](6, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_5_Conditional_6_Template, 1, 0, "ion-icon", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](7, "core-format-text", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](8, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_5_Conditional_8_Template, 2, 1, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](9, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_5_Conditional_9_Template, 3, 3, "ion-button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 6, "core.gradenoun"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](attempt_r13.penalty ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("text", attempt_r13.grade.gradefordisplay)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](attempt_r13.penalty ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](attempt_r13.advancedgrade ? 9 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](7, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.gradedon"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](7, 4, attempt_r13.grade.timemodified * 1000));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_7_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 1, attempt_r13.grade.timemodified * 1000));
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 44)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](6, "core-user-avatar", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](7, "div")(8, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](10, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_7_Conditional_10_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2).$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("userId", attempt_r13.grader.id)("courseId", ctx_r0.courseId)("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵattribute"]("aria-label", attempt_r13.grader.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 9, "addon.mod_assign.gradedby"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("user", attempt_r13.grader)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](attempt_r13.grader.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](attempt_r13.grade.timemodified ? 10 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_addon_mod_assign_feedback_plugin_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "addon-mod-assign-feedback-plugin", 48);
  }
  if (rf & 2) {
    const plugin_r16 = ctx.$implicit;
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2).$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("assign", ctx_r0.assign)("submission", attempt_r13.submission)("userId", ctx_r0.submitId)("plugin", plugin_r16);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "div", 49)(1, "ion-button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](4, "ion-icon", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("href", ctx_r0.modUrl)("showBrowserWarning", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](3, 3, "core.openinbrowser"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "core-alert-card", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](2, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_9_Conditional_2_Template, 5, 5, "div", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](1, 2, "addon.mod_assign.multiplemarkersnotsupportedfeedback"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.modUrl ? 2 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 6)(1, "ion-label")(2, "h4", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](5, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_5_Template, 10, 8, "ion-item", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](6, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_6_Template, 8, 6, "ion-item", 5)(7, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_7_Template, 11, 11, "ion-item", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtemplate"](8, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_addon_mod_assign_feedback_plugin_8_Template, 1, 4, "addon-mod-assign-feedback-plugin", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](9, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Conditional_9_Template, 3, 4, "core-alert-card", 46);
  }
  if (rf & 2) {
    const attempt_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 5, "core.gradenoun"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](attempt_r13.grade.gradefordisplay ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](attempt_r13.grade.timemodified && (!attempt_r13.grader || ctx_r0.hasMultipleMarkersWithFeedback()) ? 6 : attempt_r13.grader ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("ngForOf", attempt_r13.feedbackplugins);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.hasMultipleMarkersWithFeedback() ? 9 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-accordion", 41)(1, "ion-item", 42)(2, "ion-label")(3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](6, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_6_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](7, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](8, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_8_Template, 2, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](9, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Conditional_9_Template, 10, 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const attempt_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("value", attempt_r13.attemptnumber);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind2"](5, 5, "addon.mod_assign.attempt", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpureFunction1"](8, _c0, attempt_r13.attemptnumber + 1)));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](attempt_r13.submission ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](attempt_r13.submission ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](attempt_r13.grade ? 9 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-card", 12)(1, "ion-card-header", 5)(2, "ion-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](5, "ion-accordion-group", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeaterCreate"](6, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_For_7_Template, 10, 10, "ion-accordion", 41, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](4, 1, "addon.mod_assign.attempthistory"));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵrepeater"](ctx_r0.previousAttempts);
  }
}
function AddonModAssignSubmissionComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_2_Conditional_0_Template, 2, 3, "core-alert-card", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionComponent_Conditional_2_Conditional_1_Template, 5, 6, "ion-item", 4)(2, AddonModAssignSubmissionComponent_Conditional_2_Conditional_2_Template, 5, 4, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](3, "ion-card")(4, "ion-item", 6)(5, "ion-label")(6, "h2", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](7, AddonModAssignSubmissionComponent_Conditional_2_Conditional_7_Template, 2, 1)(8, AddonModAssignSubmissionComponent_Conditional_2_Conditional_8_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](9, AddonModAssignSubmissionComponent_Conditional_2_Conditional_9_Template, 8, 4, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](10, AddonModAssignSubmissionComponent_Conditional_2_Conditional_10_Template, 9, 7, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](11, AddonModAssignSubmissionComponent_Conditional_2_Conditional_11_Template, 9, 7, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](12, AddonModAssignSubmissionComponent_Conditional_2_Conditional_12_Template, 5, 3, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](13, AddonModAssignSubmissionComponent_Conditional_2_Conditional_13_Template, 2, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](14, AddonModAssignSubmissionComponent_Conditional_2_Conditional_14_Template, 2, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](15, AddonModAssignSubmissionComponent_Conditional_2_Conditional_15_Template, 7, 8, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](16, AddonModAssignSubmissionComponent_Conditional_2_Conditional_16_Template, 8, 6, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](17, AddonModAssignSubmissionComponent_Conditional_2_Conditional_17_Template, 7, 8, "ion-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](18, AddonModAssignSubmissionComponent_Conditional_2_Conditional_18_Template, 8, 6, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtemplate"](19, AddonModAssignSubmissionComponent_Conditional_2_addon_mod_assign_submission_plugin_19_Template, 1, 3, "addon-mod-assign-submission-plugin", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](20, AddonModAssignSubmissionComponent_Conditional_2_Conditional_20_Template, 7, 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](21, AddonModAssignSubmissionComponent_Conditional_2_Conditional_21_Template, 6, 4, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](22, AddonModAssignSubmissionComponent_Conditional_2_Conditional_22_Template, 9, 6, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](23, AddonModAssignSubmissionComponent_Conditional_2_Conditional_23_Template, 8, 3, "ion-card", 12);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.timeLimitFinished && (ctx_r0.canEdit || ctx_r0.canSubmit) ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](!ctx_r0.blindMarking && ctx_r0.user ? 1 : ctx_r0.blindMarking && !ctx_r0.user ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.assign.maxattempts !== 1 && ctx_r0.currentAttemptNumber ? 7 : 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.assign && ctx_r0.assign.teamsubmission && ctx_r0.lastAttempt ? 9 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.submissionStatusBadge ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.gradingStatusBadge ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"]((ctx_r0.lastAttempt == null ? null : ctx_r0.lastAttempt.locked) ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.showDates && !ctx_r0.isSubmittedForGrading ? 13 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.assign.duedate ? 14 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.timeRemaining || ctx_r0.timeLimitEndTime > 0 ? 15 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.assign.timelimit ? 16 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.lastAttempt && ctx_r0.isSubmittedForGrading && ctx_r0.lastAttempt.caneditowner !== undefined ? 17 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.userSubmission && ctx_r0.userSubmission.status !== ctx_r0.statusNew && ctx_r0.userSubmission.timemodified ? 18 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("ngForOf", ctx_r0.submissionPlugins);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.membersToSubmit && ctx_r0.membersToSubmit.length > 0 ? 20 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](!ctx_r0.isSubmittedForGrading && ctx_r0.canEdit && !ctx_r0.unsupportedEditPlugins.length && !ctx_r0.showErrorStatementEdit && (ctx_r0.editedOffline || !ctx_r0.removedOffline && (ctx_r0.userSubmission == null ? null : ctx_r0.userSubmission.status) && (ctx_r0.userSubmission == null ? null : ctx_r0.userSubmission.status) !== ctx_r0.statusNew && (ctx_r0.userSubmission == null ? null : ctx_r0.userSubmission.status) !== ctx_r0.statusReopened) ? 21 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.feedback || ctx_r0.workflowStatusTranslationId ? 22 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.previousAttempts.length ? 23 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵlistener"]("click", function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_1_Conditional_0_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r17);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.openGrade());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 1, "core.gradeverb"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_1_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](3, "ion-icon", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("href", ctx_r0.gradeUrl)("showBrowserWarning", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 3, "core.openinbrowser"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "core-alert-card", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](2, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_1_Conditional_1_Conditional_2_Template, 4, 5, "ion-button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    const message_r18 = ctx_r0.hasMultipleMarkers() ? "addon.mod_assign.multiplemarkersnotsupported" : "addon.mod_assign.cannotgradefromapp";
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](1, 2, message_r18));
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.gradeUrl ? 2 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_1_Conditional_0_Template, 3, 3, "ion-button", 53)(1, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_1_Conditional_1_Template, 3, 4, "core-alert-card", 54);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.canSaveGrades && !ctx_r0.hasMultipleMarkers() ? 0 : 1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](1, 1, "addon.mod_assign.addsubmission"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](1, 1, "addon.mod_assign.beginassignment"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-button", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵlistener"]("click", function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r19);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.goToEdit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_1_Conditional_1_Template, 2, 3)(2, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_1_Conditional_2_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](!ctx_r0.assign.timelimit || (ctx_r0.userSubmission == null ? null : ctx_r0.userSubmission.timestarted) ? 1 : 2);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-button", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵlistener"]("click", function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_2_Conditional_0_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r21);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](6);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.copyPrevious());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.addnewattemptfromprevious"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_2_Conditional_0_Template, 3, 3, "ion-button", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](1, "ion-button", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵlistener"]("click", function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_2_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r20);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.goToEdit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](!ctx_r0.isPreviousAttemptEmpty ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](3, 2, "addon.mod_assign.addnewattempt"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_1_Template, 3, 1, "ion-button", 57)(2, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Conditional_2_Template, 4, 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](!ctx_r0.editedOffline && (ctx_r0.removedOffline || !ctx_r0.userSubmission || !ctx_r0.userSubmission.status || ctx_r0.userSubmission.status === ctx_r0.statusNew) ? 1 : !ctx_r0.editedOffline && !ctx_r0.removedOffline && (ctx_r0.userSubmission == null ? null : ctx_r0.userSubmission.status) === ctx_r0.statusReopened ? 2 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_1_Conditional_2_li_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const name_r22 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](name_r22);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_1_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-button", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](3, "ion-icon", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("href", ctx_r0.submissionUrl)("showBrowserWarning", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 3, "core.openinbrowser"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](3, "ul");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtemplate"](4, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_1_Conditional_2_li_4_Template, 2, 1, "li", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](5, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_1_Conditional_2_Conditional_5_Template, 4, 5, "ion-button", 61);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 3, "addon.mod_assign.erroreditpluginsnotsupported"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("ngForOf", ctx_r0.unsupportedEditPlugins);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.submissionUrl ? 5 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.cannoteditduetostatementsubmission"));
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 56)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](2, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_1_Conditional_2_Template, 6, 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](3, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_1_Conditional_3_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.unsupportedEditPlugins.length && !ctx_r0.showErrorStatementEdit ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.showErrorStatementEdit ? 3 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_0_Template, 3, 1, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Conditional_1_Template, 4, 2, "ion-item", 56);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](!ctx_r0.unsupportedEditPlugins.length && !ctx_r0.showErrorStatementEdit ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.unsupportedEditPlugins.length && !ctx_r0.showErrorStatementEdit || ctx_r0.showErrorStatementEdit ? 1 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-checkbox", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtwoWayListener"]("ngModelChange", function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_3_Conditional_0_Template_ion_checkbox_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r23);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
      _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtwoWayBindingSet"](ctx_r0.acceptStatement, $event) || (ctx_r0.acceptStatement = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](2, "core-format-text", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.acceptStatement);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("text", ctx_r0.submissionStatement)("filter", false);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "ion-button", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵlistener"]("click", function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_3_Conditional_3_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r24);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.submitForGrading(ctx_r0.acceptStatement));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](4, "ion-icon", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 2, "addon.mod_assign.submitassignment"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](6, 4, "addon.mod_assign.submitassignment_help"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "p", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.cannotsubmitduetostatementsubmission"), " ");
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_3_Conditional_0_Template, 3, 3, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](1, "ion-item", 5)(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](3, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_3_Conditional_3_Template, 7, 6)(4, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_3_Conditional_4_Template, 3, 3, "p", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.submissionStatement ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](!ctx_r0.showErrorStatementSubmit ? 3 : 4);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_1_Template, 2, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](2, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_2_Template, 2, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](3, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Conditional_3_Template, 5, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.canGrade ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.canEdit ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.canSubmit ? 3 : -1);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelement"](0, "core-course-module-navigation", 52);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("courseId", ctx_r0.courseId)("currentModuleId", ctx_r0.moduleId);
  }
}
function AddonModAssignSubmissionComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionComponent_Conditional_3_Conditional_1_Template, 4, 3, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](2, AddonModAssignSubmissionComponent_Conditional_3_Conditional_2_Template, 1, 2, "core-course-module-navigation", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx_r0.canEdit || ctx_r0.canSubmit || ctx_r0.canGrade ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](!ctx_r0.canGrade ? 2 : -1);
  }
}
/**
 * Component that displays an assignment submission.
 */
class AddonModAssignSubmissionComponent {
  constructor() {
    var _this = this;
    this.submissionComponents = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChildren)(_submission_plugin_submission_plugin__WEBPACK_IMPORTED_MODULE_20__.AddonModAssignSubmissionPluginComponent, ...(ngDevMode ? [{
      debugName: "submissionComponents"
    }] : []));
    this.loaded = false; // Whether data has been loaded.
    this.isSubmittedForGrading = false; // Whether the submission has been submitted for grading.
    this.acceptStatement = false; // Statement accepted (for grading).
    this.editedOffline = false; // Whether the submission was added or edited in offline.
    this.submittedOffline = false; // Whether it was submitted in offline.
    this.removedOffline = false; // Whether the submission was removed in offline.
    this.currentAttemptNumber = 0; // The current attempt number.
    this.blindMarking = false; // Whether blind marking is enabled.
    this.membersToSubmit = []; // Team members that need to submit the assignment.
    this.membersToSubmitBlind = []; // Team members that need to submit the assignment (blindmarking).
    this.canSubmit = false; // Whether the user can submit for grading.
    this.canEdit = false; // Whether the user can edit the submission.
    this.isRemoveAvailable = false; // Whether WS to remove submission is available.
    this.showErrorStatementEdit = false; // Whether to show an error in edit due to submission statement.
    this.showErrorStatementSubmit = false; // Whether to show an error in submit due to submission statement.
    this.submissionPlugins = []; // List of submission plugins.
    this.timeRemaining = ''; // Message about time remaining.
    this.timeRemainingClass = ''; // Class to apply to time remaining message.
    this.timeLimitEndTime = 0; // If time limit is enabled and submission is ongoing, the end time for the timer.
    this.unsupportedEditPlugins = []; // List of submission plugins that don't support edit.
    this.graders = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)([], ...(ngDevMode ? [{
      debugName: "graders"
    }] : [])); // Profile of the teachers that graded the submission.
    this.canGrade = false; // Whether the user is grading.
    this.canSaveGrades = false; // Whether the user can save the grades.
    this.hasMultipleMarkers = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "hasMultipleMarkers"
    }] : [])); // Whether the assignment has multiple markers.
    this.feedbackPlugins = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)([], ...(ngDevMode ? [{
      debugName: "feedbackPlugins"
    }] : [])); // List of feedback plugins.
    this.hasMultipleMarkersWithFeedback = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => {
      if (!this.hasMultipleMarkers()) {
        return false;
      }
      // In Moodle 5.2 there can be multiple markers but no feedback for markers, so we support that case for students.
      // In Moodle 5.3 is when we don't support multiple markers with feedback on previous attempts.
      const site = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getRequiredCurrentSite();
      return site.isVersionGreaterEqualThan('5.3');
    }, ...(ngDevMode ? [{
      debugName: "hasMultipleMarkersWithFeedback"
    }] : []));
    this.isPreviousAttemptEmpty = true; // Whether the previous attempt contains an empty submission.
    this.showDates = false; // Whether to show some dates.
    this.timeLimitFinished = false; // Whether there is a time limit and it finished, so the user will submit late.
    // Some constants.
    this.statusNew = "new" /* AddonModAssignSubmissionStatusValues.NEW */;
    this.statusReopened = "reopened" /* AddonModAssignSubmissionStatusValues.REOPENED */;
    this.unlimitedAttempts = _constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_ASSIGN_UNLIMITED_ATTEMPTS;
    this.previousAttempts = []; // List of previous attempts.
    this.submissionStatusAvailable = false; // Whether we were able to retrieve the submission status.
    this.splitviewCtrl = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_8__.CoreSplitViewComponent, {
      optional: true
    });
    this.hasOfflineGrade = false;
    this.siteId = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
    this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteUserId();
    // Refresh data if this assign is synchronized and it's grading.
    const events = [_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_ASSIGN_AUTO_SYNCED, _constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_ASSIGN_MANUAL_SYNCED];
    this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.onMultiple(events, /*#__PURE__*/function () {
      var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (data) {
        // Check that user is grading and this grade wasn't blocked when sync was performed.
        if (!_this.loaded || !_this.canGrade || data.gradesBlocked.includes(_this.submitId)) {
          return;
        }
        if ('context' in data && data.context === 'submission' && data.submitId === _this.submitId) {
          // Manual sync triggered by this same submission, ignore it.
          return;
        }
        _this.invalidateAndRefresh(false);
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }(), this.siteId);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.isSubmittedForGrading = !!this.submitId;
    this.showDates = !_services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSite()?.isVersionGreaterEqualThan('3.11');
    this.loadData(true);
  }
  /**
   * Calculate the time remaining message and class.
   *
   * @param response Response of get submission status.
   */
  calculateTimeRemaining(response) {
    if (!this.assign) {
      return;
    }
    const submissionStarted = !!this.userSubmission?.timestarted;
    this.timeLimitEndTime = 0;
    this.timeLimitFinished = false;
    if (this.assign.duedate <= 0 && !submissionStarted) {
      // No due date and no countdown.
      this.timeRemaining = '';
      this.timeRemainingClass = '';
      return;
    }
    const time = _static_time__WEBPACK_IMPORTED_MODULE_15__.CoreTime.timestamp();
    const timeLimitEnabled = this.assign.timelimit && submissionStarted;
    // Define duedate as latest between due date and extension - which is a possibility...
    const extensionDuedate = response.lastattempt?.extensionduedate;
    const duedate = extensionDuedate ? Math.max(this.assign.duedate, extensionDuedate) : this.assign.duedate;
    const dueDateReached = duedate > 0 && duedate - time <= 0;
    const timeLimitEnabledBeforeDueDate = timeLimitEnabled && !dueDateReached;
    if (this.userSubmission && this.userSubmission.status === "submitted" /* AddonModAssignSubmissionStatusValues.SUBMITTED */) {
      // Submitted, display the relevant early/late message.
      const lateCalculation = this.userSubmission.timemodified - (timeLimitEnabledBeforeDueDate ? this.userSubmission.timestarted ?? 0 : 0);
      const lateThreshold = timeLimitEnabledBeforeDueDate ? this.assign.timelimit || 0 : duedate;
      const earlyString = timeLimitEnabledBeforeDueDate ? 'submittedundertime' : 'submittedearly';
      const lateString = timeLimitEnabledBeforeDueDate ? 'submittedovertime' : 'submittedlate';
      const onTime = lateCalculation <= lateThreshold;
      this.timeRemaining = _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant(`addon.mod_assign.${onTime ? earlyString : lateString}`, {
        $a: _static_time__WEBPACK_IMPORTED_MODULE_15__.CoreTime.formatTime(Math.abs(lateCalculation - lateThreshold))
      });
      this.timeRemainingClass = onTime ? 'earlysubmission' : 'latesubmission';
      return;
    }
    if (dueDateReached) {
      // There is no submission, due date has passed, show assignment is overdue.
      const submissionsEnabled = response.lastattempt?.submissionsenabled || response.gradingsummary?.submissionsenabled;
      this.timeRemaining = _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant(`addon.mod_assign.${submissionsEnabled ? 'overdue' : 'duedatereached'}`, {
        $a: _static_time__WEBPACK_IMPORTED_MODULE_15__.CoreTime.formatTime(time - duedate)
      });
      this.timeRemainingClass = 'overdue';
      this.timeLimitFinished = true;
      return;
    }
    if (timeLimitEnabled && submissionStarted) {
      // An attempt has started and there is a time limit, display the time limit.
      this.timeRemaining = '';
      this.timeRemainingClass = 'timeremaining';
      this.timeLimitEndTime = _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.calculateEndTime(this.assign, this.userSubmission);
      return;
    }
    // Assignment is not overdue, and no submission has been made. Just display the due date.
    this.timeRemaining = _static_time__WEBPACK_IMPORTED_MODULE_15__.CoreTime.formatTime(duedate - time);
    this.timeRemainingClass = 'timeremaining';
  }
  /**
   * Copy a previous attempt and then go to edit.
   *
   * @returns Promise resolved when done.
   */
  copyPrevious() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.assign) {
        return;
      }
      if (!_services_network__WEBPACK_IMPORTED_MODULE_17__.CoreNetwork.isOnline()) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.networkerrormsg'));
        return;
      }
      if (!_this2.previousAttempt?.submission) {
        // Cannot access previous attempts, just go to edit.
        return _this2.goToEdit(true);
      }
      const previousSubmission = _this2.previousAttempt.submission;
      let modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_24__.CoreLoadings.show();
      const size = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_25__.CorePromiseUtils.ignoreErrors(_services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.getSubmissionSizeForCopy(_this2.assign, previousSubmission), -1); // Error calculating size, return -1.
      modal.dismiss();
      try {
        // Confirm action.
        yield _features_fileuploader_services_fileuploader_helper__WEBPACK_IMPORTED_MODULE_18__.CoreFileUploaderHelper.confirmUploadFile(size);
      } catch {
        // Cancelled.
        return;
      }
      // User confirmed, copy the attempt.
      modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_24__.CoreLoadings.show('core.sending', true);
      try {
        yield _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.copyPreviousAttempt(_this2.assign, previousSubmission);
        // Now go to edit.
        _this2.goToEdit(true);
        if (!_this2.assign.submissiondrafts && _this2.userSubmission) {
          // No drafts allowed, so it was submitted. Trigger event.
          _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_ASSIGN_SUBMITTED_FOR_GRADING_EVENT, {
            assignmentId: _this2.assign.id,
            submissionId: _this2.userSubmission.id,
            userId: _this2.currentUserId
          }, _this2.siteId);
        } else {
          // Invalidate and refresh data to update this view.
          yield _this2.invalidateAndRefresh(true);
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.error')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Go to the page to add or edit submission.
   *
   * @param afterCopyPrevious Whether the user has just copied the previous submission.
   */
  goToEdit() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (afterCopyPrevious = false) {
      if (!afterCopyPrevious && _this3.assign?.timelimit && (!_this3.userSubmission || !_this3.userSubmission.timestarted)) {
        try {
          yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.confirm(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_assign.confirmstart', {
            $a: _static_time__WEBPACK_IMPORTED_MODULE_15__.CoreTime.formatTime(_this3.assign.timelimit)
          }), {
            okText: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_assign.beginassignment')
          });
        } catch {
          return; // User canceled.
        }
      }
      _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_ASSIGN_PAGE_NAME}/${_this3.courseId}/${_this3.moduleId}/edit`, {
        params: {
          blindId: _this3.blindId
        }
      });
    }).apply(this, arguments);
  }
  /**
   * Remove submisson.
   */
  remove() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.assign || !_this4.userSubmission) {
        return;
      }
      const message = _this4.assign.timelimit ? 'addon.mod_assign.removesubmissionconfirmwithtimelimit' : 'addon.mod_assign.removesubmissionconfirm';
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant(message));
      } catch {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_24__.CoreLoadings.show('core.sending', true);
      try {
        const sent = yield _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.removeSubmission(_this4.assign, _this4.userSubmission);
        if (sent) {
          _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.ACTIVITY_DATA_SENT, {
            module: _constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_ASSIGN_MODNAME
          });
        }
        _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_ASSIGN_SUBMISSION_REMOVED_EVENT, {
          assignmentId: _this4.assign.id,
          submissionId: _this4.userSubmission.id,
          userId: _this4.currentUserId
        }, _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId());
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.showError(error, {
          default: 'Error removing submission.'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Invalidate and refresh data.
   *
   * @param sync Whether to try to synchronize data.
   * @returns Promise resolved when done.
   */
  invalidateAndRefresh() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false) {
      _this5.loaded = false;
      const promises = [];
      promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.invalidateAssignmentData(_this5.courseId));
      if (_this5.assign) {
        promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.invalidateSubmissionStatusData(_this5.assign.id, _this5.submitId, undefined, !!_this5.blindId));
        promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.invalidateAssignmentUserMappingsData(_this5.assign.id));
        promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.invalidateListParticipantsData(_this5.assign.id));
        promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.invalidateAssignmentGradesData(_this5.assign.id));
      }
      promises.push(_features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_9__.CoreGradesHelper.invalidateGradeModuleItems(_this5.courseId, _this5.submitId));
      promises.push(_features_course_services_course__WEBPACK_IMPORTED_MODULE_12__.CoreCourse.invalidateModule(_this5.moduleId));
      // Invalidate plugins.
      const submissionComponents = _this5.submissionComponents();
      if (submissionComponents && submissionComponents.length) {
        submissionComponents.forEach(component => {
          promises.push(component.invalidate());
        });
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_25__.CorePromiseUtils.allPromisesIgnoringErrors(promises);
      yield _this5.loadData(sync);
    }).apply(this, arguments);
  }
  /**
   * Load the data to render the submission.
   *
   * @param sync Whether to try to synchronize data.
   * @returns Promise resolved when done.
   */
  loadData() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false) {
      let isBlind = !!_this6.blindId;
      if (!_this6.submitId) {
        _this6.submitId = _this6.currentUserId;
        isBlind = false;
      }
      try {
        // Get the assignment.
        _this6.assign = yield _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getAssignment(_this6.courseId, _this6.moduleId);
        // Load the URL to grade it in browser.
        const mod = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_12__.CoreCourse.getModule(_this6.moduleId, _this6.courseId, undefined, true);
        _this6.modUrl = mod.url;
        if (_this6.submitId !== _this6.currentUserId && sync) {
          // Teacher viewing a student submission. Try to sync the assign, there could be offline grades stored.
          try {
            const result = yield _services_assign_sync__WEBPACK_IMPORTED_MODULE_7__.AddonModAssignSync.syncAssign(_this6.assign.id);
            if (result?.updated) {
              _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_ASSIGN_MANUAL_SYNCED, {
                assignId: _this6.assign.id,
                warnings: result.warnings,
                gradesBlocked: result.gradesBlocked,
                context: 'submission',
                submitId: _this6.submitId
              }, _this6.siteId);
            }
          } catch {
            // Ignore errors, probably user is offline or sync is blocked.
          }
        }
        const time = _static_time__WEBPACK_IMPORTED_MODULE_15__.CoreTime.timestamp();
        let promises = [];
        if (_this6.assign.allowsubmissionsfromdate && _this6.assign.allowsubmissionsfromdate >= time) {
          _this6.fromDate = _static_time__WEBPACK_IMPORTED_MODULE_15__.CoreTime.userDate(_this6.assign.allowsubmissionsfromdate * 1000);
        }
        _this6.blindMarking = _this6.isSubmittedForGrading && !!_this6.assign.blindmarking && !_this6.assign.revealidentities;
        _this6.hasMultipleMarkers.set(!!_this6.assign.markingworkflow && !!_this6.assign.markingallocation && _this6.assign.markercount !== undefined && _this6.assign.markercount > 1);
        if (!_this6.blindMarking && _this6.submitId !== _this6.currentUserId) {
          promises.push(_this6.loadSubmissionUserProfile());
        }
        // Check if there's any offline data for this submission.
        promises.push(_this6.loadSubmissionOfflineData());
        yield Promise.all(promises);
        // Get submission status.
        const submissionStatus = yield _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionStatusWithRetry(_this6.assign, {
          userId: _this6.submitId,
          isBlind
        });
        _this6.submissionStatusAvailable = true;
        _this6.lastAttempt = submissionStatus.lastattempt;
        _this6.gradingStatus = _this6.lastAttempt?.gradingstatus;
        _this6.membersToSubmit = [];
        _this6.membersToSubmitBlind = [];
        _this6.previousAttempts = submissionStatus.previousattempts ? submissionStatus.previousattempts.sort((a, b) => b.attemptnumber - a.attemptnumber) : [];
        const graderPromises = _this6.previousAttempts.map(/*#__PURE__*/function () {
          var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (attempt) {
            attempt.submissionStatusBadge = _this6.getSubmissionStatusBadge(attempt.submission?.status, _this6.lastAttempt);
            // If we have data about the grader, get its profile.
            attempt.grader = yield _this6.getGrader(attempt.grade?.grader);
            attempt.advancedgrade = _this6.getAdvancedGrade(attempt.grade?.gradefordisplay);
            attempt.penalty = _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_9__.CoreGradesHelper.getPenaltyFromGrade(attempt.grade?.gradefordisplay);
          });
          return function (_x2) {
            return _ref2.apply(this, arguments);
          };
        }());
        promises.push(...graderPromises);
        // Search the previous attempt.
        if (_this6.previousAttempts.length > 0) {
          _this6.previousAttempt = _this6.previousAttempts[0];
          _this6.isPreviousAttemptEmpty = _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.isSubmissionEmpty(_this6.assign, _this6.previousAttempt.submission);
        } else {
          _this6.previousAttempt = undefined;
          _this6.isPreviousAttemptEmpty = true;
        }
        // Treat last attempt.
        promises = _this6.treatLastAttempt(_this6.lastAttempt);
        // Calculate the time remaining.
        _this6.calculateTimeRemaining(submissionStatus);
        // Load the feedback.
        promises.push(_this6.loadFeedback(_this6.assign, submissionStatus.feedback));
        // Check if there's any unsupported plugin for editing.
        if (!_this6.userSubmission || !_this6.userSubmission.plugins) {
          // Submission not created yet, we have to use assign configs to detect the plugins used.
          _this6.userSubmission = _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.createEmptySubmission();
          _this6.userSubmission.plugins = _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.getPluginsEnabled(_this6.assign, 'assignsubmission');
        }
        // Get the submission plugins that don't support editing.
        promises.push(_this6.loadUnsupportedPlugins());
        yield Promise.all(promises);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.showError(error, {
          default: 'Error getting assigment data.'
        });
      } finally {
        _this6.loaded = true;
      }
    }).apply(this, arguments);
  }
  /**
   * Load profile of submission's user.
   */
  loadSubmissionUserProfile() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this7.user = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_14__.CoreUser.getProfile(_this7.submitId, _this7.courseId);
    })();
  }
  /**
   * Load offline data for the submission (not the submission grade).
   */
  loadSubmissionOfflineData() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this8.assign) {
        return;
      }
      try {
        const submission = yield _services_assign_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignOffline.getSubmission(_this8.assign.id, _this8.submitId);
        _this8.removedOffline = submission && Object.keys(submission.plugindata).length === 0 && (submission.submissionstatement === undefined || submission.submissionstatement === null);
        _this8.editedOffline = submission && !_this8.removedOffline;
        _this8.submittedOffline = !!submission?.submitted && !_this8.removedOffline;
      } catch {
        // No offline data found.
        _this8.editedOffline = false;
        _this8.submittedOffline = false;
        _this8.removedOffline = false;
      }
    })();
  }
  /**
   * Load the data to render the feedback and grade.
   *
   * @param assign Assign data.
   * @param feedback The feedback data from the submission status.
   */
  loadFeedback(assign, feedback) {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this9.feedback = feedback;
      if (_this9.feedback) {
        // Collect unique grader IDs from both the final grader and markers.
        const graderIds = new Set();
        if (_this9.feedback.grade?.grader) {
          graderIds.add(_this9.feedback.grade.grader);
        }
        if (_this9.feedback.markerfeedback && _this9.feedback.markerfeedback.length > 0) {
          _this9.feedback.markerfeedback.forEach(markerFeedback => {
            if (markerFeedback.markerid > 0) {
              graderIds.add(markerFeedback.markerid);
            }
          });
        }
        // Get the profiles for all unique graders.
        const graders = [];
        if (graderIds.size > 0) {
          const graderProfiles = yield Promise.all(Array.from(graderIds).map(id => _this9.getGrader(id)));
          graders.push(...graderProfiles.filter(grader => !!grader));
        }
        _this9.graders.set(graders);
        // Check if the grade uses advanced grading.
        _this9.feedback.advancedgrade = _this9.getAdvancedGrade(_this9.feedback.gradefordisplay);
        _this9.feedback.penalty = _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_9__.CoreGradesHelper.getPenaltyFromGrade(_this9.feedback.gradefordisplay);
        const feedbackPlugins = _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.mergeFeedbackPluginsWithMultipleMarkers(_this9.feedback);
        _this9.feedbackPlugins.set(feedbackPlugins);
      }
      // Get the grade for the assign.
      const gradeInfo = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_12__.CoreCourse.getModuleBasicGradeInfo(_this9.moduleId);
      if (!gradeInfo) {
        // No is grading, stop.
        return;
      }
      _this9.canGrade = true;
      // Make sure outcomes is an array.
      gradeInfo.outcomes = gradeInfo.outcomes || [];
      let method = 'simple';
      // Check if grading method is simple or not.
      if (gradeInfo.advancedgrading && gradeInfo.advancedgrading[0] && gradeInfo.advancedgrading[0].method !== undefined) {
        method = gradeInfo.advancedgrading[0].method || method;
      }
      _this9.canSaveGrades = method === 'simple'; // Grades can be saved if simple grading.
      if (assign.markingworkflow && _this9.gradingStatus) {
        _this9.workflowStatusTranslationId = _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionGradingStatusTranslationId(_this9.gradingStatus);
      }
      if (_this9.gradingStatus === "graded" /* AddonModAssignGradingStates.GRADED */ && !assign.markingworkflow && _this9.userSubmission && feedback) {
        if (feedback.gradeddate < _this9.userSubmission.timemodified) {
          _this9.gradingStatus = "gradedfollowupsubmit" /* AddonModAssignGradingStates.GRADED_FOLLOWUP_SUBMIT */;
          // Get grading text and color.
          const translationId = _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionGradingStatusTranslationId(_this9.gradingStatus);
          _this9.gradingStatusBadge = translationId ? {
            translationId,
            color: _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionGradingStatusColor(_this9.gradingStatus)
          } : undefined;
        }
      }
      if (!_this9.canSaveGrades || _this9.hasMultipleMarkers()) {
        // User cannot save grades in the app.
        if (_this9.modUrl) {
          _this9.gradeUrl = `${_this9.modUrl}&action=grader&userid=${_this9.submitId}`;
        }
        return;
      }
      // Check if there's any offline data for this submission.
      // Submission grades aren't identified by attempt number so it can retrieve the feedback for a previous attempt.
      // The app will not treat that as an special case.
      const submissionGrade = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_25__.CorePromiseUtils.ignoreErrors(_services_assign_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignOffline.getSubmissionGrade(assign.id, _this9.submitId));
      _this9.hasOfflineGrade = false;
      // Load offline grades. Do not use offline if feedback was modified after the offline grade was stored.
      if (submissionGrade && (!feedback || !feedback.gradeddate || feedback.gradeddate < submissionGrade.timemodified)) {
        let gradeForDisplay;
        if (gradeInfo.scale) {
          const scale = _static_utils__WEBPACK_IMPORTED_MODULE_31__.CoreUtils.makeMenuFromList(gradeInfo.scale, _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.nograde'), ',', -1);
          const scaleItem = scale.find(scaleItem => scaleItem.value === submissionGrade.grade);
          gradeForDisplay = scaleItem?.label ?? String(submissionGrade.grade);
        } else {
          gradeForDisplay = _static_utils__WEBPACK_IMPORTED_MODULE_31__.CoreUtils.formatFloat(submissionGrade.grade);
        }
        if (!_this9.feedback) {
          _this9.feedback = {
            gradefordisplay: gradeForDisplay,
            gradeddate: submissionGrade.timemodified
          };
          _this9.feedbackPlugins.set(_services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.getPluginsEnabled(assign, 'assignfeedback'));
        } else {
          _this9.feedback.gradefordisplay = gradeForDisplay;
          _this9.feedback.gradeddate = submissionGrade.timemodified;
        }
        const grader = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_25__.CorePromiseUtils.ignoreErrors(_features_user_services_user__WEBPACK_IMPORTED_MODULE_14__.CoreUser.getProfile(_this9.currentUserId, _this9.courseId));
        if (grader) {
          _this9.graders.set([grader]);
        }
        _this9.hasOfflineGrade = true;
        _this9.gradingStatusBadge = {
          translationId: 'addon.mod_assign.gradenotsynced',
          color: _static_colors__WEBPACK_IMPORTED_MODULE_21__.CoreIonicColorNames.NONE
        };
      }
    })();
  }
  /**
   * Get the submission plugins that don't support editing.
   */
  loadUnsupportedPlugins() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this0.unsupportedEditPlugins = yield _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getUnsupportedEditPlugins(_this0.userSubmission?.plugins || []);
      if (_this0.unsupportedEditPlugins && !_this0.submissionUrl) {
        const mod = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_12__.CoreCourse.getModule(_this0.moduleId, _this0.courseId, undefined, true);
        _this0.submissionUrl = `${mod.url}&action=editsubmission`;
      }
    })();
  }
  /**
   * Set the submission status name and class.
   *
   * @param submissionStatus Submission status.
   * @param lastAttempt Last attempt info.
   * @returns Submission status translation Id and color.
   */
  getSubmissionStatusBadge(submissionStatus, lastAttempt) {
    if (!this.assign) {
      return;
    }
    if (this.editedOffline || this.submittedOffline) {
      // Added, edited or submitted offline.
      return {
        translationId: 'core.notsent',
        color: _static_colors__WEBPACK_IMPORTED_MODULE_21__.CoreIonicColorNames.WARNING
      };
    }
    if (!this.assign.teamsubmission) {
      // Single submission.
      if (submissionStatus && submissionStatus !== this.statusNew && !this.removedOffline) {
        return {
          translationId: `addon.mod_assign.submissionstatus_${submissionStatus}`,
          color: _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionStatusColor(submissionStatus)
        };
      }
      if (!lastAttempt?.submissionsenabled) {
        return {
          translationId: 'addon.mod_assign.noonlinesubmissions',
          color: _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionStatusColor("noonlinesubmissions" /* AddonModAssignSubmissionStatusValues.NO_ONLINE_SUBMISSIONS */)
        };
      }
      return {
        translationId: 'addon.mod_assign.noattempt',
        color: _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionStatusColor("noattempt" /* AddonModAssignSubmissionStatusValues.NO_ATTEMPT */)
      };
    }
    // Team submission.
    if (!lastAttempt?.submissiongroup && this.assign.preventsubmissionnotingroup && !this.removedOffline) {
      return {
        translationId: 'addon.mod_assign.nosubmission',
        color: _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionStatusColor("nosubmission" /* AddonModAssignSubmissionStatusValues.NO_SUBMISSION */)
      };
    }
    if (submissionStatus && submissionStatus !== this.statusNew && !this.removedOffline) {
      return {
        translationId: `addon.mod_assign.submissionstatus_${submissionStatus}`,
        color: _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionStatusColor(submissionStatus)
      };
    }
    if (!lastAttempt?.submissionsenabled) {
      return {
        translationId: 'addon.mod_assign.noonlinesubmissions',
        color: _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionStatusColor("noonlinesubmissions" /* AddonModAssignSubmissionStatusValues.NO_ONLINE_SUBMISSIONS */)
      };
    }
    return {
      translationId: 'addon.mod_assign.nosubmission',
      color: _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionStatusColor("nosubmission" /* AddonModAssignSubmissionStatusValues.NO_SUBMISSION */)
    };
  }
  /**
   * Show advanced grade.
   *
   * @param grade Grade to show.
   */
  showAdvancedGrade(grade) {
    _features_viewer_services_viewer__WEBPACK_IMPORTED_MODULE_23__.CoreViewer.viewText(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.gradenoun'), grade, {
      component: _constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_ASSIGN_COMPONENT_LEGACY,
      componentId: this.moduleId
    });
  }
  /**
   * Submit for grading.
   *
   * @param acceptStatement Whether the statement has been accepted.
   */
  submitForGrading(acceptStatement) {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this1.assign || !_this1.userSubmission) {
        return;
      }
      if (_this1.assign.requiresubmissionstatement && !acceptStatement) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_assign.acceptsubmissionstatement'));
        return;
      }
      try {
        // Ask for confirmation. @todo plugin precheck_submission
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.confirm(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_assign.confirmsubmission'));
        const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_24__.CoreLoadings.show('core.sending', true);
        try {
          yield _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.submitForGrading(_this1.assign.id, _this1.courseId, acceptStatement, _this1.userSubmission.timemodified, _this1.editedOffline);
          // Submitted, trigger event.
          _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_22__.ADDON_MOD_ASSIGN_SUBMITTED_FOR_GRADING_EVENT, {
            assignmentId: _this1.assign.id,
            submissionId: _this1.userSubmission.id,
            userId: _this1.currentUserId
          }, _this1.siteId);
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.error')
          });
        } finally {
          modal.dismiss();
        }
      } catch {
        // Cancelled.
      }
    })();
  }
  /**
   * Treat the last attempt.
   *
   * @param lastAttempt Last attempt (if any).
   * @returns Promises resolved when done.
   */
  treatLastAttempt(lastAttempt) {
    const promises = [];
    if (!lastAttempt || !this.assign) {
      return [];
    }
    // Receved submission statement should not be undefined. It would mean that the WS is not returning the value.
    const submissionStatementMissing = !!this.assign.requiresubmissionstatement && this.assign.submissionstatement === undefined;
    // If received submission statement is empty, then it's not required.
    if (!this.assign.submissionstatement && this.assign.submissionstatement !== undefined) {
      this.assign.requiresubmissionstatement = 0;
    }
    this.canSubmit = !this.isSubmittedForGrading && !this.submittedOffline && !this.removedOffline && (lastAttempt.cansubmit || this.editedOffline && _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.canSubmitOffline(this.assign, lastAttempt));
    this.canEdit = !this.isSubmittedForGrading && lastAttempt.canedit && (!this.submittedOffline || !this.assign.submissiondrafts);
    this.isRemoveAvailable = _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.isRemoveSubmissionAvailable();
    // Get submission statement if needed.
    if (this.assign.requiresubmissionstatement && this.assign.submissiondrafts && this.submitId === this.currentUserId) {
      this.submissionStatement = this.assign.submissionstatement;
      this.acceptStatement = false;
    } else {
      this.submissionStatement = undefined;
      this.acceptStatement = true; // No submission statement, so it's accepted.
    }
    // Show error if submission statement should be shown but it couldn't be retrieved.
    this.showErrorStatementEdit = submissionStatementMissing && !this.assign.submissiondrafts && this.submitId === this.currentUserId;
    this.showErrorStatementSubmit = submissionStatementMissing && !!this.assign.submissiondrafts;
    this.userSubmission = _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionObjectFromAttempt(this.assign, lastAttempt);
    if (this.assign.maxattempts !== 1 && this.userSubmission) {
      this.currentAttemptNumber = this.userSubmission.attemptnumber + 1;
    }
    this.submissionStatusBadge = this.getSubmissionStatusBadge(this.userSubmission?.status, this.lastAttempt);
    if (this.assign.teamsubmission) {
      if (lastAttempt.submissiongroup) {
        // Get the name of the group.
        promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_19__.CoreGroups.getActivityAllowedGroups(this.assign.cmid).then(result => {
          const group = result.groups.find(group => group.id === lastAttempt.submissiongroup);
          if (group) {
            lastAttempt.submissiongroupname = group.name;
          }
          return;
        }));
      }
      // Get the members that need to submit.
      if (this.userSubmission?.status !== this.statusNew && lastAttempt.submissiongroupmemberswhoneedtosubmit) {
        lastAttempt.submissiongroupmemberswhoneedtosubmit.forEach(member => {
          if (!this.blindMarking) {
            promises.push(_features_user_services_user__WEBPACK_IMPORTED_MODULE_14__.CoreUser.getProfile(member, this.courseId).then(profile => {
              this.membersToSubmit.push(profile);
              return;
            }));
          }
        });
      }
    }
    // Get grading text and color.
    const translationId = _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionGradingStatusTranslationId(this.gradingStatus);
    this.gradingStatusBadge = translationId ? {
      translationId,
      color: _services_assign__WEBPACK_IMPORTED_MODULE_6__.AddonModAssign.getSubmissionGradingStatusColor(this.gradingStatus)
    } : undefined;
    // Get the submission plugins.
    if (this.userSubmission) {
      if (!this.assign.teamsubmission || !lastAttempt.submissiongroup || !this.assign.preventsubmissionnotingroup) {
        if (this.previousAttempt?.submission?.plugins && this.userSubmission.status === this.statusReopened) {
          // Get latest attempt if available.
          this.submissionPlugins = this.previousAttempt.submission.plugins;
        } else {
          this.submissionPlugins = this.userSubmission.plugins || [];
        }
      }
    }
    return promises;
  }
  /**
   * Function called when the time is up.
   */
  timeUp() {
    this.timeLimitFinished = true;
  }
  /**
   * Open the grade modal.
   */
  openGrade() {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModAssignEditFeedbackModalComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_assign_components_edit-feedback-modal_edit-feedback-modal_ts").then(__webpack_require__.bind(__webpack_require__, /*! @addons/mod/assign/components/edit-feedback-modal/edit-feedback-modal */ 66469));
      const newData = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_30__.CoreModals.openModal({
        component: AddonModAssignEditFeedbackModalComponent,
        componentProps: {
          assign: _this10.assign,
          moduleId: _this10.moduleId,
          courseId: _this10.courseId,
          submitId: _this10.submitId,
          blindId: _this10.blindId,
          feedback: _this10.feedback,
          userSubmission: _this10.userSubmission,
          gradingStatus: _this10.gradingStatus
        }
      });
      if (newData === true) {
        _this10.invalidateAndRefresh(true);
      }
    })();
  }
  /**
   * Get grader user info.
   *
   * @param graderId Grader id to get the grader from.
   * @returns Promise resolved with the grader user info or undefined if not found.
   */
  getGrader(graderId) {
    var _this11 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!graderId || graderId <= 0) {
        return;
      }
      return yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_25__.CorePromiseUtils.ignoreErrors(_features_user_services_user__WEBPACK_IMPORTED_MODULE_14__.CoreUser.getProfile(graderId, _this11.courseId));
    })();
  }
  /**
   * Check if the grade uses advanced grading.
   *
   * @param gradeForDisplay Grade to check.
   * @returns Whether it uses advanced grading.
   */
  getAdvancedGrade(gradeForDisplay) {
    // Check if the grade uses advanced grading.
    return !!gradeForDisplay && gradeForDisplay.includes('class="advancedgrade"');
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.syncObserver.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignSubmissionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignSubmissionComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵdefineComponent"]({
    type: AddonModAssignSubmissionComponent,
    selectors: [["addon-mod-assign-submission"]],
    viewQuery: function AddonModAssignSubmissionComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵviewQuerySignal"](ctx.submissionComponents, _submission_plugin_submission_plugin__WEBPACK_IMPORTED_MODULE_20__.AddonModAssignSubmissionPluginComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      courseId: "courseId",
      moduleId: "moduleId",
      submitId: "submitId",
      blindId: "blindId"
    },
    decls: 4,
    vars: 3,
    consts: [[3, "hideUntil"], [1, "list-item-limited-width"], ["collapsible-footer", "", "slot", "fixed", "appearOnBottom", ""], ["type", "danger", 3, "message"], ["core-user-link", "", 1, "ion-text-wrap", 3, "userId", "courseId"], [1, "ion-text-wrap"], [1, "divider"], [1, "big"], [3, "class"], [1, "ion-text-wrap", 3, "submissioneditable", "submissionnoteditable"], [3, "assign", "submission", "plugin", 4, "ngFor", "ngForOf"], [1, "adaptable-buttons-row"], [1, "addon-mod_assign-attempts-summary"], ["slot", "start", 3, "user", "linkProfile"], [1, "item-heading"], [1, "core-groupname"], ["contextLevel", "course", 3, "text", "contextInstanceId", "wsNotFiltered"], [1, "text-danger"], [1, "ion-text-wrap", "ion-text-start", 3, "color"], [3, "innerHTML"], ["mode", "basic", "timeUpText", "00:00:00", 3, "endTime", "timeLeftClassThreshold", "underTimeClassThresholds"], ["mode", "basic", "timeUpText", "00:00:00", 3, "finished", "endTime", "timeLeftClassThreshold", "underTimeClassThresholds"], [3, "assign", "submission", "plugin"], ["expand", "block", "fill", "outline", 1, "ion-margin", "ion-text-wrap", 3, "click"], ["name", "fas-pen", "slot", "start", "aria-hidden", "true"], ["fill", "outline", "expand", "block", 1, "ion-margin", "ion-text-wrap"], ["fill", "outline", "expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "click"], ["name", "fas-trash", "color", "danger", "slot", "start", "aria-hidden", "true"], [1, "ion-text-wrap", "core-grading-summary"], [1, "core-grading-summary-grade"], ["name", "fas-triangle-exclamation", "color", "danger", "aria-hidden", "true"], [3, "text", "filter"], [1, "core-grading-summary-penalty"], ["slot", "end", 3, "ariaLabel"], ["slot", "end", 3, "click", "ariaLabel"], ["name", "fas-magnifying-glass", "slot", "icon-only", "aria-hidden", "true"], [3, "assign", "submission", "userId", "plugin", "markerFeedbacks"], [1, "ion-text-wrap", "grader", 3, "detail"], ["core-user-link", "", 1, "flex", "ion-align-items-center", 3, "userId", "courseId"], [3, "user", "linkProfile"], [1, "striped"], ["toggleIconSlot", "start", 3, "value"], ["slot", "header", "lines", "none", 1, "ion-text-wrap", "addon-mod_assign-attempt-title"], ["slot", "content", 1, "addon-mod_assign-attempt-details"], ["core-user-link", "", 1, "ion-text-wrap", "grader", 3, "userId", "courseId", "detail"], [3, "assign", "submission", "userId", "plugin", 4, "ngFor", "ngForOf"], ["type", "info", 3, "message"], [1, "flex"], [3, "assign", "submission", "userId", "plugin"], ["buttons", ""], ["fill", "outline", "core-link", "", 3, "href", "showBrowserWarning"], ["name", "fas-up-right-from-square", "slot", "end", "aria-hidden", "true"], [3, "courseId", "currentModuleId"], ["expand", "block", 1, "ion-text-wrap"], ["type", "warning", 3, "message"], ["expand", "block", 1, "ion-text-wrap", 3, "click"], [1, "core-danger-item", "ion-text-wrap"], ["expand", "block", 1, "ion-margin", "ion-text-wrap"], ["expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "click"], [1, "ion-padding-horizontal"], [4, "ngFor", "ngForOf"], ["expand", "block", "core-link", "", 3, "href", "showBrowserWarning"], [1, "core-danger-item"], ["name", "submissionstatement", 3, "ngModelChange", "ngModel"], ["expand", "block", 1, "ion-text-wrap", "ion-no-margin", "ion-margin-bottom", 3, "click"], ["name", "fas-circle-info", "color", "info", "aria-hidden", " true"]],
    template: function AddonModAssignSubmissionComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementStart"](0, "core-loading", 0)(1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](2, AddonModAssignSubmissionComponent_Conditional_2_Template, 24, 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditionalCreate"](3, AddonModAssignSubmissionComponent_Conditional_3_Template, 3, 2, "div", 2);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx.assign ? 2 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵconditional"](ctx.assign && ctx.loaded && (!ctx.isSubmittedForGrading || ctx.canGrade) ? 3 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_28__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_33__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_34__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_34__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonAccordion, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonAccordionGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonCardHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonCardTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonCheckbox, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_35__.BooleanValueAccessor, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_36__.CoreAlertCardComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_37__.CoreLoadingComponent, _core_components_timer_timer__WEBPACK_IMPORTED_MODULE_38__.CoreTimerComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_39__.CoreUserAvatarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_40__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_41__.CoreFormatTextDirective, _core_directives_link__WEBPACK_IMPORTED_MODULE_42__.CoreLinkDirective, _core_directives_user_link__WEBPACK_IMPORTED_MODULE_43__.CoreUserLinkDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_44__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_45__.CoreUpdateNonReactiveAttributesDirective, _submission_plugin_submission_plugin__WEBPACK_IMPORTED_MODULE_20__.AddonModAssignSubmissionPluginComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_29__.CoreCourseModuleNavigationComponent, _feedback_plugin_feedback_plugin__WEBPACK_IMPORTED_MODULE_27__.AddonModAssignFeedbackPluginComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_46__.TranslatePipe, _core_pipes_duration__WEBPACK_IMPORTED_MODULE_47__.CoreDurationPipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_48__.CoreFormatDatePipe],
    styles: ["\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n[_nghost-%COMP%]     ion-item.latesubmission, \n[_nghost-%COMP%]     ion-item.overdue {\n  border-bottom: 3px solid var(--danger) !important;\n}\n[_nghost-%COMP%]     ion-item.latesubmission ion-icon, \n[_nghost-%COMP%]     ion-item.overdue ion-icon {\n  color: var(--danger);\n}\n[_nghost-%COMP%]     ion-item.earlysubmission {\n  border-bottom: 3px solid var(--success) !important;\n}\n[_nghost-%COMP%]     ion-item.earlysubmission ion-icon {\n  color: var(--success);\n}\n[_nghost-%COMP%]     ion-item.submissioneditable p {\n  color: var(--danger);\n}\n[_nghost-%COMP%]     .core-grading-summary .advancedgrade {\n  display: none;\n}\n[_nghost-%COMP%]     .core-grading-summary-grade {\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n}\n[_nghost-%COMP%]     .core-grading-summary-grade ion-icon {\n  flex-shrink: 0;\n}\n[_nghost-%COMP%]     .core-grading-summary-grade .penalty-indicator-icon {\n  display: none;\n}\n[_nghost-%COMP%]     .core-grading-summary-penalty {\n  color: var(--danger);\n  font-size: 0.75em;\n}\n[_nghost-%COMP%]     ion-badge {\n  margin-left: 2px;\n  margin-right: 2px;\n}\n[_nghost-%COMP%]     core-timer.core-timer-under-300 {\n  --timer-background: var(--danger-tint);\n  --timer-text-color: var(--danger-shade);\n}\n[_nghost-%COMP%]     core-timer.core-timer-under-900 {\n  --timer-background: var(--warning-tint);\n  --timer-text-color: var(--warning-shade);\n}\n[_nghost-%COMP%]     ion-accordion-group h3 {\n  font: var(--mdl-typography-subtitle-font-md);\n}\n[_nghost-%COMP%]     ion-accordion-group h4 {\n  font: var(--mdl-typography-subtitle-font-sm);\n}\n[_nghost-%COMP%]     .grader {\n  --core-avatar-size: 32px;\n}\n[_nghost-%COMP%]     p.collapse-content {\n  --gradient-size: 20px;\n  overflow: hidden;\n  min-height: 32px;\n  max-height: 120px;\n  position: relative;\n}\n[_nghost-%COMP%]     p.collapse-content:before {\n  content: \"\";\n  height: 100%;\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  background: linear-gradient(to bottom, rgba(var(--background-gradient-rgb), 0) calc(100% - var(--gradient-size)), rgba(var(--background-gradient-rgb), 1) calc(100% - 4px));\n  z-index: 6;\n}\n\nion-checkbox[name=submissionstatement][_ngcontent-%COMP%]   core-format-text[_ngcontent-%COMP%] {\n  display: inline;\n}\n\n:root.dark[_nghost-%COMP%]     ion-item.submissioneditable p, :root.dark   [_nghost-%COMP%]     ion-item.submissioneditable p {\n  color: var(--danger-tint);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuc3RyaW5nLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuY29sb3Iuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmZ1bmN0aW9ucy5mb250LnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5taXhpbnMuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmNvbXBvbmVudHMubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9jdXN0b20ubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvZ2xvYmFscy5jdXN0b20uc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnZhcmlhYmxlcy5zY3NzIiwid2VicGFjazovLy4vc3JjL2FkZG9ucy9tb2QvYXNzaWduL2NvbXBvbmVudHMvc3VibWlzc2lvbi9zdWJtaXNzaW9uLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7RUFBQTtBQ0lBOzs7OztFQUFBO0FDREE7Ozs7O0VBQUE7QUNIQTs7Ozs7RUFBQTtBQVlBOzs7Ozs7O0VBQUE7QUFZQTs7Ozs7OztFQUFBO0FBZUE7Ozs7Ozs7RUFBQTtBQWVBOzs7Ozs7OztFQUFBO0FDbERBOzs7OztFQUFBO0FBT0E7Ozs7Ozs7Ozs7RUFBQTtBQWlCQTs7Ozs7Ozs7OztFQUFBO0FDMUJBOzs7OztFQUFBO0FDR0E7Ozs7RUFBQTtBQXVOQTs7RUFBQTtBQzVOQTs7OztFQUFBO0FDQUE7Ozs7RUFBQTtBQWtFQTs7OztFQUFBO0FDOURJOztFQUVJLGlEQUFBO0FBOEdSO0FBN0dROztFQUNJLG9CQUFBO0FBZ0haO0FBNUdJO0VBQ0ksa0RBQUE7QUE4R1I7QUE3R1E7RUFDSSxxQkFBQTtBQStHWjtBQTNHSTtFQUNJLG9CQUFBO0FBNkdSO0FBMUdJO0VBQ0ksYUFBQTtBQTRHUjtBQXpHSTtFQUNJLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7QUEyR1I7QUF6R1E7RUFDSSxjQUFBO0FBMkdaO0FBeEdRO0VBQ0ksYUFBQTtBQTBHWjtBQXRHSTtFQUNJLG9CQUFBO0VBQ0EsaUJBQUE7QUF3R1I7QUFyR0k7RUFDSSxnQkFBQTtFQUNBLGlCQUFBO0FBdUdSO0FBbkdRO0VBQ0ksc0NBQUE7RUFDQSx1Q0FBQTtBQXFHWjtBQWxHUTtFQUNJLHVDQUFBO0VBQ0Esd0NBQUE7QUFvR1o7QUEvRlE7RUFDSSw0Q0FBQTtBQWlHWjtBQS9GUTtFQUNJLDRDQUFBO0FBaUdaO0FBN0ZJO0VBQ0ksd0JBQUE7QUErRlI7QUE1Rkk7RUFDSSxxQkFBQTtFQUVBLGdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxpQkFBQTtFQUNBLGtCQUFBO0FBNkZSO0FBM0ZRO0VBQ0ksV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFTDBXVixTS3pXcUM7RUwrVGpDLE9LL1RvQztFTGdVcEMsUUtoVThCO0VBQ3hCLDJLQUFBO0VBQ0EsVUFBQTtBQStGWjs7QUExRkE7RUFDSSxlQUFBO0FBNkZKOztBQXpGSTtFQUNJLHlCQUFBO0FBNEZSIiwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiBBcHAgR2xvYmFsIHZhcmlhYmxlcyBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBQbGFjZSBoZXJlIHRoZSBkaWZmZXJlbnQgZmlsZXMgeW91IHNob3VsZCBpbXBvcnQgdG8gdXNlIGdsb2JhbCB2YXJpYWJsZXMuXG4gKi9cblxuJGZvbnQtcGF0aDogXCIuLi9hc3NldHMvZm9udHNcIjtcbiRhc3NldHMtcGF0aDogXCIuLi9hc3NldHNcIjtcblxuQGltcG9ydCBcIi4vaGVscGVycy9oZWxwZXJzXCI7XG5AaW1wb3J0IFwiLi9nbG9iYWxzLmN1c3RvbVwiO1xuQGltcG9ydCBcIi4vZ2xvYmFscy52YXJpYWJsZXNcIjtcbiIsIkB1c2UgXCJzYXNzOmxpc3RcIjtcbkB1c2UgXCJzYXNzOnN0cmluZ1wiO1xuQHVzZSBcInNhc3M6bWV0YVwiO1xuXG4vKipcbiAqIEltcG9ydGVkIGlvbmljIHN0cmluZyBmdW5jdGlvbnMgZm9yIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEV4dHJhY3RlZCBmcm9tXG4gKiBodHRwczovL2dpdGh1Yi5jb20vaW9uaWMtdGVhbS9pb25pYy1mcmFtZXdvcmsvYmxvYi9tYWluL2NvcmUvc3JjL3RoZW1lcy9pb25pYy5mdW5jdGlvbnMuc3RyaW5nLnNjc3NcbiAqL1xuXG5cbi8vIFN0cmluZyBVdGlsaXR5IEZ1bmN0aW9uc1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuLy8gU3RyaW5nIFJlcGxhY2UgRnVuY3Rpb25cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBmdW5jdGlvbiBzdHItcmVwbGFjZSgkc3RyaW5nLCAkc2VhcmNoLCAkcmVwbGFjZTogXCJcIikge1xuICAkaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc2VhcmNoKTtcblxuICBAaWYgJGluZGV4IHtcbiAgICBAcmV0dXJuIHN0cmluZy5zbGljZSgkc3RyaW5nLCAxLCAkaW5kZXggLSAxKSArICRyZXBsYWNlICsgc3RyLXJlcGxhY2Uoc3RyaW5nLnNsaWNlKCRzdHJpbmcsICRpbmRleCArIHN0cmluZy5sZW5ndGgoJHNlYXJjaCkpLCAkc2VhcmNoLCAkcmVwbGFjZSk7XG4gIH1cblxuICBAcmV0dXJuICRzdHJpbmc7XG59XG5cbi8vIFN0cmluZyBTcGxpdCBGdW5jdGlvblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuXG5AZnVuY3Rpb24gc3RyLXNwbGl0KCRzdHJpbmcsICRzZXBhcmF0b3IpIHtcbiAgLy8gZW1wdHkgYXJyYXkvbGlzdFxuICAkc3BsaXQtYXJyOiAoKTtcbiAgLy8gZmlyc3QgaW5kZXggb2Ygc2VwYXJhdG9yIGluIHN0cmluZ1xuICAkaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc2VwYXJhdG9yKTtcbiAgLy8gbG9vcCB0aHJvdWdoIHN0cmluZ1xuICBAd2hpbGUgJGluZGV4ICE9IG51bGwge1xuICAgIC8vIGdldCB0aGUgc3Vic3RyaW5nIGZyb20gdGhlIGZpcnN0IGNoYXJhY3RlciB0byB0aGUgc2VwYXJhdG9yXG4gICAgJGl0ZW06IHN0cmluZy5zbGljZSgkc3RyaW5nLCAxLCAkaW5kZXggLSAxKTtcbiAgICAvLyBwdXNoIGl0ZW0gdG8gYXJyYXlcbiAgICAkc3BsaXQtYXJyOiBsaXN0LmFwcGVuZCgkc3BsaXQtYXJyLCAkaXRlbSk7XG4gICAgLy8gcmVtb3ZlIGl0ZW0gYW5kIHNlcGFyYXRvciBmcm9tIHN0cmluZ1xuICAgICRzdHJpbmc6IHN0cmluZy5zbGljZSgkc3RyaW5nLCAkaW5kZXggKyAxKTtcbiAgICAvLyBmaW5kIG5ldyBpbmRleCBvZiBzZXBhcmF0b3JcbiAgICAkaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc2VwYXJhdG9yKTtcbiAgfVxuICAvLyBhZGQgdGhlIHJlbWFpbmluZyBzdHJpbmcgdG8gbGlzdCAodGhlIGxhc3QgaXRlbSlcbiAgJHNwbGl0LWFycjogbGlzdC5hcHBlbmQoJHNwbGl0LWFyciwgJHN0cmluZyk7XG5cbiAgQHJldHVybiAkc3BsaXQtYXJyO1xufVxuXG5cbi8vIFN0cmluZyBFeHRyYWN0IEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AZnVuY3Rpb24gc3RyLWV4dHJhY3QoJHN0cmluZywgJHN0YXJ0LCAkZW5kKSB7XG4gICRzdGFydC1pbmRleDogc3RyaW5nLmluZGV4KCRzdHJpbmcsICRzdGFydCk7XG5cbiAgQGlmICRzdGFydC1pbmRleCB7XG4gICAgJHBvc3Q6IHN0cmluZy5zbGljZSgkc3RyaW5nLCAkc3RhcnQtaW5kZXggKyBzdHJpbmcubGVuZ3RoKCRzdGFydCkpO1xuICAgICRlbmQtaW5kZXg6IHN0cmluZy5pbmRleCgkcG9zdCwgJGVuZCk7XG5cbiAgICBAaWYgJGVuZC1pbmRleCB7XG4gICAgICBAcmV0dXJuIHN0cmluZy5zbGljZSgkcG9zdCwgMSwgJGVuZC1pbmRleCAtIDEpO1xuICAgIH1cbiAgfVxuXG4gIEByZXR1cm4gbnVsbDtcbn1cblxuXG4vLyBTdHJpbmcgQ29udGFpbnMgRnVuY3Rpb25cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBmdW5jdGlvbiBzdHItY29udGFpbnMoJHN0cmluZywgJG5lZWRsZSkge1xuICBAaWYgKG1ldGEudHlwZS1vZigkc3RyaW5nKSA9PSBzdHJpbmcpIHtcbiAgICBAcmV0dXJuIHN0cmluZy5pbmRleCgkc3RyaW5nLCAkbmVlZGxlKSAhPSBudWxsO1xuICB9XG5cbiAgQHJldHVybiBmYWxzZTtcbn1cblxuXG4vLyBVUkwgRW5jb2RlIEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AZnVuY3Rpb24gdXJsLWVuY29kZSgkdmFsKSB7XG4gICRzcGFjZXM6IHN0ci1yZXBsYWNlKCR2YWwsIFwiIFwiLCBcIiUyMFwiKTtcbiAgJGVuY29kZWQ6IHN0ci1yZXBsYWNlKCRzcGFjZXMsIFwiI1wiLCBcIiUyM1wiKTtcbiAgQHJldHVybiAkZW5jb2RlZDtcbn1cblxuXG4vLyBBZGQgUm9vdCBTZWxlY3RvclxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIEFkZHMgYSByb290IHNlbGVjdG9yIHVzaW5nIGhvc3QgYmFzZWQgb24gdGhlIHNlbGVjdG9yIHBhc3NlZFxuLy8gJHJvb3Q6IFRoZSBzZWxlY3RvciB0aGF0IG5lZWRzIHRvIGJlIHVwZGF0ZWQgdG8gaW5jbHVkZSB0aGUgJGFkZEhvc3RTZWxlY3Rvci5cbi8vIC0gRXhhbXBsZTogaW9uLWJ1dHRvblxuLy8gJGFkZEhvc3RTZWxlY3RvcjogVGhlIHNlbGVjdG9yIHRoYXQgaXMgdXNlZCB0byBhZGQgdGhlIGhvc3QgdG8gdGhlICRyb290IHNlbGVjdG9yLlxuLy8gLSBFeGFtcGxlOiBbZGlyPXJ0bF1cbi8vICR1c2VIb3N0Q29udGV4dDogV2hldGhlciB0byB1c2UgaG9zdC1jb250ZXh0IG9yIG5vdC4gRGVmYXVsdHMgdG8gdHJ1ZS5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblxuQGZ1bmN0aW9uIGFkZC1yb290LXNlbGVjdG9yKCRyb290LCAkYWRkSG9zdFNlbGVjdG9yLCAkdXNlSG9zdENvbnRleHQ6IHRydWUpIHtcbiAgJHNlbGVjdG9yczogc3RyLXNwbGl0KCRyb290LCBcIixcIik7XG5cbiAgJGxpc3Q6ICgpO1xuXG4gIEBlYWNoICRzZWxlY3RvciBpbiAkc2VsZWN0b3JzIHtcbiAgICAvLyBJZiB0aGUgc2VsZWN0b3IgY29udGFpbnMgOmhvc3QoIGl0IG1lYW5zIGl0IGlzIHRhcmdldGluZyBhIGNsYXNzIG9uIHRoZSBob3N0XG4gICAgLy8gZWxlbWVudCBzbyB3ZSBuZWVkIHRvIGNoYW5nZSBob3cgd2UgdGFyZ2V0IGl0OlxuICAgIC8vIEV4YW1wbGUgd2l0aCBgdXNlSG9zdENvbnRleHQ9dHJ1ZWBcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0KC5maXhlZClcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pOmhvc3QoLmZpeGVkKVxuICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSkuZml4ZWRcbiAgICAvLyAtLS1cbiAgICAvLyBFeGFtcGxlIHdpdGggYHVzZUhvc3RDb250ZXh0PWZhbHNlYFxuICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3QoLmZpeGVkKVwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAvLyAtLT4gOmhvc3QoLmZpeGVkOmRpcihydGwpKVxuICAgIEBpZiBzdHItY29udGFpbnMoJHNlbGVjdG9yLCBcIjpob3N0KFwiKSB7XG4gICAgICBAaWYgJHVzZUhvc3RDb250ZXh0IHtcbiAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdCguZml4ZWQpXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSk6aG9zdCguZml4ZWQpXG4gICAgICAgICRzaGFkb3ctZWxlbWVudDogc3RyLXJlcGxhY2UoJHNlbGVjdG9yLCBcIjpob3N0KFwiLCBcIjpob3N0LWNvbnRleHQoI3skYWRkSG9zdFNlbGVjdG9yfSk6aG9zdChcIik7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgJHNoYWRvdy1lbGVtZW50LCBjb21tYSk7XG4gICAgICB9XG5cbiAgICAgICRuZXctZWxlbWVudDogKCk7XG4gICAgICAkZWxlbWVudHM6IHN0ci1zcGxpdCgkc2VsZWN0b3IsIFwiIFwiKTtcblxuICAgICAgQGVhY2ggJGVsZW1lbnQgaW4gJGVsZW1lbnRzIHtcbiAgICAgICAgQGlmIHN0ci1jb250YWlucygkZWxlbWVudCwgXCI6aG9zdChcIikge1xuICAgICAgICAgICRzY29wZWQtZWxlbWVudDogJGVsZW1lbnQ7XG5cbiAgICAgICAgICAvLyBSZXBsYWNlIHRoZSA6aG9zdCggYW5kICkgc28gYWxsIHdlIGhhdmUgbGVmdCBpcyB0aGUgY2xhc3NcbiAgICAgICAgICAvLyBpbnNpZGUgb2YgaXQ6XG4gICAgICAgICAgLy8gOmhvc3QoLmZpeGVkKSAtPiAuZml4ZWRcbiAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzY29wZWQtZWxlbWVudCwgXCIpXCIsIFwiXCIpO1xuICAgICAgICAgICRzY29wZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJHNjb3BlZC1lbGVtZW50LCBcIjpob3N0KFwiLCBcIlwiKTtcblxuICAgICAgICAgIC8vIEFkZCB0aGUgY2xhc3MgYmFjayBpbnNpZGUgb2YgaG9zdCB3aXRoIHRoZSBhZGRIb3N0U2VsZWN0b3I6XG4gICAgICAgICAgQGlmICR1c2VIb3N0Q29udGV4dCB7XG4gICAgICAgICAgICAvLyAuZml4ZWQgLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pLmZpeGVkXG4gICAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzY29wZWQtZWxlbWVudCwgJHNjb3BlZC1lbGVtZW50LCBcIjpob3N0LWNvbnRleHQoI3skYWRkSG9zdFNlbGVjdG9yfSkjeyRzY29wZWQtZWxlbWVudH1cIik7XG4gICAgICAgICAgfSBAZWxzZSB7XG4gICAgICAgICAgICAvLyAuZml4ZWQgLT4gOmhvc3QoLmZpeGVkOmRpcihydGwpKVxuICAgICAgICAgICAgJHNjb3BlZC1lbGVtZW50OiBzdHItcmVwbGFjZSgkc2NvcGVkLWVsZW1lbnQsICRzY29wZWQtZWxlbWVudCwgXCI6aG9zdCgjeyRzY29wZWQtZWxlbWVudH0jeyRhZGRIb3N0U2VsZWN0b3J9KVwiKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0KC5maXhlZClcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pLmZpeGVkXG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCI6aG9zdCguZml4ZWQpXCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCguZml4ZWQ6ZGlyKHJ0bCkpXG4gICAgICAgICAgJG5ldy1lbGVtZW50OiBsaXN0LmFwcGVuZCgkbmV3LWVsZW1lbnQsICRzY29wZWQtZWxlbWVudCwgc3BhY2UpO1xuICAgICAgICB9IEBlbHNlIHtcbiAgICAgICAgICAvLyBBZGQgYmFjayBhbnkgc2VsZWN0b3JzIHRoYXQgZm9sbG93ZWQgdGhlIGhvc3RcbiAgICAgICAgICAvLyBhZnRlciB0cmFuc2Zvcm1pbmcgdGhlIGZpcnN0IHNlbGVjdG9yOlxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3QoLmZpeGVkKSA6OnNsb3R0ZWQoaW9uLWljb24pXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKTpob3N0KC5maXhlZCkgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSkuZml4ZWQgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3QoLmZpeGVkKSA6OnNsb3R0ZWQoaW9uLWljb24pXCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCguZml4ZWQ6ZGlyKHJ0bCkpIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAkbmV3LWVsZW1lbnQ6IGxpc3QuYXBwZW5kKCRuZXctZWxlbWVudCwgJGVsZW1lbnQsIHNwYWNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsICRuZXctZWxlbWVudCwgY29tbWEpO1xuICAgIC8vIElmIHRoZSBzZWxlY3RvciBjb250YWlucyA6aG9zdCB3aXRob3V0IGEgcGFyYW50aGVzZXNcbiAgICAvLyBpdCBtZWFucyBpdCBpcyB0YXJnZXRpbmcganVzdCB0aGUgaG9zdFxuICAgIC8vIGVsZW1lbnQgc28gd2UgY2FuIGNoYW5nZSBpdCB0byBsb29rIGZvciBob3N0LWNvbnRleHRcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0XCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKVxuICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3RcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgLy8gLS0+IDpob3N0KDpkaXIocnRsKSlcbiAgICB9IEBlbHNlIGlmIHN0ci1jb250YWlucygkc2VsZWN0b3IsIFwiOmhvc3RcIikge1xuICAgICAgJG5ldy1lbGVtZW50OiAoKTtcbiAgICAgICRlbGVtZW50czogc3RyLXNwbGl0KCRzZWxlY3RvciwgXCIgXCIpO1xuXG4gICAgICBAZWFjaCAkZWxlbWVudCBpbiAkZWxlbWVudHMge1xuICAgICAgICBAaWYgc3RyLWNvbnRhaW5zKCRlbGVtZW50LCBcIjpob3N0XCIpIHtcbiAgICAgICAgICAkdXBkYXRlZC1lbGVtZW50OiAnJztcblxuICAgICAgICAgIC8vIFJlcGxhY2UgdGhlIDpob3N0IHdpdGggdGhlIGFkZEhvc3RTZWxlY3RvcjpcbiAgICAgICAgICBAaWYgJHVzZUhvc3RDb250ZXh0IHtcbiAgICAgICAgICAgIC8vIDpob3N0IC0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKVxuICAgICAgICAgICAgJHVwZGF0ZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJGVsZW1lbnQsIFwiOmhvc3RcIiwgXCI6aG9zdC1jb250ZXh0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pXCIpO1xuICAgICAgICAgIH0gQGVsc2Uge1xuICAgICAgICAgICAgLy8gOmhvc3QgLT4gOmhvc3QoOmRpcihydGwpKVxuICAgICAgICAgICAgJHVwZGF0ZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJGVsZW1lbnQsIFwiOmhvc3RcIiwgXCI6aG9zdCgjeyRhZGRIb3N0U2VsZWN0b3J9KVwiKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBBZGQgdGhlIGZpbmFsIHNlbGVjdG9yIGFmdGVyIGFsbCB0cmFuc2Zvcm1hdGlvbnM6XG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdFwiLCBcIltkaXI9cnRsXVwiKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSlcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0XCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCg6ZGlyKHJ0bCkpXG4gICAgICAgICAgJG5ldy1lbGVtZW50OiBsaXN0LmFwcGVuZCgkbmV3LWVsZW1lbnQsICR1cGRhdGVkLWVsZW1lbnQsIHNwYWNlKTtcbiAgICAgICAgfSBAZWxzZSB7XG4gICAgICAgICAgLy8gQWRkIGJhY2sgYW55IHNlbGVjdG9ycyB0aGF0IGZvbGxvd2VkIHRoZSBob3N0XG4gICAgICAgICAgLy8gYWZ0ZXIgdHJhbnNmb3JtaW5nIHRoZSBmaXJzdCBzZWxlY3RvcjpcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0IDo6c2xvdHRlZChpb24taWNvbilcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0IDo6c2xvdHRlZChpb24taWNvbilcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgICAgICAgLy8gLS0+IDpob3N0KDpkaXIocnRsKSkgOjpzbG90dGVkKGlvbi1pY29uKVxuICAgICAgICAgICRuZXctZWxlbWVudDogbGlzdC5hcHBlbmQoJG5ldy1lbGVtZW50LCAkZWxlbWVudCwgc3BhY2UpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgJG5ldy1lbGVtZW50LCBjb21tYSk7XG4gICAgLy8gSWYgdGhlIHNlbGVjdG9yIGRvZXMgbm90IGNvbnRhaW4gaG9zdCBhdCBhbGwgaXQgaXMgZWl0aGVyIGEgc2hhZG93XG4gICAgLy8gb3Igbm9ybWFsIGVsZW1lbnQgc28gbGlzdC5hcHBlbmQgYm90aCB0aGUgYWRkSG9zdFNlbGVjdG9yIGFuZCBob3N0LWNvbnRleHRcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcImlvbi1jb21wb25lbnRcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pIGlvbi1jb21wb25lbnRcbiAgICAvLyAtLT4gW2Rpcj1ydGxdIGlvbi1jb21wb25lbnRcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcImlvbi1jb21wb25lbnRcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgLy8gLS0+IGlvbi1jb21wb25lbnQ6ZGlyKHJ0bClcbiAgICB9IEBlbHNlIHtcbiAgICAgIEBpZiAoJHVzZUhvc3RDb250ZXh0KSB7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgXCI6aG9zdC1jb250ZXh0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pICN7JHNlbGVjdG9yfVwiLCBjb21tYSk7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgXCIjeyRhZGRIb3N0U2VsZWN0b3J9ICN7JHNlbGVjdG9yfVwiLCBjb21tYSk7XG4gICAgICB9IEBlbHNlIHtcbiAgICAgICAgJGxpc3Q6IGxpc3QuYXBwZW5kKCRsaXN0LCBcIiN7JHNlbGVjdG9yfSN7JGFkZEhvc3RTZWxlY3Rvcn1cIiwgY29tbWEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIEByZXR1cm4gJGxpc3Q7XG59XG4iLCJAdXNlIFwic2Fzczpjb2xvclwiO1xuQHVzZSBcInNhc3M6bWFwXCI7XG5cbi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgY29sb3IgZnVuY3Rpb25zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy90aGVtZXMvaW9uaWMuZnVuY3Rpb25zLmNvbG9yLnNjc3NcbiAqL1xuXG4vLyBHZXRzIHRoZSBhY3RpdmUgY29sb3IncyBjc3MgdmFyaWFibGUgZnJvbSBhIHZhcmlhdGlvbi4gQWxwaGEgaXMgb3B0aW9uYWwuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuLy8gRXhhbXBsZSB1c2FnZTpcbi8vIGN1cnJlbnQtY29sb3IoYmFzZSkgPT4gdmFyKC0taW9uLWNvbG9yLWJhc2UpXG4vLyBjdXJyZW50LWNvbG9yKGNvbnRyYXN0LCAwLjEpID0+IHJnYmEodmFyKC0taW9uLWNvbG9yLWNvbnRyYXN0LXJnYiksIDAuMSlcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gY3VycmVudC1jb2xvcigkdmFyaWF0aW9uLCAkYWxwaGE6IG51bGwpIHtcbiAgQGlmICRhbHBoYSA9PSBudWxsIHtcbiAgICBAcmV0dXJuIHZhcigtLWlvbi1jb2xvci0jeyR2YXJpYXRpb259KTtcbiAgfSBAZWxzZSB7XG4gICAgQHJldHVybiByZ2JhKHZhcigtLWlvbi1jb2xvci0jeyR2YXJpYXRpb259LXJnYiksICN7JGFscGhhfSk7XG4gIH1cbn1cblxuLy8gR2V0cyB0aGUgc3BlY2lmaWMgY29sb3IncyBjc3MgdmFyaWFibGUgZnJvbSB0aGUgbmFtZSBhbmQgdmFyaWF0aW9uLiBBbHBoYS9yZ2IgYXJlIG9wdGlvbmFsLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIEV4YW1wbGUgdXNhZ2U6XG4vLyBpb24tY29sb3IocHJpbWFyeSwgYmFzZSkgPT4gdmFyKC0taW9uLWNvbG9yLXByaW1hcnksICMzODgwZmYpXG4vLyBpb24tY29sb3Ioc2Vjb25kYXJ5LCBjb250cmFzdCkgPT4gdmFyKC0taW9uLWNvbG9yLXNlY29uZGFyeS1jb250cmFzdClcbi8vIGlvbi1jb2xvcihwcmltYXJ5LCBiYXNlLCAwLjUpID0+IHJnYmEodmFyKC0taW9uLWNvbG9yLXByaW1hcnktcmdiLCA1NiwgMTI4LCAyNTUpLCAwLjUpXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGlvbi1jb2xvcigkbmFtZSwgJHZhcmlhdGlvbiwgJGFscGhhOiBudWxsLCAkcmdiOiBudWxsKSB7XG4gICR2YWx1ZXM6IG1hcC5nZXQoJGNvbG9ycywgJG5hbWUpO1xuICAkdmFsdWU6IG1hcC5nZXQoJHZhbHVlcywgJHZhcmlhdGlvbik7XG4gICR2YXJpYWJsZTogLS1pb24tY29sb3ItI3skbmFtZX0tI3skdmFyaWF0aW9ufTtcblxuICBAaWYgKCR2YXJpYXRpb24gPT0gYmFzZSkge1xuICAgICR2YXJpYWJsZTogLS1pb24tY29sb3ItI3skbmFtZX07XG4gIH1cblxuICBAaWYgKCRhbHBoYSkge1xuICAgICR2YWx1ZTogY29sb3ItdG8tcmdiLWxpc3QoJHZhbHVlKTtcbiAgICBAcmV0dXJuIHJnYmEodmFyKCN7JHZhcmlhYmxlfS1yZ2IsICR2YWx1ZSksICRhbHBoYSk7XG4gIH1cbiAgQGlmICgkcmdiKSB7XG4gICAgJHZhbHVlOiBjb2xvci10by1yZ2ItbGlzdCgkdmFsdWUpO1xuICAgICR2YXJpYWJsZTogI3skdmFyaWFibGV9LXJnYjtcbiAgfVxuXG4gIEByZXR1cm4gdmFyKCN7JHZhcmlhYmxlfSwgJHZhbHVlKTtcbn1cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIGJsYWNrIHRvIGNyZWF0ZSBpdHMgc2hhZGUuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGdldC1jb2xvci1zaGFkZSgkY29sb3IpIHtcbiAgQHJldHVybiBjb2xvci5taXgoIzAwMCwgJGNvbG9yLCAxMiUpO1xufVxuXG4vLyBNaXhlcyBhIGNvbG9yIHdpdGggd2hpdGUgdG8gY3JlYXRlIGl0cyB0aW50LlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBnZXQtY29sb3ItdGludCgkY29sb3IpIHtcbiAgQHJldHVybiBjb2xvci5taXgoI2ZmZiwgJGNvbG9yLCAxMCUpO1xufVxuXG4vLyBDb252ZXJ0cyBhIGNvbG9yIHRvIGEgY29tbWEgc2VwYXJhdGVkIHJnYi5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gY29sb3ItdG8tcmdiLWxpc3QoJGNvbG9yKSB7XG4gICRyOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJyZWRcIik7XG4gICRnOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJncmVlblwiKTtcbiAgJGI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImJsdWVcIik7XG4gIEByZXR1cm4gI3skcn0sI3skZ30sI3skYn07XG59XG4iLCIvKipcbiAqIEltcG9ydGVkIGlvbmljIGNvbG9yIGZ1bmN0aW9ucyBmb3IgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogRXh0cmFjdGVkIGZyb21cbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9pb25pYy10ZWFtL2lvbmljLWZyYW1ld29yay9ibG9iL21haW4vY29yZS9zcmMvdGhlbWVzL2lvbmljLmZ1bmN0aW9ucy5mb250LnNjc3NcbiAqL1xuXG5AdXNlIFwic2FzczptYXRoXCI7XG5cbiRiYXNlbGluZVNpemU6IDE2cHggIWRlZmF1bHQ7XG4kYmFzZWxpbmVVbml0OiAxcmVtICFkZWZhdWx0O1xuXG4vKipcbiAqIENvbnZlcnQgYSBmb250IHNpemUgdG8gYSBkeW5hbWljIGZvbnQgc2l6ZS5cbiAqIEZvbnRzIHRoYXQgcGFydGljaXBhdGUgaW4gRHluYW1pYyBUeXBlIHNob3VsZCB1c2VcbiAqIGR5bmFtaWMgZm9udCBzaXplcy5cbiAqIEBwYXJhbSBzaXplIC0gVGhlIGluaXRpYWwgZm9udCBzaXplIGluY2x1ZGluZyB0aGUgdW5pdCAoaS5lLiBweCBvciBwdClcbiAqIEBwYXJhbSB1bml0IChvcHRpb25hbCkgLSBUaGUgdW5pdCB0byBjb252ZXJ0IHRvLiBVc2UgdGhpcyBpZiB5b3Ugd2FudCB0b1xuICogY29udmVydCB0byBhIHVuaXQgb3RoZXIgdGhhbiAkYmFzZWxpbmVVbml0LlxuICovXG5AZnVuY3Rpb24gZHluYW1pYy1mb250KCRzaXplLCAkdW5pdDogJGJhc2VsaW5lVW5pdCkge1xuICBAcmV0dXJuIChtYXRoLmRpdigkc2l6ZSwgJGJhc2VsaW5lU2l6ZSkpICogJHVuaXQ7XG59XG5cbi8qKlxuICogQ29udmVydCBhIGZvbnQgc2l6ZSB0byBhIGR5bmFtaWMgZm9udCBzaXplIGJ1dCBpbXBvc2VcbiAqIGEgbWF4aW11bSBmb250IHNpemUuXG4gKiBAcGFyYW0gc2l6ZSAtIFRoZSBpbml0aWFsIGZvbnQgc2l6ZSBpbmNsdWRpbmcgdGhlIHVuaXQgKGkuZS4gcHggb3IgcHQpXG4gKiBAcGFyYW0gbWF4U2NhbGUgLSBUaGUgbWF4aW11bSBzY2FsZSBvZiB0aGUgZm9udCAoaS5lLiAyLjUgZm9yIGEgbWF4aW11bSAyNTAlIHNjYWxlKS5cbiAqIEBwYXJhbSB1bml0IChvcHRpb25hbCkgLSBUaGUgdW5pdCB0byBjb252ZXJ0IHRoZSBpbml0aWFsIGZvbnQgc2l6ZSB0by4gVXNlIHRoaXMgaWYgeW91IHdhbnQgdG9cbiAqIGNvbnZlcnQgdG8gYSB1bml0IG90aGVyIHRoYW4gJGJhc2VsaW5lVW5pdC5cbiAqL1xuQGZ1bmN0aW9uIGR5bmFtaWMtZm9udC1tYXgoJHNpemUsICRtYXhTY2FsZSwgJHVuaXQ6ICRiYXNlbGluZVVuaXQpIHtcbiAgJGJhc2VTY2FsZTogZHluYW1pYy1mb250KCRzaXplLCAkdW5pdCk7XG4gICRtYXhTY2FsZTogJHNpemUgKiAkbWF4U2NhbGU7XG5cbiAgQHJldHVybiBtaW4oJGJhc2VTY2FsZSwgJG1heFNjYWxlKTtcbn1cblxuLyoqXG4gKiBDb252ZXJ0IGEgZm9udCBzaXplIHRvIGEgZHluYW1pYyBmb250IHNpemUgYnV0IGltcG9zZVxuICogYSBtaW5pbXVtIGZvbnQgc2l6ZS5cbiAqIEBwYXJhbSBzaXplIC0gVGhlIGluaXRpYWwgZm9udCBzaXplIGluY2x1ZGluZyB0aGUgdW5pdCAoaS5lLiBweCBvciBwdClcbiAqIEBwYXJhbSBtaW5TY2FsZSAtIFRoZSBtaW5pbXVtIHNjYWxlIG9mIHRoZSBmb250IChpLmUuIDAuOCBmb3IgYSBtaW5pbXVtIDgwJSBzY2FsZSkuXG4gKiBAcGFyYW0gdW5pdCAob3B0aW9uYWwpIC0gVGhlIHVuaXQgdG8gY29udmVydCB0aGUgaW5pdGlhbCBmb250IHNpemUgdG8uIFVzZSB0aGlzIGlmIHlvdSB3YW50IHRvXG4gKiBjb252ZXJ0IHRvIGEgdW5pdCBvdGhlciB0aGFuICRiYXNlbGluZVVuaXQuXG4gKi9cbkBmdW5jdGlvbiBkeW5hbWljLWZvbnQtbWluKCRtaW5TY2FsZSwgJHNpemUsICR1bml0OiAkYmFzZWxpbmVVbml0KSB7XG4gICRiYXNlU2NhbGU6IGR5bmFtaWMtZm9udCgkc2l6ZSwgJHVuaXQpO1xuICAkbWluU2NhbGU6ICRzaXplICogJG1pblNjYWxlO1xuXG4gIEByZXR1cm4gbWF4KCRtaW5TY2FsZSwgJGJhc2VTY2FsZSk7XG59XG5cbi8qKlxuICogQ29udmVydCBhIGZvbnQgc2l6ZSB0byBhIGR5bmFtaWMgZm9udCBzaXplIGJ1dCBpbXBvc2VcbiAqIG1heGltdW0gYW5kIG1pbmltdW0gZm9udCBzaXplcy5cbiAqIEBwYXJhbSBzaXplIC0gVGhlIGluaXRpYWwgZm9udCBzaXplIGluY2x1ZGluZyB0aGUgdW5pdCAoaS5lLiBweCBvciBwdClcbiAqIEBwYXJhbSBtaW5TY2FsZSAtIFRoZSBtaW5pbXVtIHNjYWxlIG9mIHRoZSBmb250IChpLmUuIDAuOCBmb3IgYSBtaW5pbXVtIDgwJSBzY2FsZSkuXG4gKiBAcGFyYW0gbWF4U2NhbGUgLSBUaGUgbWF4aW11bSBzY2FsZSBvZiB0aGUgZm9udCAoaS5lLiAyLjUgZm9yIGEgbWF4aW11bSAyNTAlIHNjYWxlKS5cbiAqIEBwYXJhbSB1bml0IChvcHRpb25hbCkgLSBUaGUgdW5pdCB0byBjb252ZXJ0IHRoZSBpbml0aWFsIGZvbnQgc2l6ZSB0by4gVXNlIHRoaXMgaWYgeW91IHdhbnQgdG9cbiAqIGNvbnZlcnQgdG8gYSB1bml0IG90aGVyIHRoYW4gJGJhc2VsaW5lVW5pdC5cbiAqL1xuQGZ1bmN0aW9uIGR5bmFtaWMtZm9udC1jbGFtcCgkbWluU2NhbGUsICRiYXNlU2l6ZSwgJG1heFNjYWxlLCAkdW5pdDogJGJhc2VsaW5lVW5pdCkge1xuICAkYmFzZVNjYWxlOiBkeW5hbWljLWZvbnQoJGJhc2VTaXplLCAkdW5pdCk7XG4gICRtYXhTY2FsZTogJGJhc2VTaXplICogJG1heFNjYWxlO1xuICAkbWluU2NhbGU6ICRiYXNlU2l6ZSAqICRtaW5TY2FsZTtcblxuICBAcmV0dXJuIGNsYW1wKCRtaW5TY2FsZSwgJGJhc2VTY2FsZSwgJG1heFNjYWxlKTtcbn1cbiIsIkB1c2UgXCJzYXNzOmxpc3RcIjtcbkB1c2UgXCJzYXNzOm1hcFwiO1xuQHVzZSBcInNhc3M6c3RyaW5nXCI7XG5cbi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgbWl4aW5zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy90aGVtZXMvaW9uaWMubWl4aW5zLnNjc3NcbiAqL1xuXG4vKipcbiAqIEEgaGV1cmlzdGljIHRoYXQgYXBwbGllcyBDU1MgdG8gdGFibGV0XG4gKiB2aWV3cG9ydHMuXG4gKlxuICogVXNhZ2U6XG4gKiBAaW5jbHVkZSB0YWJsZXQtdmlld3BvcnQoKSB7XG4gKiAgIDpob3N0IHtcbiAqICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBncmVlbjtcbiAqICAgfVxuICogfVxuICovXG4gQG1peGluIHRhYmxldC12aWV3cG9ydCgpIHtcbiAgQG1lZGlhIHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY4cHgpIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG4vKipcbiAqIEEgaGV1cmlzdGljIHRoYXQgYXBwbGllcyBDU1MgdG8gbW9iaWxlXG4gKiB2aWV3cG9ydHMgKGkuZS4gcGhvbmVzLCBub3QgdGFibGV0cykuXG4gKlxuICogVXNhZ2U6XG4gKiBAaW5jbHVkZSBtb2JpbGUtdmlld3BvcnQoKSB7XG4gKiAgIDpob3N0IHtcbiAqICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBibHVlO1xuICogICB9XG4gKiB9XG4gKi9cbkBtaXhpbiBtb2JpbGUtdmlld3BvcnQoKSB7XG4gIEBtZWRpYSBzY3JlZW4gYW5kIChtYXgtd2lkdGg6IDc2N3B4KSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuQG1peGluIGlucHV0LWNvdmVyKCkge1xuICBAaW5jbHVkZSBwb3NpdGlvbigwLCBudWxsLCBudWxsLCAwKTtcbiAgQGluY2x1ZGUgbWFyZ2luKDApO1xuXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcblxuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xuXG4gIGJvcmRlcjogMDtcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gIGN1cnNvcjogcG9pbnRlcjtcblxuICBhcHBlYXJhbmNlOiBub25lO1xuICBvdXRsaW5lOiBub25lO1xuXG4gICY6Oi1tb3otZm9jdXMtaW5uZXIge1xuICAgIGJvcmRlcjogMDtcbiAgfVxufVxuXG5AbWl4aW4gdmlzdWFsbHktaGlkZGVuKCkge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG5cbiAgdG9wOiAwO1xuICBsZWZ0OiAwO1xuICByaWdodDogMDtcbiAgYm90dG9tOiAwO1xuXG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG5cbiAgbWFyZ2luOiAwO1xuICBwYWRkaW5nOiAwO1xuXG4gIGJvcmRlcjogMDtcbiAgb3V0bGluZTogMDtcbiAgY2xpcDogcmVjdCgwIDAgMCAwKTtcblxuICBvcGFjaXR5OiAwO1xuICBvdmVyZmxvdzogaGlkZGVuO1xuXG4gIC13ZWJraXQtYXBwZWFyYW5jZTogbm9uZTtcbiAgLW1vei1hcHBlYXJhbmNlOiBub25lO1xufVxuXG5AbWl4aW4gdGV4dC1pbmhlcml0KCkge1xuICBmb250LWZhbWlseTogaW5oZXJpdDtcbiAgZm9udC1zaXplOiBpbmhlcml0O1xuICBmb250LXN0eWxlOiBpbmhlcml0O1xuICBmb250LXdlaWdodDogaW5oZXJpdDtcbiAgbGV0dGVyLXNwYWNpbmc6IGluaGVyaXQ7XG4gIHRleHQtZGVjb3JhdGlvbjogaW5oZXJpdDtcbiAgdGV4dC1pbmRlbnQ6IGluaGVyaXQ7XG4gIHRleHQtb3ZlcmZsb3c6IGluaGVyaXQ7XG4gIHRleHQtdHJhbnNmb3JtOiBpbmhlcml0O1xuICB0ZXh0LWFsaWduOiBpbmhlcml0O1xuICB3aGl0ZS1zcGFjZTogaW5oZXJpdDtcbiAgY29sb3I6IGluaGVyaXQ7XG59XG5cbkBtaXhpbiBidXR0b24tc3RhdGUoKSB7XG4gIEBpbmNsdWRlIHBvc2l0aW9uKDAsIDAsIDAsIDApO1xuXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcblxuICBjb250ZW50OiBcIlwiO1xuXG4gIG9wYWNpdHk6IDA7XG59XG5cbi8vIEZvbnQgc21vb3RoaW5nXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AbWl4aW4gZm9udC1zbW9vdGhpbmcoKSB7XG4gIC1tb3otb3N4LWZvbnQtc21vb3RoaW5nOiBncmF5c2NhbGU7XG4gIC13ZWJraXQtZm9udC1zbW9vdGhpbmc6IGFudGlhbGlhc2VkO1xufVxuXG4vLyBHZXQgdGhlIGtleSBmcm9tIGEgbWFwIGJhc2VkIG9uIHRoZSBpbmRleFxuQGZ1bmN0aW9uIGluZGV4LXRvLWtleSgkbWFwLCAkaW5kZXgpIHtcbiAgJGtleXM6IG1hcC5rZXlzKCRtYXApO1xuXG4gIEByZXR1cm4gbGlzdC5udGgoJGtleXMsICRpbmRleCk7XG59XG5cblxuLy8gQnJlYWtwb2ludCBNaXhpbnNcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4vLyBCcmVha3BvaW50IHZpZXdwb3J0IHNpemVzIGFuZCBtZWRpYSBxdWVyaWVzLlxuLy9cbi8vIEJyZWFrcG9pbnRzIGFyZSBkZWZpbmVkIGFzIGEgbWFwIG9mIChuYW1lOiBtaW5pbXVtIHdpZHRoKSwgb3JkZXIgZnJvbSBzbWFsbCB0byBsYXJnZTpcbi8vXG4vLyAgICAoeHM6IDAsIHNtOiA1NzZweCwgbWQ6IDc2OHB4LCBsZzogOTkycHgsIHhsOiAxMjAwcHgpXG4vL1xuLy8gVGhlIG1hcCBkZWZpbmVkIGluIHRoZSBgJHNjcmVlbi1icmVha3BvaW50c2AgZ2xvYmFsIHZhcmlhYmxlIGlzIHVzZWQgYXMgdGhlIGAkYnJlYWtwb2ludHNgIGFyZ3VtZW50IGJ5IGRlZmF1bHQuXG5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4vLyBNaW5pbXVtIGJyZWFrcG9pbnQgd2lkdGguIE51bGwgZm9yIHRoZSBzbWFsbGVzdCAoZmlyc3QpIGJyZWFrcG9pbnQuXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1taW4oc20sICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICA1NzZweFxuQGZ1bmN0aW9uIGJyZWFrcG9pbnQtbWluKCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgJG1pbjogbWFwLmdldCgkYnJlYWtwb2ludHMsICRuYW1lKTtcblxuICBAcmV0dXJuIGlmKCRuYW1lICE9IGluZGV4LXRvLWtleSgkYnJlYWtwb2ludHMsIDEpLCAkbWluLCBudWxsKTtcbn1cblxuLy8gUmV0dXJucyBhIGJsYW5rIHN0cmluZyBpZiBzbWFsbGVzdCBicmVha3BvaW50LCBvdGhlcndpc2UgcmV0dXJucyB0aGUgbmFtZSB3aXRoIGEgZGFzaCBpbmZyb250LlxuLy8gVXNlZnVsIGZvciBtYWtpbmcgcmVzcG9uc2l2ZSB1dGlsaXRpZXMuXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1pbmZpeCh4cywgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIFwiXCIgIChSZXR1cm5zIGEgYmxhbmsgc3RyaW5nKVxuLy8gICAgPj4gYnJlYWtwb2ludC1pbmZpeChzbSwgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIFwiLXNtXCJcbkBmdW5jdGlvbiBicmVha3BvaW50LWluZml4KCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgQHJldHVybiBpZihicmVha3BvaW50LW1pbigkbmFtZSwgJGJyZWFrcG9pbnRzKSA9PSBudWxsLCBcIlwiLCBcIi0jeyRuYW1lfVwiKTtcbn1cblxuLy8gTWVkaWEgb2YgYXQgbGVhc3QgdGhlIG1pbmltdW0gYnJlYWtwb2ludCB3aWR0aC4gTm8gcXVlcnkgZm9yIHRoZSBzbWFsbGVzdCBicmVha3BvaW50LlxuLy8gTWFrZXMgdGhlIEBjb250ZW50IGFwcGx5IHRvIHRoZSBnaXZlbiBicmVha3BvaW50IGFuZCB3aWRlci5cbkBtaXhpbiBtZWRpYS1icmVha3BvaW50LXVwKCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgJG1pbjogYnJlYWtwb2ludC1taW4oJG5hbWUsICRicmVha3BvaW50cyk7XG4gIEBpZiAkbWluIHtcbiAgICBAbWVkaWEgKG1pbi13aWR0aDogJG1pbikge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG4vLyBOYW1lIG9mIHRoZSBuZXh0IGJyZWFrcG9pbnQsIG9yIG51bGwgZm9yIHRoZSBsYXN0IGJyZWFrcG9pbnQuXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1uZXh0KHNtKVxuLy8gICAgbWRcbi8vICAgID4+IGJyZWFrcG9pbnQtbmV4dChzbSwgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KSlcbi8vICAgIG1kXG4vLyAgICA+PiBicmVha3BvaW50LW5leHQoc20sICRicmVha3BvaW50LW5hbWVzOiAoeHMgc20gbWQgbGcgeGwpKVxuLy8gICAgbWRcbkBmdW5jdGlvbiBicmVha3BvaW50LW5leHQoJG5hbWUsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cywgJGJyZWFrcG9pbnQtbmFtZXM6IG1hcC5rZXlzKCRicmVha3BvaW50cykpIHtcbiAgJG46IGluZGV4KCRicmVha3BvaW50LW5hbWVzLCAkbmFtZSk7XG4gIEByZXR1cm4gaWYoJG4gPCBsaXN0Lmxlbmd0aCgkYnJlYWtwb2ludC1uYW1lcyksIGxpc3QubnRoKCRicmVha3BvaW50LW5hbWVzLCAkbiArIDEpLCBudWxsKTtcbn1cblxuLy8gTWF4aW11bSBicmVha3BvaW50IHdpZHRoLiBOdWxsIGZvciB0aGUgc21hbGxlc3QgKGZpcnN0KSBicmVha3BvaW50LlxuLy8gVGhlIG1heGltdW0gdmFsdWUgaXMgcmVkdWNlZCBieSAwLjAycHggdG8gd29yayBhcm91bmQgdGhlIGxpbWl0YXRpb25zIG9mXG4vLyBgbWluLWAgYW5kIGBtYXgtYCBwcmVmaXhlcyBhbmQgdmlld3BvcnRzIHdpdGggZnJhY3Rpb25hbCB3aWR0aHMuXG4vL1xuLy8gU2VlIGh0dHBzOi8vd3d3LnczLm9yZy9UUi9tZWRpYXF1ZXJpZXMtNC8jbXEtbWluLW1heFxuLy8gVXNlcyAwLjAycHggcmF0aGVyIHRoYW4gMC4wMXB4IHRvIHdvcmsgYXJvdW5kIGEgY3VycmVudCByb3VuZGluZyBidWcgaW4gU2FmYXJpLlx0Ly8gVXNlcyAwLjAycHggcmF0aGVyIHRoYW4gMC4wMXB4IHRvIHdvcmsgYXJvdW5kIGEgY3VycmVudCByb3VuZGluZyBidWcgaW4gU2FmYXJpLlxuLy8gU2VlIGh0dHBzOi8vYnVncy53ZWJraXQub3JnL3Nob3dfYnVnLmNnaT9pZD0xNzgyNjFcdC8vIFNlZSBodHRwczovL2J1Z3Mud2Via2l0Lm9yZy9zaG93X2J1Zy5jZ2k/aWQ9MTc4MjYxXG4vL1xuLy8gICAgPj4gYnJlYWtwb2ludC1tYXgobWQsICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICA3NjcuOThweFxuQGZ1bmN0aW9uIGJyZWFrcG9pbnQtbWF4KCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgJG1heDogbWFwLmdldCgkYnJlYWtwb2ludHMsICRuYW1lKTtcbiAgQHJldHVybiBpZigkbWF4IGFuZCAkbWF4ID4gMCwgJG1heCAtIC4wMiwgbnVsbCk7XG59XG5cbi8vIE1lZGlhIG9mIGF0IG1vc3QgdGhlIG1heGltdW0gYnJlYWtwb2ludCB3aWR0aC4gTm8gcXVlcnkgZm9yIHRoZSBsYXJnZXN0IGJyZWFrcG9pbnQuXG4vLyBNYWtlcyB0aGUgQGNvbnRlbnQgYXBwbHkgdG8gdGhlIGdpdmVuIGJyZWFrcG9pbnQgYW5kIG5hcnJvd2VyLlxuQG1peGluIG1lZGlhLWJyZWFrcG9pbnQtZG93bigkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gICRtYXg6IGJyZWFrcG9pbnQtbWF4KCRuYW1lLCAkYnJlYWtwb2ludHMpO1xuICBAaWYgJG1heCB7XG4gICAgQG1lZGlhIChtYXgtd2lkdGg6ICRtYXgpIHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuXG4vLyBUZXh0IERpcmVjdGlvbiAtIGx0ciAvIHJ0bFxuLy9cbi8vIENTUyBkZWZhdWx0cyB0byB1c2UgdGhlIGx0ciBjc3MsIGFuZCBhZGRzIFtkaXI9cnRsXSBzZWxlY3RvcnNcbi8vIHRvIG92ZXJyaWRlIGx0ciBkZWZhdWx0cy5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQG1peGluIG11bHRpLWRpcigpIHtcbiAgQGNvbnRlbnQ7XG5cbiAgLy8gJHJvb3Q6ICN7Jn07XG4gIC8vIEBhdC1yb290IFtkaXJdIHtcbiAgLy8gICAjeyRyb290fSB7XG4gIC8vICAgICBAY29udGVudDtcbiAgLy8gICB9XG4gIC8vIH1cbn1cblxuQG1peGluIHJ0bCgpIHtcbiAgJHJvb3Q6ICN7Jn07XG5cbiAgJHJvb3RTcGxpdDogc3RyLXNwbGl0KCRyb290LCBcIixcIik7XG4gICRzZWxlY3RvcnM6ICN7YWRkLXJvb3Qtc2VsZWN0b3IoJHJvb3QsIFwiW2Rpcj1ydGxdXCIpfTtcbiAgJHNlbGVjdG9yc1NwbGl0OiBzdHItc3BsaXQoJHNlbGVjdG9ycywgXCIsXCIpO1xuXG4gICRob3N0Q29udGV4dFNlbGVjdG9yczogKCk7XG4gICRyZXN0U2VsZWN0b3JzOiAoKTtcbiAgJGRpclNlbGVjdG9yczogKCk7XG5cbiAgLy8gU2VsZWN0b3JzIG11c3QgYmUgc3BsaXQgaW50byBpbmRpdmlkdWFsIHNlbGVjdG9ycyBpbiBjYXNlIHRoZSBicm93c2VyXG4gIC8vIGRvZXNuJ3Qgc3VwcG9ydCBhIHNwZWNpZmljIHNlbGVjdG9yLlxuICAvLyBGb3IgZXhhbXBsZSwgRmlyZWZveCBhbmQgU2FmYXJpIGRvZXNuJ3Qgc3VwcG9ydCBgOmhvc3QtY29udGV4dCgpYC5cbiAgLy8gSWYgYW4gaW52YWxpZCBzZWxlY3RvciBpcyB1c2VkLCB0aGVuIHRoZSBlbnRpcmUgZ3JvdXAgb2Ygc2VsZWN0b3JzXG4gIC8vIHdpbGwgYmUgaWdub3JlZC5cbiAgLy8gQGxpbmsgaHR0cHM6Ly93d3cudzMub3JnL1RSL3NlbGVjdG9ycy0zLyNncm91cGluZ1xuICBAZWFjaCAkc2VsZWN0b3IgaW4gJHNlbGVjdG9yc1NwbGl0IHtcbiAgICAvLyBHcm91cCB0aGUgc2VsZWN0b3JzIGJhY2sgaW50byBhIHNpbmdsZSBzZWxlY3RvciB0byBvcHRpbWl6ZSB0aGUgb3V0cHV0LlxuICAgIEBpZiBzdHJpbmcuaW5kZXgoJHNlbGVjdG9yLCBcIjpob3N0LWNvbnRleHRcIikge1xuICAgICAgJGhvc3RDb250ZXh0U2VsZWN0b3JzOiBsaXN0LmFwcGVuZCgkaG9zdENvbnRleHRTZWxlY3RvcnMsICRzZWxlY3RvciwgY29tbWEpO1xuICAgIH0gQGVsc2Uge1xuICAgICAgLy8gR3JvdXAgdGhlIHNlbGVjdG9ycyBiYWNrIGludG8gYSBzaW5nbGUgc2VsZWN0b3IgdG8gb3B0aW1pemUgdGhlIG91dHB1dC5cbiAgICAgICRyZXN0U2VsZWN0b3JzOiBsaXN0LmFwcGVuZCgkcmVzdFNlbGVjdG9ycywgJHNlbGVjdG9yLCBjb21tYSk7XG4gICAgfVxuICB9XG5cbiAgLy8gU3VwcG9ydGVkIGJ5IENocm9tZS5cbiAgQGlmIGxpc3QubGVuZ3RoKCRob3N0Q29udGV4dFNlbGVjdG9ycykgPiAwIHtcbiAgICBAYXQtcm9vdCAjeyRob3N0Q29udGV4dFNlbGVjdG9yc30ge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9XG5cbiAgLy8gU3VwcG9ydGVkIGJ5IGFsbCBicm93c2Vycy5cbiAgQGlmIGxpc3QubGVuZ3RoKCRyZXN0U2VsZWN0b3JzKSA+IDAge1xuICAgIEBhdC1yb290ICN7JHJlc3RTZWxlY3RvcnN9IHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfVxuXG4gIC8vIElmIGJyb3dzZXIgY2FuIHN1cHBvcnQgYDpkaXIoKWAsIHRoZW4gYWRkIHRoZSBgOmRpcigpYCBzZWxlY3RvcnMuXG4gIEBzdXBwb3J0cyBzZWxlY3Rvcig6ZGlyKHJ0bCkpIHtcbiAgICAvLyBBZGRpbmcgOmRpcigpIGluIGNhc2UgdGhlIGJyb3dzZXIgZG9lc24ndCBzdXBwb3J0IGA6aG9zdC1jb250ZXh0KClgIGFuZCBkb2VzIHN1cHBvcnQgYDpkaXIoKWAuXG4gICAgLy8gYDpob3N0LWNvbnRleHQoKWAgaXMgYWRkZWQ6XG4gICAgLy8gLSB0aHJvdWdoIHRoZSBgYWRkLXJvb3Qtc2VsZWN0b3IoKWAgZnVuY3Rpb24uXG4gICAgLy8gLSBmaXJzdCBzbyB0aGF0IGl0IHRha2VzIHByZWNlZGVuY2Ugb3ZlciBgOmRpcigpYC5cbiAgICAvLyBGb3IgZXhhbXBsZSxcbiAgICAvLyAtIEZpcmVmb3ggZG9lc24ndCBzdXBwb3J0IGA6aG9zdC1jb250ZXh0KClgLCBidXQgZG9lcyBzdXBwb3J0IGA6ZGlyKClgLlxuICAgIC8vIC0gU2FmYXJpIGRvZXNuJ3Qgc3VwcG9ydCBgOmhvc3QtY29udGV4dCgpYCwgYnV0IFNhZmFyaSAxNi40KyBzdXBwb3J0cyBgOmRpcigpYFxuICAgIC8vIEBsaW5rIGh0dHBzOi8vd2Via2l0Lm9yZy9ibG9nLzEzOTY2L3dlYmtpdC1mZWF0dXJlcy1pbi1zYWZhcmktMTYtNC9cbiAgICAvLyAtLSBIb3dldmVyLCB0aGVyZSBpcyBhIFdlYmtpdCBidWcgb24gdjE2IHRoYXQgcHJldmVudHMgYDpkaXIoKWAgZnJvbSB3b3JraW5nIHdoZW5cbiAgICAvLyAtLSB0aGUgYXBwIGRpcmVjdGlvbiBpcyBjaGFuZ2VkIGR5bmFtaWNhbGx5LiB2MTcrIHdvcmtzIGZpbmUuXG4gICAgLy8gLS0gQGxpbmsgaHR0cHM6Ly9idWdzLndlYmtpdC5vcmcvc2hvd19idWcuY2dpP2lkPTI1NzEzM1xuXG4gICAgLy8gU3VwcG9ydGVkIGJ5IEZpcmVmb3guXG4gICAgQGF0LXJvb3QgI3thZGQtcm9vdC1zZWxlY3Rvcigkcm9vdCwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpfSB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIGx0cigpIHtcbiAgQGNvbnRlbnQ7XG59XG5cblxuLy8gU1ZHIEJhY2tncm91bmQgSW1hZ2UgTWl4aW5cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3ZnXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gc3ZnLWJhY2tncm91bmQtaW1hZ2UoJHN2ZywgJGZsaXAtcnRsOiBmYWxzZSkge1xuICAkdXJsOiB1cmwtZW5jb2RlKCRzdmcpO1xuICAkdmlld0JveDogc3RyLXNwbGl0KHN0ci1leHRyYWN0KCRzdmcsIFwidmlld0JveD0nXCIsIFwiJ1wiKSwgXCIgXCIpO1xuXG4gIEBpZiAkZmxpcC1ydGwgIT0gdHJ1ZSBvciAkdmlld0JveCA9PSBudWxsIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoXCJkYXRhOmltYWdlL3N2Zyt4bWw7Y2hhcnNldD11dGYtOCwjeyR1cmx9XCIpO1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgJHRyYW5zZm9ybTogXCJ0cmFuc2Zvcm09J3RyYW5zbGF0ZSgje2xpc3QubnRoKCR2aWV3Qm94LCAzKX0sIDApIHNjYWxlKC0xLCAxKSdcIjtcbiAgICAkZmxpcHBlZC11cmw6ICRzdmc7XG4gICAgJGZsaXBwZWQtdXJsOiBzdHItcmVwbGFjZSgkZmxpcHBlZC11cmwsIFwiPHBhdGhcIiwgXCI8cGF0aCAjeyR0cmFuc2Zvcm19XCIpO1xuICAgICRmbGlwcGVkLXVybDogc3RyLXJlcGxhY2UoJGZsaXBwZWQtdXJsLCBcIjxsaW5lXCIsIFwiPGxpbmUgI3skdHJhbnNmb3JtfVwiKTtcbiAgICAkZmxpcHBlZC11cmw6IHN0ci1yZXBsYWNlKCRmbGlwcGVkLXVybCwgXCI8cG9seWdvblwiLCBcIjxwb2x5Z29uICN7JHRyYW5zZm9ybX1cIik7XG4gICAgJGZsaXBwZWQtdXJsOiB1cmwtZW5jb2RlKCRmbGlwcGVkLXVybCk7XG5cbiAgICBAaW5jbHVkZSBsdHIgKCkge1xuICAgICAgYmFja2dyb3VuZC1pbWFnZTogdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sO2NoYXJzZXQ9dXRmLTgsI3skdXJsfVwiKTtcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgYmFja2dyb3VuZC1pbWFnZTogdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sO2NoYXJzZXQ9dXRmLTgsI3skZmxpcHBlZC11cmx9XCIpO1xuICAgIH1cbiAgfVxufVxuXG4vLyBBZGQgcHJvcGVydHkgaG9yaXpvbnRhbFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwcm9wZXJ0eS1ob3Jpem9udGFsKCRwcm9wLCAkc3RhcnQsICRlbmQ6ICRzdGFydCkge1xuICBAaWYgJHN0YXJ0ID09IDAgYW5kICRlbmQgPT0gMCB7XG4gICAgI3skcHJvcH0tbGVmdDogJHN0YXJ0O1xuICAgICN7JHByb3B9LXJpZ2h0OiAkZW5kO1xuXG4gIH0gQGVsc2Uge1xuICAgIC13ZWJraXQtI3skcHJvcH0tc3RhcnQ6ICRzdGFydDtcbiAgICAjeyRwcm9wfS1pbmxpbmUtc3RhcnQ6ICRzdGFydDtcbiAgICAtd2Via2l0LSN7JHByb3B9LWVuZDogJGVuZDtcbiAgICAjeyRwcm9wfS1pbmxpbmUtZW5kOiAkZW5kO1xuICB9XG59XG5cbi8vIEFkZCBwcm9wZXJ0eSBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkcHJvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbVxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtib29sZWFufSAkY29udGVudCBpbmNsdWRlIGNvbnRlbnQgb3IgdXNlIGRlZmF1bHRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwcm9wZXJ0eSgkcHJvcCwgJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gICN7JHByb3B9LXRvcDogJHRvcDtcbiAgI3skcHJvcH0tYm90dG9tOiAkYm90dG9tO1xuICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKCRwcm9wLCAkc3RhcnQsICRlbmQpO1xufVxuXG4vLyBBZGQgcGFkZGluZyBob3Jpem9udGFsXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHBhZGRpbmctaG9yaXpvbnRhbCgkc3RhcnQsICRlbmQ6ICRzdGFydCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKHBhZGRpbmcsICRzdGFydCwgJGVuZCk7XG59XG5cbi8vIEFkZCBwYWRkaW5nIGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbVxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHBhZGRpbmcoJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5KHBhZGRpbmcsICR0b3AsICRlbmQsICRib3R0b20sICRzdGFydCk7XG59XG5cbi8vIEFkZCBtYXJnaW4gaG9yaXpvbnRhbFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBtYXJnaW4taG9yaXpvbnRhbCgkc3RhcnQsICRlbmQ6ICRzdGFydCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKG1hcmdpbiwgJHN0YXJ0LCAkZW5kKTtcbn1cblxuLy8gQWRkIG1hcmdpbiBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBtYXJnaW4oJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5KG1hcmdpbiwgJHRvcCwgJGVuZCwgJGJvdHRvbSwgJHN0YXJ0KTtcbn1cblxuLy8gQWRkIHBvc2l0aW9uIGhvcml6b250YWxcbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnQgLSBhbW91bnQgdG8gcG9zaXRpb24gc3RhcnRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kIC0gYW1vdW50IHRvIGxlZnQ6IDA7IGVuZFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHBvc2l0aW9uLWhvcml6b250YWwoJHN0YXJ0OiBudWxsLCAkZW5kOiBudWxsKSB7XG4gIEBpZiAkc3RhcnQgPT0gJGVuZCB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgbGVmdDogJHN0YXJ0O1xuICAgICAgcmlnaHQ6ICRlbmQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAYXQtcm9vdCB7XG4gICAgICBAc3VwcG9ydHMgKGluc2V0LWlubGluZS1zdGFydDogMCkge1xuICAgICAgICAmIHtcbiAgICAgICAgICBpbnNldC1pbmxpbmUtc3RhcnQ6ICRzdGFydDtcbiAgICAgICAgICBpbnNldC1pbmxpbmUtZW5kOiAkZW5kO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVE9ETyBGVy0zNzY2XG4gICAgQGF0LXJvb3Qge1xuICAgICAgQHN1cHBvcnRzIG5vdCAoaW5zZXQtaW5saW5lLXN0YXJ0OiAwKSB7XG4gICAgICAgICYge1xuICAgICAgICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgICAgICAgIGxlZnQ6ICRzdGFydDtcbiAgICAgICAgICAgIHJpZ2h0OiAkZW5kO1xuICAgICAgICAgIH1cbiAgICAgICAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICAgICAgICBsZWZ0OiB1bnNldDtcbiAgICAgICAgICAgIHJpZ2h0OiB1bnNldDtcblxuICAgICAgICAgICAgbGVmdDogJGVuZDtcbiAgICAgICAgICAgIHJpZ2h0OiAkc3RhcnQ7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbi8vIEFkZCBwb3NpdGlvbiBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwb3NpdGlvbigkdG9wOiBudWxsLCAkZW5kOiBudWxsLCAkYm90dG9tOiBudWxsLCAkc3RhcnQ6IG51bGwpIHtcbiAgdG9wOiAkdG9wO1xuICBib3R0b206ICRib3R0b207XG4gIEBpbmNsdWRlIHBvc2l0aW9uLWhvcml6b250YWwoJHN0YXJ0LCAkZW5kKTtcbn1cblxuLy8gQWRkIGJvcmRlciBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBib3JkZXIoJHRvcCwgJGVuZDogJHRvcCwgJGJvdHRvbTogJHRvcCwgJHN0YXJ0OiAkZW5kKSB7XG4gIEBpbmNsdWRlIHByb3BlcnR5KGJvcmRlciwgJHRvcCwgJGVuZCwgJGJvdHRvbSwgJHN0YXJ0KTtcbn1cblxuLy8gQWRkIGJvcmRlciByYWRpdXMgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcC1zdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3AtZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbS1lbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tLXN0YXJ0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gYm9yZGVyLXJhZGl1cygkdG9wLXN0YXJ0LCAkdG9wLWVuZDogJHRvcC1zdGFydCwgJGJvdHRvbS1lbmQ6ICR0b3Atc3RhcnQsICRib3R0b20tc3RhcnQ6ICR0b3AtZW5kKSB7XG4gIEBpZiAkdG9wLXN0YXJ0ID09ICR0b3AtZW5kIGFuZCAkdG9wLXN0YXJ0ID09ICRib3R0b20tZW5kIGFuZCAkdG9wLXN0YXJ0ID09ICRib3R0b20tc3RhcnQge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIGJvcmRlci1yYWRpdXM6ICR0b3Atc3RhcnQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICBib3JkZXItdG9wLWxlZnQtcmFkaXVzOiAkdG9wLXN0YXJ0O1xuICAgICAgYm9yZGVyLXRvcC1yaWdodC1yYWRpdXM6ICR0b3AtZW5kO1xuICAgICAgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6ICRib3R0b20tZW5kO1xuICAgICAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogJGJvdHRvbS1zdGFydDtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICBib3JkZXItdG9wLWxlZnQtcmFkaXVzOiAkdG9wLWVuZDtcbiAgICAgIGJvcmRlci10b3AtcmlnaHQtcmFkaXVzOiAkdG9wLXN0YXJ0O1xuICAgICAgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6ICRib3R0b20tc3RhcnQ7XG4gICAgICBib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOiAkYm90dG9tLWVuZDtcbiAgICB9XG4gIH1cbn1cblxuLy8gQWRkIGRpcmVjdGlvbiBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZGlyIC0gRGlyZWN0aW9uIG9uIExUUlxuQG1peGluIGRpcmVjdGlvbigkZGlyKSB7XG4gICRvdGhlci1kaXI6IG51bGw7XG5cbiAgQGlmICRkaXIgPT0gbHRyIHtcbiAgICAkb3RoZXItZGlyOiBydGw7XG4gIH0gQGVsc2Uge1xuICAgICRvdGhlci1kaXI6IGx0cjtcbiAgfVxuXG4gIEBpbmNsdWRlIGx0cigpIHtcbiAgICBkaXJlY3Rpb246ICRkaXI7XG4gIH1cbiAgQGluY2x1ZGUgcnRsKCkge1xuICAgIGRpcmVjdGlvbjogJG90aGVyLWRpcjtcbiAgfVxufVxuXG4vLyBBZGQgZmxvYXQgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHNpZGVcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZGVjb3JhdG9yIC0gIWltcG9ydGFudFxuQG1peGluIGZsb2F0KCRzaWRlLCAkZGVjb3JhdG9yOiBudWxsKSB7XG4gIEBpZiAkc2lkZSA9PSBzdGFydCB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgZmxvYXQ6IGxlZnQgJGRlY29yYXRvcjtcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgZmxvYXQ6IHJpZ2h0ICRkZWNvcmF0b3I7XG4gICAgfVxuICB9IEBlbHNlIGlmICRzaWRlID09IGVuZCB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgZmxvYXQ6IHJpZ2h0ICRkZWNvcmF0b3I7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGZsb2F0OiBsZWZ0ICRkZWNvcmF0b3I7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBmbG9hdDogJHNpZGUgJGRlY29yYXRvcjtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIGJhY2tncm91bmQtcG9zaXRpb24oJGhvcml6b250YWwsICRob3Jpem9udGFsLWFtb3VudDogbnVsbCwgJHZlcnRpY2FsOiBudWxsLCAkdmVydGljYWwtYW1vdW50OiBudWxsKSB7XG4gIEBpZiAkaG9yaXpvbnRhbCA9PSBzdGFydCBvciAkaG9yaXpvbnRhbCA9PSBlbmQge1xuICAgICRob3Jpem9udGFsLWx0cjogbnVsbDtcbiAgICAkaG9yaXpvbnRhbC1ydGw6IG51bGw7XG4gICAgQGlmICRob3Jpem9udGFsID09IHN0YXJ0IHtcbiAgICAgICRob3Jpem9udGFsLWx0cjogbGVmdDtcbiAgICAgICRob3Jpem9udGFsLXJ0bDogcmlnaHQ7XG4gICAgfSBAZWxzZSB7XG4gICAgICAkaG9yaXpvbnRhbC1sdHI6IHJpZ2h0O1xuICAgICAgJGhvcml6b250YWwtcnRsOiBsZWZ0O1xuICAgIH1cblxuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIGJhY2tncm91bmQtcG9zaXRpb246ICRob3Jpem9udGFsLWx0ciAkaG9yaXpvbnRhbC1hbW91bnQgJHZlcnRpY2FsICR2ZXJ0aWNhbC1hbW91bnQ7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGJhY2tncm91bmQtcG9zaXRpb246ICRob3Jpem9udGFsLXJ0bCAkaG9yaXpvbnRhbC1hbW91bnQgJHZlcnRpY2FsICR2ZXJ0aWNhbC1hbW91bnQ7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAkaG9yaXpvbnRhbCAkaG9yaXpvbnRhbC1hbW91bnQgJHZlcnRpY2FsICR2ZXJ0aWNhbC1hbW91bnQ7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiB0cmFuc2Zvcm0tb3JpZ2luKCR4LWF4aXMsICR5LWF4aXM6IG51bGwpIHtcbiAgQGlmICR4LWF4aXMgPT0gc3RhcnQge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IGxlZnQgJHktYXhpcztcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogcmlnaHQgJHktYXhpcztcbiAgICB9XG4gIH0gQGVsc2UgaWYgJHgtYXhpcyA9PSBlbmQge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IHJpZ2h0ICR5LWF4aXM7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IGxlZnQgJHktYXhpcztcbiAgICB9XG4gIH0gQGVsc2UgaWYgJHgtYXhpcyA9PSBsZWZ0IG9yICR4LWF4aXMgPT0gcmlnaHQge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46ICR4LWF4aXMgJHktYXhpcztcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46ICR4LWF4aXMgJHktYXhpcztcbiAgICB9XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogY2FsYygxMDAlIC0gI3skeC1heGlzfSkgJHktYXhpcztcbiAgICB9XG4gIH1cbn1cblxuLy8gQWRkIHRyYW5zZm9ybSBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdHJhbnNmb3JtcyAtIGNvbW1hIHNlcGFyYXRlZCBsaXN0IG9mIHRyYW5zZm9ybXNcbkBtaXhpbiB0cmFuc2Zvcm0oJHRyYW5zZm9ybXMuLi4pIHtcbiAgJGV4dHJhOiBudWxsO1xuXG4gICR4OiBudWxsO1xuICAkbHRyLXRyYW5zbGF0ZTogbnVsbDtcbiAgJHJ0bC10cmFuc2xhdGU6IG51bGw7XG5cbiAgQGVhY2ggJHRyYW5zZm9ybSBpbiAkdHJhbnNmb3JtcyB7XG4gICAgQGlmIChzdHJpbmcuaW5kZXgoJHRyYW5zZm9ybSwgdHJhbnNsYXRlM2QpKSB7XG4gICAgICAkdHJhbnNmb3JtOiBzdHItcmVwbGFjZSgkdHJhbnNmb3JtLCAndHJhbnNsYXRlM2QoJyk7XG4gICAgICAkdHJhbnNmb3JtOiBzdHItcmVwbGFjZSgkdHJhbnNmb3JtLCAnKScpO1xuXG4gICAgICAkY29vcmRpbmF0ZXM6IHN0ci1zcGxpdCgkdHJhbnNmb3JtLCAnLCcpO1xuXG4gICAgICAkeDogbGlzdC5udGgoJGNvb3JkaW5hdGVzLCAxKTtcbiAgICAgICR5OiBsaXN0Lm50aCgkY29vcmRpbmF0ZXMsIDIpO1xuICAgICAgJHo6IGxpc3QubnRoKCRjb29yZGluYXRlcywgMyk7XG5cbiAgICAgICRsdHItdHJhbnNsYXRlOiB0cmFuc2xhdGUzZCgkeCwgJHksICR6KTtcbiAgICAgICRydGwtdHJhbnNsYXRlOiB0cmFuc2xhdGUzZChjYWxjKC0xICogI3skeH0pLCAkeSwgJHopO1xuICAgIH0gQGVsc2Uge1xuICAgICAgQGlmICRleHRyYSA9PSBudWxsIHtcbiAgICAgICAgJGV4dHJhOiAkdHJhbnNmb3JtO1xuICAgICAgfSBAZWxzZSB7XG4gICAgICAgICRleHRyYTogJGV4dHJhICR0cmFuc2Zvcm07XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgQGlmICR4ID09ICcwJyBvciAkeCA9PSBudWxsIHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICB0cmFuc2Zvcm06ICRsdHItdHJhbnNsYXRlICRleHRyYTtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIHRyYW5zZm9ybTogJGx0ci10cmFuc2xhdGUgJGV4dHJhO1xuICAgIH1cblxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIHRyYW5zZm9ybTogJHJ0bC10cmFuc2xhdGUgJGV4dHJhO1xuICAgIH1cbiAgfVxufVxuIiwiQHVzZSBcInNhc3M6bWFwXCI7XG5cbi8qKlxuICogSW1wb3J0ZWQgaW9uaWMgbWl4aW5zIGZvciBTQ1NTIGZyb20gZGlmZmVyZW50IGNvbXBvbmVudHNcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEV4dHJhY3RlZCBmcm9tXG4gKiBodHRwczovL2dpdGh1Yi5jb20vaW9uaWMtdGVhbS9pb25pYy1mcmFtZXdvcmsvYmxvYi9tYWluL2NvcmUvc3JjL2NvbXBvbmVudHMvZ3JpZC9ncmlkLm1peGlucy5zY3NzXG4gKi9cblxuLy8gUmVzcG9uc2l2ZSBNaXhpbnNcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblxuLy8gQ3JlYXRlcyBhIGZpeGVkIHdpZHRoIGZvciB0aGUgZ3JpZCBiYXNlZCBvbiB0aGUgc2NyZWVuIHNpemVcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AbWl4aW4gbWFrZS1ncmlkLXdpZHRocygkd2lkdGhzOiAkZ3JpZC13aWR0aHMsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cykge1xuICBAZWFjaCAkYnJlYWtwb2ludCwgJHdpZHRoIGluICR3aWR0aHMge1xuICAgIEBpbmNsdWRlIG1lZGlhLWJyZWFrcG9pbnQtdXAoJGJyZWFrcG9pbnQsICRicmVha3BvaW50cykge1xuICAgICAgd2lkdGg6ICR3aWR0aDtcbiAgICB9XG4gIH1cblxuICBtYXgtd2lkdGg6IDEwMCU7XG59XG5cblxuLy8gQWRkcyBwYWRkaW5nIHRvIHRoZSBlbGVtZW50IGJhc2VkIG9uIGJyZWFrcG9pbnRzXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQG1peGluIG1ha2UtYnJlYWtwb2ludC1wYWRkaW5nKCRwYWRkaW5ncykge1xuICBAZWFjaCAkYnJlYWtwb2ludCBpbiBtYXAua2V5cygkcGFkZGluZ3MpIHtcbiAgICBAaW5jbHVkZSBtZWRpYS1icmVha3BvaW50LXVwKCRicmVha3BvaW50KSB7XG4gICAgICAkcGFkZGluZzogbWFwLmdldCgkcGFkZGluZ3MsICRicmVha3BvaW50KTtcblxuICAgICAgQGluY2x1ZGUgcGFkZGluZygkcGFkZGluZyk7XG4gICAgfVxuICB9XG59XG4iLCJAdXNlIFwic2FzczptYXRoXCI7XG5AdXNlIFwic2Fzczpjb2xvclwiO1xuQHVzZSBcInNhc3M6bWFwXCI7XG5AdXNlIFwic2FzczpsaXN0XCI7XG5cbi8qKlxuICogQXBwIGN1c3RvbSBtaXhpbnMgZm9yIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIFBsYWNlIGhlcmUgb3VyIGN1c3RvbSBtaXhpbnMuXG4gKi9cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIGJsYWNrIHRvIGNyZWF0ZSBpdHMgc2hhZGUuXG4vLyBEZWZhdWx0IHRvIGJvb3RzdHJhcCBsZXZlbCA2LlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBnZXQtY29sb3Itc2hhZGUtcGVyY2VudCgkY29sb3IsICRwZXJjZW50OiA0OCUpIHtcbiAgICBAcmV0dXJuIGNvbG9yLm1peCgjMDAwLCAkY29sb3IsICRwZXJjZW50KTtcbn1cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIHdoaXRlIHRvIGNyZWF0ZSBpdHMgdGludC5cbi8vIERlZmF1bHQgdG8gYm9vdHN0cmFwIGxldmVsIC0xMC5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gZ2V0LWNvbG9yLXRpbnQtcGVyY2VudCgkY29sb3IsICRwZXJjZW50OiA4MCUpIHtcbiAgICBAcmV0dXJuIGNvbG9yLm1peCgjZmZmLCAkY29sb3IsICRwZXJjZW50KTtcbn1cblxuLy8gSW9uaWMgQ29sb3JzXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuLy8gR2VuZXJhdGVzIHRoZSBjb2xvciBjbGFzc2VzIGFuZCB2YXJpYWJsZXMgYmFzZWQgb24gdGhlXG4vLyBjb2xvcnMgbWFwXG5cbkBtaXhpbiBnZW5lcmF0ZS1jb2xvcigkY29sb3ItbmFtZSwgJGNvbG9ycywgJHRoZW1lKSB7XG4gICAgJGNvbG9yLXRoZW1lczogbWFwLmdldCgkY29sb3JzLCAkY29sb3ItbmFtZSk7XG4gICAgJGJhc2U6IG1hcC5nZXQoJGNvbG9yLXRoZW1lcywgJHRoZW1lKTtcblxuICAgIEBpZiAkdGhlbWUgPT0gJ2RhcmsnIHtcbiAgICAgICAgJGJhc2U6IGNvbG9yLm1peChtYXAuZ2V0KCRjb2xvci10aGVtZXMsICdsaWdodCcpLCB3aGl0ZSwgODAlKSAhZGVmYXVsdDtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSBnZW5lcmF0ZS1jb2xvci12YXJpYW50cygkY29sb3ItbmFtZSwgJGJhc2UpO1xufVxuXG5AbWl4aW4gZ2VuZXJhdGUtY29sb3ItdmFyaWFudHMoJGNvbG9yLW5hbWUsICRiYXNlKSB7XG4gICAgJGNvbnRyYXN0OiBnZXRfY29udHJhc3RfY29sb3IoJGJhc2UpO1xuICAgICRzaGFkZTogZ2V0LWNvbG9yLXNoYWRlLXBlcmNlbnQoJGJhc2UpO1xuICAgICR0aW50OiBnZXQtY29sb3ItdGludC1wZXJjZW50KCRiYXNlKTtcblxuICAgIC0tI3skY29sb3ItbmFtZX06ICN7JGJhc2V9O1xuICAgIC0tI3skY29sb3ItbmFtZX0tc2hhZGU6ICN7JHNoYWRlfTtcbiAgICAtLSN7JGNvbG9yLW5hbWV9LXRpbnQ6ICN7JHRpbnR9O1xuICAgIC0tI3skY29sb3ItbmFtZX0tY29udHJhc3Q6ICN7JGNvbnRyYXN0fTtcblxuICAgIC8vIEludGVybmFsIGlvbmljIHVzZSBvbmx5LlxuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9OiB2YXIoLS0jeyRjb2xvci1uYW1lfSk7XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tYmFzZTogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9KTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1yZ2I6ICN7Y29sb3ItdG8tcmdiLWxpc3QoJGJhc2UpfTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1jb250cmFzdDogI3skY29udHJhc3R9O1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWNvbnRyYXN0LXJnYjogI3tjb2xvci10by1yZ2ItbGlzdCgkY29udHJhc3QpfTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1zaGFkZTogI3skc2hhZGV9O1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXRpbnQ6ICN7JHRpbnR9O1xuXG4gICAgLmlvbi1jb2xvci0jeyRjb2xvci1uYW1lfSB7XG4gICAgICAgIC0taW9uLWNvbG9yOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0pO1xuICAgICAgICAtLWlvbi1jb2xvci1iYXNlOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tYmFzZSk7XG4gICAgICAgIC0taW9uLWNvbG9yLXJnYjogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXJnYik7XG4gICAgICAgIC0taW9uLWNvbG9yLWNvbnRyYXN0OiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tY29udHJhc3QpO1xuICAgICAgICAtLWlvbi1jb2xvci1jb250cmFzdC1yZ2I6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1jb250cmFzdC1yZ2IpO1xuICAgICAgICAtLWlvbi1jb2xvci1zaGFkZTogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXNoYWRlKTtcbiAgICAgICAgLS1pb24tY29sb3ItdGludDogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LXRpbnQpO1xuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtb3ZlcigpIHtcbiAgICAmOmZvY3VzLXZpc2libGUge1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW92ZXItaW50ZXJuYWwoKTtcbiAgICB9XG5cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3Zlci1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1vdXRsaW5lKCkge1xuICAgICY6Zm9jdXMtdmlzaWJsZSB7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgIH1cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1pbnNldC1vdXRsaW5lKCkge1xuICAgICY6Zm9jdXMtdmlzaWJsZSB7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtaW5zZXQtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgIH1cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtaW5zZXQtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1iYWNrZ3JvdW5kKCkge1xuICAgICY6Zm9jdXMtdmlzaWJsZSB7XG4gICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtYmFja2dyb3VuZC1pbnRlcm5hbCgpO1xuICAgIH1cbiAgICBAc3VwcG9ydHMgbm90IHNlbGVjdG9yKDpmb2N1cy12aXNpYmxlKSB7XG4gICAgICAgIEBhdC1yb290OmZvY3VzIHtcbiAgICAgICAgICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtYmFja2dyb3VuZC1pbnRlcm5hbCgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5cbkBtaXhpbiBjb3JlLWZvY3VzLW92ZXItaW50ZXJuYWwoKSB7XG4gICAgb3V0bGluZTogbm9uZTtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG5cbiAgICAmOjphZnRlciB7XG4gICAgICAgIEBpbmNsdWRlIHBvc2l0aW9uKDBweCwgMHB4LCAwcHgsIDBweCk7XG4gICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgY29udGVudDogXCJcIjtcbiAgICAgICAgei1pbmRleDogMTtcbiAgICAgICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gICAgICAgIHVzZXItc2VsZWN0OiBub25lO1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWJhY2tncm91bmQtaW50ZXJuYWwoKTtcbiAgICB9XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLW91dGxpbmUtaW50ZXJuYWwoKSB7XG4gICAgb3V0bGluZTogdmFyKC0tYTExeS1zaGFkb3ctZm9jdXMtb3V0bGluZSk7XG4gICAgLy8gVXNlIHByaW1hcnkgZm9yIHRleHQgaW5wdXQgY29udHJvbHMuXG4gICAgJjppcyhcbiAgICAgICAgaW5wdXQ6bm90KFt0eXBlXSksXG4gICAgICAgIGlucHV0W3R5cGVePWRhdGVdLFxuICAgICAgICBpbnB1dFt0eXBlPWVtYWlsXSxcbiAgICAgICAgaW5wdXRbdHlwZT1tb250aF0sXG4gICAgICAgIGlucHV0W3R5cGU9bnVtYmVyXSxcbiAgICAgICAgaW5wdXRbdHlwZT1wYXNzd29yZF0sXG4gICAgICAgIGlucHV0W3R5cGU9c2VhcmNoXSxcbiAgICAgICAgaW5wdXRbdHlwZT10ZWxdLFxuICAgICAgICBpbnB1dFt0eXBlPXRleHRdLFxuICAgICAgICBpbnB1dFt0eXBlPXRpbWVdLFxuICAgICAgICBpbnB1dFt0eXBlPXVybF0sXG4gICAgICAgIGlucHV0W3R5cGU9d2Vla11cbiAgICApIHtcbiAgICAgICAgb3V0bGluZS1jb2xvcjogdmFyKC0tcHJpbWFyeSk7XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1pbnNldC1vdXRsaW5lLWludGVybmFsKCkge1xuICAgIEBpbmNsdWRlIGNvcmUtZm9jdXMtb3V0bGluZS1pbnRlcm5hbCgpO1xuICAgIG91dGxpbmUtb2Zmc2V0OiBjYWxjKHZhcigtLWExMXktc2hhZG93LWZvY3VzLWJvcmRlcldpZHRoKSAqIC0xKTtcbn1cblxuQG1peGluIGNvcmUtZm9jdXMtYmFja2dyb3VuZC1pbnRlcm5hbCgpIHtcbiAgICAtLWJhY2tncm91bmQtZm9jdXNlZDogdmFyKC0tYmFja2dyb3VuZC1mb2N1c2VkLCB2YXIoLS1hMTF5LWJhY2tncm91bmQtZm9jdXMtYmFja2dyb3VuZCkpO1xuICAgIC0tYmFja2dyb3VuZC1mb2N1c2VkLW9wYWNpdHk6IHZhcigtLWExMXktYmFja2dyb3VuZC1mb2N1cy1vcGFjaXR5KTtcbiAgICAtLWJhY2tncm91bmQ6IHZhcigtLWExMXktYmFja2dyb3VuZC1mb2N1cy1iYWNrZ3JvdW5kLXJnYik7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tYmFja2dyb3VuZCk7XG4gICAgb3V0bGluZTogbm9uZTtcbn1cblxuQG1peGluIGNvcmUtdHJhbnNpdGlvbigkcHJvcGVydGllczogYWxsLCAkZHVyYXRpb246IDUwMG1zLCAkdGltaW5nLWZ1bmN0aW9uOiBlYXNlLWluLW91dCkge1xuICAgICR0cmFuc2l0aW9uczogKCk7XG4gICAgQGVhY2ggJHByb3BlcnR5IGluICRwcm9wZXJ0aWVzIHtcbiAgICAgICR0cmFuc2l0aW9uczogbGlzdC5hcHBlbmQoJHRyYW5zaXRpb25zLCAkcHJvcGVydHkgJGR1cmF0aW9uICR0aW1pbmctZnVuY3Rpb24sIGNvbW1hKTtcbiAgICB9XG5cbiAgICAtd2Via2l0LXRyYW5zaXRpb246ICR0cmFuc2l0aW9ucztcbiAgICB0cmFuc2l0aW9uOiAkdHJhbnNpdGlvbnM7XG59XG5cbkBtaXhpbiBzci1vbmx5KCkge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB3aWR0aDogMXB4O1xuICAgIGhlaWdodDogMXB4O1xuICAgIHBhZGRpbmc6IDA7XG4gICAgbWFyZ2luOiAtMXB4O1xuICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgY2xpcDogcmVjdCgwLCAwLCAwLCAwKTtcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgIGJvcmRlcjogMDtcbn1cblxuQG1peGluIGVsbGlwc2lzKCRsaW5lczogMSkge1xuICAgIEBpZiAoJGxpbmVzID09IDEpIHtcbiAgICAgICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICAgICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gICAgfSBAZWxzZSB7XG4gICAgICAgIC8vIE9ubHkgc3VwcG9ydGVkIG9uIEFuZHJvaWQgMTI0KywgaU9zIDExKy4gaHR0cHM6Ly9jYW5pdXNlLmNvbS9jc3MtbGluZS1jbGFtcFxuICAgICAgICBAc3VwcG9ydHMgKC13ZWJraXQtbGluZS1jbGFtcDogMikge1xuICAgICAgICAgICAgLXdlYmtpdC1saW5lLWNsYW1wOiAkbGluZXM7XG4gICAgICAgICAgICAtd2Via2l0LWJveC1vcmllbnQ6IHZlcnRpY2FsO1xuICAgICAgICAgICAgZGlzcGxheTogLXdlYmtpdC1ib3g7XG4gICAgICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgICAgICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gICAgICAgICAgICB3aGl0ZS1zcGFjZTogbm9ybWFsO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5AbWl4aW4gcG9pbnRlci1ldmVudHMtb24tYnV0dG9ucygpIHtcbiAgICBhLFxuICAgIGlvbi1idXR0b24sXG4gICAgYnV0dG9uLFxuICAgIGF1ZGlvLFxuICAgIHZpZGVvLFxuICAgIHNlbGVjdCxcbiAgICBpbnB1dCxcbiAgICBpZnJhbWUsXG4gICAgW3JvbGU9XCJidXR0b25cIl0ge1xuICAgICAgICBwb2ludGVyLWV2ZW50czogdmlzaWJsZTtcbiAgICB9XG59XG5cbi8qKlxuICogU2FtZSBhcyBpdGVtLXB1c2gtc3ZnLXVybCBidXQgYWRtaXRzIGZsaXAtcnRsXG4gKi9cbkBtaXhpbiBwdXNoLWFycm93LWNvbG9yKCRmaWxsOiA2MjYyNjIsICRmbGlwLXJ0bDogZmFsc2UpIHtcbiAgICAkaXRlbS1kZXRhaWwtcHVzaC1zdmc6IFwiPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAxMiAyMCc+PHBhdGggZD0nTTIsMjBsLTItMmw4LThMMCwybDItMmwxMCwxMEwyLDIweicgZmlsbD0nI3skZmlsbH0nLz48L3N2Zz5cIjtcblxuICAgIEBpbmNsdWRlIHN2Zy1iYWNrZ3JvdW5kLWltYWdlKCRpdGVtLWRldGFpbC1wdXNoLXN2ZywgJGZsaXAtcnRsKTtcbn1cblxuQG1peGluIGJvcmRlci1zdGFydCgkcHgsICR0eXBlOiBudWxsLCAkY29sb3I6IG51bGwpIHtcbiAgICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKGJvcmRlciwgJHB4ICR0eXBlICRjb2xvciwgbnVsbCk7XG59XG5cbkBtaXhpbiBib3JkZXItZW5kKCRweCwgJHR5cGU6IG51bGwsICRjb2xvcjogbnVsbCkge1xuICAgIEBpbmNsdWRlIHByb3BlcnR5LWhvcml6b250YWwoYm9yZGVyLCBudWxsLCAkcHggJHR5cGUgJGNvbG9yKTtcbn1cblxuQG1peGluIHNhZmUtYXJlYS1wYWRkaW5nLXN0YXJ0KCkge1xuICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1sZWZ0KTtcbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICAgIHBhZGRpbmctbGVmdDogMHB4O1xuICAgICAgICBwYWRkaW5nLXJpZ2h0OiB2YXIoLS1pb24tc2FmZS1hcmVhLXJpZ2h0KTtcbiAgICB9XG59XG5cbkBtaXhpbiBzYWZlLWFyZWEtcGFkZGluZy1lbmQoKSB7XG4gICAgcGFkZGluZy1yaWdodDogdmFyKC0taW9uLXNhZmUtYXJlYS1yaWdodCk7XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgICBwYWRkaW5nLXJpZ2h0OiAwcHg7XG4gICAgICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1sZWZ0KTtcbiAgICB9XG59XG5cbkBtaXhpbiBzYWZlLWFyZWEtcGFkZGluZy1ob3Jpem9udGFsKCkge1xuICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1sZWZ0KTtcbiAgICBwYWRkaW5nLXJpZ2h0OiB2YXIoLS1pb24tc2FmZS1hcmVhLXJpZ2h0KTtcbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICAgIHBhZGRpbmctbGVmdDogdmFyKC0taW9uLXNhZmUtYXJlYS1yaWdodCk7XG4gICAgICAgIHBhZGRpbmctcmlnaHQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtbGVmdCk7XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1oZWFkaW5ncygpIHtcbiAgICBoMSB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmcxLWZvbnQpO1xuICAgIH1cbiAgICBoMiwgLml0ZW0taGVhZGluZyB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmcyLWZvbnQpO1xuICAgIH1cbiAgICBoMyB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmczLWZvbnQpO1xuICAgIH1cbiAgICBoNCB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmc0LWZvbnQpO1xuICAgIH1cbiAgICBoNSB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmc1LWZvbnQpO1xuICAgIH1cbiAgICBoNiB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmc2LWZvbnQpO1xuICAgIH1cbn1cblxuQG1peGluIGRhcmttb2RlKCkge1xuICAgIEBhdC1yb290IDpyb290LmRhcmsgJiB7XG4gICAgICAgIEBjb250ZW50O1xuICAgIH1cbn1cblxuQG1peGluIGhvcml6b250YWxfc2Nyb2xsX2l0ZW0oJHdpZHRoLCAkbWluLXdpZHRoLCAkbWF4LXdpZHRoKSB7XG4gICAgZmxleDogMCAwICR3aWR0aDtcbiAgICBtaW4td2lkdGg6ICRtaW4td2lkdGg7XG4gICAgbWF4LXdpZHRoOiAkbWF4LXdpZHRoO1xuICAgIGFsaWduLXNlbGY6IHN0cmV0Y2g7XG4gICAgZGlzcGxheTogYmxvY2s7XG5cbiAgICBpb24tY2FyZCB7XG4gICAgICAgIC0tdmVydGljYWwtc3BhY2luZzogMTBweDtcbiAgICAgICAgLS1ob3Jpem9udGFsLXNwYWNpbmc6IDEwcHg7XG5cbiAgICAgICAgd2lkdGg6IGNhbGMoMTAwJSAtIHZhcigtLWhvcml6b250YWwtc3BhY2luZykgLSB2YXIoLS1ob3Jpem9udGFsLXNwYWNpbmcpKTtcbiAgICAgICAgaGVpZ2h0OiBjYWxjKDEwMCUgLSB2YXIoLS12ZXJ0aWNhbC1zcGFjaW5nKSAtIHZhcigtLXZlcnRpY2FsLXNwYWNpbmcpKTtcbiAgICAgICAgbWFyZ2luOiB2YXIoLS12ZXJ0aWNhbC1zcGFjaW5nKSB2YXIoLS1ob3Jpem9udGFsLXNwYWNpbmcpO1xuXG4gICAgICAgIEBtZWRpYSAobWF4LXdpZHRoOiAzNjBweCkge1xuICAgICAgICAgICAgLS1ob3Jpem9udGFsLXNwYWNpbmc6IDZweDtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuLy8gQ29sb3IgbWl4aW5zLlxuQGZ1bmN0aW9uIGdldF9icmlnaHRuZXNzKCRjb2xvcikge1xuICAgIEByZXR1cm4gbWF0aC5kaXYocmVkKCRjb2xvcikgKyBncmVlbigkY29sb3IpICsgYmx1ZSgkY29sb3IpLCAzKTtcbn1cblxuLy8gR2V0IHRoZSBiZXR0ZXIgY29sb3IgY29udHJhc3QgdXNpbmcgV0NBRyBhbGdvcnl0aG0uXG5AZnVuY3Rpb24gZ2V0X2NvbnRyYXN0X2NvbG9yKCRjb2xvcikge1xuICAgICRsdW1pYW5jZTogbHVtaW5hbmNlKCRjb2xvcik7XG5cbiAgICAvLyBXaGl0ZSBsdW1pYW5jZSBpcyAxLlxuICAgICR3aGl0ZUNvbnRyYXN0OiBtYXRoLmRpdigkbHVtaWFuY2UgKyAwLjA1LCAxICsgMC4wNSk7XG4gICAgLy8gV2hpdGUgbHVtaWFuY2UgaXMgMC5cbiAgICAkYmxhY2tDb250cmFzdDogbWF0aC5kaXYoMC4wNSwgJGx1bWlhbmNlICsgMC4wNSk7XG5cbiAgICBAcmV0dXJuIGlmKCR3aGl0ZUNvbnRyYXN0IDwgJGJsYWNrQ29udHJhc3QsIHdoaXRlLCBibGFjayk7XG59XG5cbi8vIENvbG9yIGNvbnRyYXN0IHVzaW5nIHlpcSBhcHJveGltYXRpb24gd2l0aCAxNTAgdGhyZXNob2xkLlxuQGZ1bmN0aW9uIGdldF9jb250cmFzdF9jb2xvcl95aXEoJGNvbG9yLCAkZGFyazogYmxhY2ssICRsaWdodDogd2hpdGUpIHtcbiAgICAkcjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwicmVkXCIpO1xuICAgICRnOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJncmVlblwiKTtcbiAgICAkYjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiYmx1ZVwiKTtcblxuICAgICR5aXE6IG1hdGguZGl2KCgkciAqIDI5OSkgKyAoJGcgKiA1ODcpICsgKCRiICogMTE0KSwgMTAwMCk7XG5cbiAgICBAcmV0dXJuIGlmKCR5aXEgPj0gMTI4LCAkZGFyaywgJGxpZ2h0KTtcbn1cblxuLy8gV0NBRyBjb250cmFzdCBhbGdvcml0aG1cbkBmdW5jdGlvbiBjaGVjay1jb250cmFzdCgkZm9yZWdyb3VuZCwgJGJhY2tncm91bmQpIHtcbiAgICAkZm9yZWdyb3VuZEx1bWlhbmNlOiBsdW1pbmFuY2UoJGZvcmVncm91bmQpO1xuICAgICRiYWNrZ3JvdW5kTHVtaW5hbmNlOiBsdW1pbmFuY2UoJGJhY2tncm91bmQpO1xuXG4gICAgQGlmICgkYmFja2dyb3VuZEx1bWluYW5jZSA8ICRmb3JlZ3JvdW5kTHVtaWFuY2UpIHtcbiAgICAgICAgQHJldHVybiBtYXRoLmRpdigkYmFja2dyb3VuZEx1bWluYW5jZSArIDAuMDUsICRmb3JlZ3JvdW5kTHVtaWFuY2UgKyAwLjA1KTtcbiAgICB9IEBlbHNlIHtcbiAgICAgICAgQHJldHVybiBtYXRoLmRpdigkZm9yZWdyb3VuZEx1bWlhbmNlICsgMC4wNSwgJGJhY2tncm91bmRMdW1pbmFuY2UgKyAwLjA1KTtcbiAgICB9XG59XG5cbkBmdW5jdGlvbiBsdW1pbmFuY2UoJGNvbG9yKSB7XG4gICAgJHI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcInJlZFwiKTtcbiAgICAkZzogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiZ3JlZW5cIik7XG4gICAgJGI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImJsdWVcIik7XG5cbiAgICAkcjogY29tcG9uZW50LWx1bWluYW5jZSgkcik7XG4gICAgJGc6IGNvbXBvbmVudC1sdW1pbmFuY2UoJGcpO1xuICAgICRiOiBjb21wb25lbnQtbHVtaW5hbmNlKCRiKTtcblxuICAgIEByZXR1cm4gJHIgKiAwLjIxMjYgKyAkZyAqIDAuNzE1MiArICRiICogMC4wNzIyO1xufVxuXG5AZnVuY3Rpb24gY29tcG9uZW50LWx1bWluYW5jZSgkdmFsdWUpIHtcbiAgICAkdmFsdWU6IG1hdGguZGl2KCR2YWx1ZSwgMjU1KTtcblxuICAgIEBpZiAoJHZhbHVlIDw9IDAuMDM5MjgpIHtcbiAgICAgICAgQHJldHVybiBtYXRoLmRpdigkdmFsdWUsIDEyLjkyKTtcbiAgICB9IEBlbHNlIHtcbiAgICAgICAgQHJldHVybiBtYXRoLnBvdyhtYXRoLmRpdigkdmFsdWUgKyAwLjA1NSwgMS4wNTUpLCAyLjQpO1xuICAgIH1cbn1cbiIsIi8qXG4gKiBBcHAgQ3VzdG9tIEFwcCB2YXJpYWJsZXMgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogUGxhY2UgaGVyZSBhbGwgY3VzdG9tIGFwcCB2YXJpYWJsZXMuXG4gKi9cbiIsIi8qXG4gKiBBcHAgR2xvYmFsIHZhcmlhYmxlcyBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBQbGFjZSBoZXJlIGFsbCBnbG9iYWwgdmFyaWFibGVzLlxuICovXG5cbkB1c2UgXCJzYXNzOmNvbG9yXCI7XG5cbiR3aGl0ZTogICAgICAgI2ZmZmZmZiAhZGVmYXVsdDtcbiRncmF5LTEwMDogICAgI2Y4ZjlmYSAhZGVmYXVsdDtcbiRncmF5LTIwMDogICAgI2U5ZWNlZiAhZGVmYXVsdDtcbiRncmF5LTMwMDogICAgI2RlZTJlNiAhZGVmYXVsdDsgLy8gU3Ryb2tlXG4kZ3JheS00MDA6ICAgICNjZWQ0ZGEgIWRlZmF1bHQ7XG4kZ3JheS01MDA6ICAgICM4Zjk1OWUgIWRlZmF1bHQ7IC8vIFN0cm9rZSBvbiBpbnB1dHNcbiRncmF5LTYwMDogICAgIzZhNzM3YiAhZGVmYXVsdDtcbiRncmF5LTcwMDogICAgIzQ5NTA1NyAhZGVmYXVsdDtcbiRncmF5LTgwMDogICAgIzM0M2E0MCAhZGVmYXVsdDtcbiRncmF5LTkwMDogICAgIzI4MjgyOCAhZGVmYXVsdDsgLy8gQ29weSB0ZXh0XG4kYmxhY2s6ICAgICAgICMwMDAwMDAgIWRlZmF1bHQ7IC8vIEF2b2lkIHVzYWdlXG5cbiRibHVlOiAgICAgICAgIzBmNmNiZiAhZGVmYXVsdDtcbiRjeWFuOiAgICAgICAgIzAwODE5NiAhZGVmYXVsdDsgLy8gTm90IHVzZWQuXG4kZ3JlZW46ICAgICAgICMzNTdhMzIgIWRlZmF1bHQ7XG4kcmVkOiAgICAgICAgICNjYTMxMjAgIWRlZmF1bHQ7XG4keWVsbG93OiAgICAgICNmMGFkNGUgIWRlZmF1bHQ7XG5cbiRicmFuZC1jb2xvcjogI2Y5ODAxMiAhZGVmYXVsdDtcblxuJHRleHQtY29sb3I6ICAgICAgICAgICAgICAgJGdyYXktOTAwICFkZWZhdWx0O1xuJHRleHQtY29sb3ItcmdiOiAgICAgICAgICAgY29sb3ItdG8tcmdiLWxpc3QoJHRleHQtY29sb3IpICFkZWZhdWx0O1xuJHRleHQtY29sb3ItZGFyazogICAgICAgICAgJHdoaXRlICFkZWZhdWx0O1xuJHRleHQtY29sb3ItZGFyay1yZ2I6ICAgICAgY29sb3ItdG8tcmdiLWxpc3QoJHRleHQtY29sb3ItZGFyaykgIWRlZmF1bHQ7XG5cbiRiYWNrZ3JvdW5kLWNvbG9yOiAgICAgICAgICAkd2hpdGUgIWRlZmF1bHQ7XG4kYmFja2dyb3VuZC1jb2xvci1yZ2I6ICAgICAgY29sb3ItdG8tcmdiLWxpc3QoJGJhY2tncm91bmQtY29sb3IpICFkZWZhdWx0O1xuJGJhY2tncm91bmQtY29sb3ItZGFyazogICAgICRncmF5LTkwMCAhZGVmYXVsdDsgLy8gIzFhMWExYVxuJGJhY2tncm91bmQtY29sb3ItZGFyay1yZ2I6IGNvbG9yLXRvLXJnYi1saXN0KCRiYWNrZ3JvdW5kLWNvbG9yLWRhcmspICFkZWZhdWx0O1xuXG4kaW9uLWl0ZW0tYmFja2dyb3VuZDogICAgICAkd2hpdGUgIWRlZmF1bHQ7XG4kaW9uLWl0ZW0tYmFja2dyb3VuZC1yZ2I6ICBjb2xvci10by1yZ2ItbGlzdCgkaW9uLWl0ZW0tYmFja2dyb3VuZCkgIWRlZmF1bHQ7XG4kaW9uLWl0ZW0tYmFja2dyb3VuZC1kYXJrOiAkZ3JheS05MDAgIWRlZmF1bHQ7XG4kaW9uLWl0ZW0tYmFja2dyb3VuZC1kYXJrLXJnYjogY29sb3ItdG8tcmdiLWxpc3QoJGlvbi1pdGVtLWJhY2tncm91bmQtZGFyaykgIWRlZmF1bHQ7XG5cbiRwcmltYXJ5OiAgICAgICRicmFuZC1jb2xvciAhZGVmYXVsdDtcbiRwcmltYXJ5LWRhcms6ICRicmFuZC1jb2xvciAhZGVmYXVsdDtcbiRzZWNvbmRhcnk6ICAgICRncmF5LTMwMCAhZGVmYXVsdDtcbiRkYW5nZXI6ICAgICAgICRyZWQgIWRlZmF1bHQ7XG4kd2FybmluZzogICAgICAkeWVsbG93ICFkZWZhdWx0O1xuJHN1Y2Nlc3M6ICAgICAgJGdyZWVuICFkZWZhdWx0O1xuJGluZm86ICAgICAgICAgJGJsdWUgIWRlZmF1bHQ7XG4kbGlnaHQ6ICAgICAgICAkZ3JheS0xMDAgIWRlZmF1bHQ7XG4kbWVkaXVtOiAgICAgICAkZ3JheS03MDAgIWRlZmF1bHQ7XG4kZGFyazogICAgICAgICAkZ3JheS05MDAgIWRlZmF1bHQ7XG5cbiRjb2xvcnM6ICAoXG4gICAgcHJpbWFyeTogKGxpZ2h0OiAkcHJpbWFyeSwgZGFyazogJHByaW1hcnktZGFyayksXG4gICAgc2Vjb25kYXJ5OiAobGlnaHQ6ICRzZWNvbmRhcnksIGRhcms6ICRncmF5LTcwMCksXG4gICAgc3VjY2VzczogKGxpZ2h0OiAkc3VjY2VzcyksXG4gICAgd2FybmluZzogKGxpZ2h0OiAkd2FybmluZyksXG4gICAgZGFuZ2VyOiAgKGxpZ2h0OiAkZGFuZ2VyKSxcbiAgICBpbmZvOiAobGlnaHQ6ICRpbmZvKSxcbiAgICBsaWdodDogKGxpZ2h0OiAkbGlnaHQsIGRhcms6ICRkYXJrKSxcbiAgICBtZWRpdW06IChsaWdodDogJG1lZGl1bSwgZGFyazogJGdyYXktMjAwKSxcbiAgICBkYXJrOiAobGlnaHQ6ICRkYXJrLCBkYXJrOiAkbGlnaHQpLFxuKSAhZGVmYXVsdDtcblxuLyoqXG4gKiBMYXlvdXQgQnJlYWtwb2ludHNcbiAqXG4gKiBodHRwczovL2lvbmljZnJhbWV3b3JrLmNvbS9kb2NzL2xheW91dC9ncmlkI2RlZmF1bHQtYnJlYWtwb2ludHNcbiAqL1xuXG4vLyBUaGUgbWluaW11bSBkaW1lbnNpb25zIGF0IHdoaWNoIHlvdXIgbGF5b3V0IHdpbGwgY2hhbmdlLFxuLy8gYWRhcHRpbmcgdG8gZGlmZmVyZW50IHNjcmVlbiBzaXplcywgZm9yIHVzZSBpbiBtZWRpYSBxdWVyaWVzXG4kc2NyZWVuLWJyZWFrcG9pbnRzOiAoXG4gICAgeHM6IDBweCxcbiAgICBzbTogNTc2cHgsXG4gICAgbWQ6IDc2OHB4LFxuICAgIGxnOiA5OTJweCxcbiAgICB0YWJsZXQ6IDk5MnB4LFxuICAgIHhsOiAxMjAwcHhcbikgIWRlZmF1bHQ7XG5cbiRjb3JlLWNvdXJzZS1pbWFnZS1iYWNrZ3JvdW5kOiAjODFlY2VjLCAjNzRiOWZmLCAjYTI5YmZlLCAjZGZlNmU5LCAjMDBiODk0LCAjMDk4NGUzLCAjYjJiZWMzLCAjZmRjYjZlLCAjZmQ3OWE4LCAjNmM1Y2U3ICFkZWZhdWx0O1xuJGNvcmUtZGQtcXVlc3Rpb24tY29sb3JzOiAjRkZGRkZGLCAjQjBDNERFLCAjRENEQ0RDLCAjRDhCRkQ4LCAjODdDRUZBLCAjREFBNTIwLCAjRkZENzAwLCAjRjBFNjhDICFkZWZhdWx0O1xuJGNvcmUtdGV4dC1oaWdodGxpZ2h0LWJhY2tncm91bmQtY29sb3I6IGNvbG9yLmFkanVzdCgkYmx1ZSwgJGxpZ2h0bmVzczogNDAlKSAhZGVmYXVsdDtcblxuJGNvcmUtZml4ZWQtdXJsOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWFsd2F5cy1zaG93LW1haW4tbWVudTogZmFsc2UgIWRlZmF1bHQ7XG4vLyBEZXByZWNhdGVkIGluIDUuMywgdXNlIHRoZSBuZXcgcGVyLXNpdGUgZGlzYWJsZWQgZmVhdHVyZSBpbnN0ZWFkLlxuJGNvcmUtZm9ybWF0LXRleHQtbmV2ZXItc2hvcnRlbjogZmFsc2UgIWRlZmF1bHQ7XG5cbiRjb3JlLWhpZGUtY291cnNlaW1hZ2Utb24tY291cnNlOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWhpZGUtcHJvZ3Jlc3Mtb24tY291cnNlOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWhpZGUtcHJvZ3Jlc3Mtb24tc2VjdGlvbi1zZWxlY3RvcjogZmFsc2UgIWRlZmF1bHQ7XG5cbiRjb3JlLWNvdXJzZS1oaWRlLXByb2dyZXNzLW9uLWxpc3QtaXRlbXM6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtY291cnNlLWhpZGUtdGh1bWItb24tY2FyZHM6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtY291cnNlLXRodW1iLW9uLWNhcmRzLWJhY2tncm91bmQ6IG51bGwgIWRlZmF1bHQ7XG4kY29yZS1jb3Vyc2UtaGlkZS1wcm9ncmVzcy1vbi1jYXJkczogZmFsc2UgIWRlZmF1bHQ7XG5cbi8vIENvbmZpZ3VyYXRpb24gb3B0aW9ucyBmb3IgbG9naW4gcGFnZS5cbiRjb3JlLWxvZ2luLWJ1dHRvbi1vdXRsaW5lOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWxvZ2luLWJ1dHRvbi1vdXRsaW5lLWRhcms6ICRjb3JlLWxvZ2luLWJ1dHRvbi1vdXRsaW5lICFkZWZhdWx0O1xuJGNvcmUtbG9naW4tbG9hZGluZy1jb2xvcjogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1sb2FkaW5nLWNvbG9yLWRhcms6ICR0ZXh0LWNvbG9yLWRhcmsgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1oaWRlLWZvcmdvdC1wYXNzd29yZDogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1oaWRlLW5lZWQtaGVscDogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1oaWRlLXFyY29kZTogZmFsc2UgIWRlZmF1bHQ7XG5cbi8vIENvbmZpZ3VyYXRpb24gb3B0aW9ucyBmb3IgbW9yZSBwYWdlLiAoZGVwcmVjYXRlZCBvbiA0LjApXG4kY29yZS1tb3JlLWhpZGUtc2l0ZWluZm86IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbW9yZS1oaWRlLXNpdGVuYW1lOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLW1vcmUtaGlkZS1zaXRldXJsOiBmYWxzZSAhZGVmYXVsdDtcblxuLy8gQ29uZmlndXJhdGlvbiBvcHRpb25zIGZvciB1c2VyIHBhZ2UuXG4kY29yZS11c2VyLWhpZGUtc2l0ZWluZm86ICRjb3JlLW1vcmUtaGlkZS1zaXRlaW5mbyAhZGVmYXVsdDtcbiRjb3JlLXVzZXItaGlkZS1zaXRlbmFtZTogJGNvcmUtbW9yZS1oaWRlLXNpdGVuYW1lICFkZWZhdWx0O1xuJGNvcmUtdXNlci1oaWRlLXNpdGV1cmw6ICRjb3JlLW1vcmUtaGlkZS1zaXRldXJsICFkZWZhdWx0O1xuXG4vLyBBY3Rpdml0eSBpY29uIGJhY2tncm91bmQgY29sb3JzLiBPbmx5IHVzZWQgb24gNC4wLTQuMy4gQGRlcHJlY2F0ZWRvbm1vb2RsZSBzaW5jZSA0LjQuXG4kYWN0aXZpdHktaWNvbi1iYWNrZ3JvdW5kLWNvbG9yczogKFxuICAgIGFkbWluaXN0cmF0aW9uOiAjNWQ2M2Y2LFxuICAgIGFzc2Vzc21lbnQ6ICNlYjY2YTIsXG4gICAgY29sbGFib3JhdGlvbjogI2Y3NjM0ZCxcbiAgICBjb21tdW5pY2F0aW9uOiAjMTFhNjc2LFxuICAgIGNvbnRlbnQ6ICMzOTliZTIsXG4gICAgaW50ZXJmYWNlOiAjYTM3OGZmXG4pICFkZWZhdWx0O1xuXG4vLyBNb29kbGUgNC40IG9ud2FyZHMuXG4kYWN0aXZpdHktaWNvbi1jb2xvcnM6IChcbiAgICBhZG1pbmlzdHJhdGlvbjogI2RhNThlZixcbiAgICBhc3Nlc3NtZW50OiAjZjkwMDg2LFxuICAgIGNvbGxhYm9yYXRpb246ICM1YjQwZmYsXG4gICAgY29tbXVuaWNhdGlvbjogI2ViNjIwMCxcbiAgICBjb250ZW50OiAjMDA5OWFkLFxuICAgIGludGVyYWN0aXZlY29udGVudDogIzhkM2QxYlxuKSAhZGVmYXVsdDtcblxuJGFjdGl2aXR5LWljb24tY29sb3ItZmlsdGVyczogKFxuICAgIGFkbWluaXN0cmF0aW9uOiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoNDUlKSBzZXBpYSg0NiUpIHNhdHVyYXRlKDM4MTklKSBodWUtcm90YXRlKDI2MGRlZykgYnJpZ2h0bmVzcygxMDElKSBjb250cmFzdCg4NyUpLFxuICAgIGFzc2Vzc21lbnQ6IGJyaWdodG5lc3MoMCUpIGludmVydCgzNiUpIHNlcGlhKDk4JSkgc2F0dXJhdGUoNjk2OSUpIGh1ZS1yb3RhdGUoMzE1ZGVnKSBicmlnaHRuZXNzKDkwJSkgY29udHJhc3QoMTE5JSksXG4gICAgY29sbGFib3JhdGlvbjogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDI1JSkgc2VwaWEoNTQlKSBzYXR1cmF0ZSg2MjI2JSkgaHVlLXJvdGF0ZSgyNDVkZWcpIGJyaWdodG5lc3MoMTAwJSkgY29udHJhc3QoMTAyJSksXG4gICAgY29tbXVuaWNhdGlvbjogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDQ4JSkgc2VwaWEoNzQlKSBzYXR1cmF0ZSg0ODg3JSkgaHVlLXJvdGF0ZSgxMWRlZykgYnJpZ2h0bmVzcygxMDIlKSBjb250cmFzdCgxMDElKSxcbiAgICBjb250ZW50OiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoNDklKSBzZXBpYSg1MiUpIHNhdHVyYXRlKDQ2NzUlKSBodWUtcm90YXRlKDE1NmRlZykgYnJpZ2h0bmVzcyg4OSUpIGNvbnRyYXN0KDEwMiUpLFxuICAgIGludGVyYWN0aXZlY29udGVudDogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDI1JSkgc2VwaWEoNjMlKSBzYXR1cmF0ZSgxMTUyJSkgaHVlLXJvdGF0ZSgzNDRkZWcpIGJyaWdodG5lc3MoOTQlKSBjb250cmFzdCg5MSUpXG4pICFkZWZhdWx0O1xuXG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY2F0ZWdvcnk6ICM4ZTI0YWEgIWRlZmF1bHQ7XG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY291cnNlOiAkcmVkICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWdyb3VwOiAkeWVsbG93ICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LXVzZXI6ICRibHVlICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LXNpdGU6ICRncmVlbiAhZGVmYXVsdDtcblxuLy8gQ2FsZW5kYXIgZXZlbnQgY2F0ZWdvcnkgYmFja2dyb3VuZCBjb2xvcnMuXG4kY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY29sb3JzOiAoXG4gICAgY2F0ZWdvcnk6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1jYXRlZ29yeSxcbiAgICBjb3Vyc2U6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1jb3Vyc2UsXG4gICAgZ3JvdXA6ICRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1ncm91cCxcbiAgICB1c2VyOiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktdXNlcixcbiAgICBzaXRlOiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktc2l0ZSxcbikgIWRlZmF1bHQ7XG4iLCJAdXNlIFwic3JjL3RoZW1lL2dsb2JhbHNcIiBhcyAqO1xuXG5cbjpob3N0IDo6bmctZGVlcCB7XG4gICAgaW9uLWl0ZW0ubGF0ZXN1Ym1pc3Npb24sXG4gICAgaW9uLWl0ZW0ub3ZlcmR1ZSB7XG4gICAgICAgIGJvcmRlci1ib3R0b206IDNweCBzb2xpZCB2YXIoLS1kYW5nZXIpICFpbXBvcnRhbnQ7XG4gICAgICAgIGlvbi1pY29uIHtcbiAgICAgICAgICAgIGNvbG9yOiB2YXIoLS1kYW5nZXIpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgaW9uLWl0ZW0uZWFybHlzdWJtaXNzaW9uIHtcbiAgICAgICAgYm9yZGVyLWJvdHRvbTogM3B4IHNvbGlkIHZhcigtLXN1Y2Nlc3MpICFpbXBvcnRhbnQ7XG4gICAgICAgIGlvbi1pY29uIHtcbiAgICAgICAgICAgIGNvbG9yOiB2YXIoLS1zdWNjZXNzKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGlvbi1pdGVtLnN1Ym1pc3Npb25lZGl0YWJsZSBwIHtcbiAgICAgICAgY29sb3I6IHZhcigtLWRhbmdlcik7XG4gICAgfVxuXG4gICAgLmNvcmUtZ3JhZGluZy1zdW1tYXJ5IC5hZHZhbmNlZGdyYWRlIHtcbiAgICAgICAgZGlzcGxheTogbm9uZTtcbiAgICB9XG5cbiAgICAuY29yZS1ncmFkaW5nLXN1bW1hcnktZ3JhZGUge1xuICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICBnYXA6IDAuMjVyZW07XG5cbiAgICAgICAgaW9uLWljb24ge1xuICAgICAgICAgICAgZmxleC1zaHJpbms6IDA7XG4gICAgICAgIH1cblxuICAgICAgICAucGVuYWx0eS1pbmRpY2F0b3ItaWNvbiB7XG4gICAgICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLmNvcmUtZ3JhZGluZy1zdW1tYXJ5LXBlbmFsdHkge1xuICAgICAgICBjb2xvcjogdmFyKC0tZGFuZ2VyKTtcbiAgICAgICAgZm9udC1zaXplOiAwLjc1ZW07XG4gICAgfVxuXG4gICAgaW9uLWJhZGdlIHtcbiAgICAgICAgbWFyZ2luLWxlZnQ6IDJweDtcbiAgICAgICAgbWFyZ2luLXJpZ2h0OiAycHg7XG4gICAgfVxuXG4gICAgY29yZS10aW1lciB7XG4gICAgICAgICYuY29yZS10aW1lci11bmRlci0zMDAge1xuICAgICAgICAgICAgLS10aW1lci1iYWNrZ3JvdW5kOiB2YXIoLS1kYW5nZXItdGludCk7XG4gICAgICAgICAgICAtLXRpbWVyLXRleHQtY29sb3I6IHZhcigtLWRhbmdlci1zaGFkZSk7XG4gICAgICAgIH1cblxuICAgICAgICAmLmNvcmUtdGltZXItdW5kZXItOTAwIHtcbiAgICAgICAgICAgIC0tdGltZXItYmFja2dyb3VuZDogdmFyKC0td2FybmluZy10aW50KTtcbiAgICAgICAgICAgIC0tdGltZXItdGV4dC1jb2xvcjogdmFyKC0td2FybmluZy1zaGFkZSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBpb24tYWNjb3JkaW9uLWdyb3VwIHtcbiAgICAgICAgaDMge1xuICAgICAgICAgICAgZm9udDogdmFyKC0tbWRsLXR5cG9ncmFwaHktc3VidGl0bGUtZm9udC1tZCk7XG4gICAgICAgIH1cbiAgICAgICAgaDQge1xuICAgICAgICAgICAgZm9udDogdmFyKC0tbWRsLXR5cG9ncmFwaHktc3VidGl0bGUtZm9udC1zbSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAuZ3JhZGVyIHtcbiAgICAgICAgLS1jb3JlLWF2YXRhci1zaXplOiAzMnB4O1xuICAgIH1cblxuICAgIHAuY29sbGFwc2UtY29udGVudCB7XG4gICAgICAgIC0tZ3JhZGllbnQtc2l6ZTogMjBweDtcblxuICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgICBtaW4taGVpZ2h0OiAzMnB4O1xuICAgICAgICBtYXgtaGVpZ2h0OiAxMjBweDtcbiAgICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuXG4gICAgICAgICY6YmVmb3JlIHtcbiAgICAgICAgICAgIGNvbnRlbnQ6ICcnO1xuICAgICAgICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgQGluY2x1ZGUgcG9zaXRpb24obnVsbCwgMCwgMCwgMCk7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQodG8gYm90dG9tLCByZ2JhKHZhcigtLWJhY2tncm91bmQtZ3JhZGllbnQtcmdiKSwgMCkgY2FsYygxMDAlIC0gdmFyKC0tZ3JhZGllbnQtc2l6ZSkpLCByZ2JhKHZhcigtLWJhY2tncm91bmQtZ3JhZGllbnQtcmdiKSwgMSkgY2FsYygxMDAlIC0gNHB4KSk7XG4gICAgICAgICAgICB6LWluZGV4OiA2O1xuICAgICAgICB9XG4gICAgfVxufVxuXG5pb24tY2hlY2tib3hbbmFtZT1cInN1Ym1pc3Npb25zdGF0ZW1lbnRcIl0gY29yZS1mb3JtYXQtdGV4dCB7XG4gICAgZGlzcGxheTogaW5saW5lO1xufVxuXG46aG9zdC1jb250ZXh0KDpyb290LmRhcmspIDo6bmctZGVlcCB7XG4gICAgaW9uLWl0ZW0uc3VibWlzc2lvbmVkaXRhYmxlIHAge1xuICAgICAgICBjb2xvcjogdmFyKC0tZGFuZ2VyLXRpbnQpO1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_assign_components_submission_submission_ts.js.map