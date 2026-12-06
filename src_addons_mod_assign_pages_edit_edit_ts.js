"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_assign_pages_edit_edit_ts"],{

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

/***/ 45755
/*!**************************************************!*\
  !*** ./src/addons/mod/assign/pages/edit/edit.ts ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModAssignEditPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_fileuploader_services_fileuploader_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader-helper */ 64847);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_assign__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/assign */ 5505);
/* harmony import */ var _services_assign_helper__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../services/assign-helper */ 20218);
/* harmony import */ var _services_assign_offline__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/assign-offline */ 4175);
/* harmony import */ var _services_assign_sync__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/assign-sync */ 75217);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../constants */ 66016);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _components_submission_plugin_submission_plugin__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../components/submission-plugin/submission-plugin */ 58841);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_file_file__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/components/file/file */ 6128);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_timer_timer__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/components/timer/timer */ 34198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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


































const _c0 = ["editSubmissionForm"];
const _c1 = () => [300, 900];
function AddonModAssignEditPage_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "core-timer", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("finished", function AddonModAssignEditPage_Conditional_14_Conditional_1_Template_core_timer_finished_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.timeUp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("endTime", ctx_r1.timeLimitEndTime)("timerText", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](1, 5, "addon.mod_assign.assigntimeleft"))("align", "center")("timeLeftClassThreshold", -1)("underTimeClassThresholds", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction0"](7, _c1));
  }
}
function AddonModAssignEditPage_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](2, "core-format-text", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("text", ctx_r1.activityInstructions)("component", ctx_r1.component)("componentId", ctx_r1.moduleId)("contextInstanceId", ctx_r1.moduleId)("courseId", ctx_r1.courseId);
  }
}
function AddonModAssignEditPage_Conditional_14_Conditional_3_core_file_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](0, "core-file", 9);
  }
  if (rf & 2) {
    const file_r3 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("file", file_r3)("component", ctx_r1.component)("componentId", ctx_r1.moduleId);
  }
}
function AddonModAssignEditPage_Conditional_14_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](0, AddonModAssignEditPage_Conditional_14_Conditional_3_core_file_0_Template, 1, 3, "core-file", 14);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngForOf", ctx_r1.introAttachments);
  }
}
function AddonModAssignEditPage_Conditional_14_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-checkbox", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModAssignEditPage_Conditional_14_Conditional_6_Template_ion_checkbox_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](ctx_r1.submissionStatementAccepted, $event) || (ctx_r1.submissionStatementAccepted = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](2, "core-format-text", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](3, "input", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.submissionStatementAccepted);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("text", ctx_r1.submissionStatement)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngModel", ctx_r1.submissionStatementAccepted);
  }
}
function AddonModAssignEditPage_Conditional_14_addon_mod_assign_submission_plugin_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](0, "addon-mod-assign-submission-plugin", 18);
  }
  if (rf & 2) {
    const plugin_r5 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("assign", ctx_r1.assign)("submission", ctx_r1.userSubmission)("plugin", plugin_r5)("edit", true)("allowOffline", true);
  }
}
function AddonModAssignEditPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModAssignEditPage_Conditional_14_Conditional_1_Template, 2, 8, "core-timer", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](2, AddonModAssignEditPage_Conditional_14_Conditional_2_Template, 3, 5, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](3, AddonModAssignEditPage_Conditional_14_Conditional_3_Template, 1, 1, "core-file", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](4, "form", 10, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](6, AddonModAssignEditPage_Conditional_14_Conditional_6_Template, 4, 4, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](7, AddonModAssignEditPage_Conditional_14_addon_mod_assign_submission_plugin_7_Template, 1, 5, "addon-mod-assign-submission-plugin", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r1.timeLimitEndTime > 0 ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r1.activityInstructions ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"]((ctx_r1.assign == null ? null : ctx_r1.assign.submissionattachments) ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r1.submissionStatement ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngForOf", ctx_r1.userSubmission.plugins);
  }
}
/**
 * Page that allows adding or editing an assigment submission.
 */
class AddonModAssignEditPage {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('editSubmissionForm', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.submissionStatementAccepted = false; // Whether submission statement is accepted.
    this.loaded = false; // Whether data has been loaded.
    this.timeLimitEndTime = 0; // If time limit is enabled, the end time for the timer.
    this.component = _constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_ASSIGN_COMPONENT_LEGACY;
    this.isBlind = false; // Whether blind is used.
    this.saveOffline = false; // Whether to save data in offline.
    this.hasOffline = false; // Whether the assignment has offline data.
    this.isDestroyed = false; // Whether the component has been destroyed.
    this.forceLeave = false; // To allow leaving the page without checking for changes.
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_3__.ActivatedRoute);
    this.userId = _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteUserId(); // Right now we can only edit current user's submissions.
    this.editText = _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_assign.editsubmission');
    this.title = this.editText;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    try {
      this.moduleId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRequiredRouteNumberParam('cmId');
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      this.isBlind = !!_services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('blindId');
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_22__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
      return;
    }
    this.fetchAssignment().finally(() => {
      this.loaded = true;
    });
  }
  /**
   * Check if we can leave the page or not.
   *
   * @returns Resolved if we can leave it, rejected if not.
   */
  canLeave() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.forceLeave) {
        return true;
      }
      // Check if data has changed.
      const changed = yield _this.hasDataChanged();
      if (changed) {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_22__.CoreAlerts.confirmLeaveWithChanges();
      }
      // Nothing has changed or user confirmed to leave. Clear temporary data from plugins.
      _services_assign_helper__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignHelper.clearSubmissionPluginTmpData(_this.assign, _this.userSubmission, _this.getInputData());
      _static_form__WEBPACK_IMPORTED_MODULE_9__.CoreForms.triggerFormCancelledEvent(_this.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
      return true;
    })();
  }
  /**
   * Fetch assignment data.
   *
   * @returns Promise resolved when done.
   */
  fetchAssignment() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteUserId();
      try {
        // Get assignment data.
        _this2.assign = yield _services_assign__WEBPACK_IMPORTED_MODULE_12__.AddonModAssign.getAssignment(_this2.courseId, _this2.moduleId);
        _this2.title = _this2.assign.name || _this2.title;
        if (!_this2.isDestroyed) {
          // Block the assignment.
          _services_sync__WEBPACK_IMPORTED_MODULE_8__.CoreSync.blockOperation(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_ASSIGN_COMPONENT, _this2.assign.id);
        }
        // Wait for sync to be over (if any).
        yield _services_assign_sync__WEBPACK_IMPORTED_MODULE_15__.AddonModAssignSync.waitForSync(_this2.assign.id);
        // Fetch filtered submission first to be able to calculate if we need to fetch unfiltered or not.
        const options = {
          userId: _this2.userId,
          isBlind: _this2.isBlind,
          cmId: _this2.assign.cmid,
          filter: true,
          readingStrategy: 3 /* CoreSitesReadingStrategy.PREFER_NETWORK */,
          checkFetchOriginal: false
        };
        let submissionStatus = yield _services_assign__WEBPACK_IMPORTED_MODULE_12__.AddonModAssign.getSubmissionStatus(_this2.assign, options);
        const filteredSubmissionStatus = submissionStatus;
        let userSubmission = _services_assign__WEBPACK_IMPORTED_MODULE_12__.AddonModAssign.getSubmissionObjectFromAttempt(_this2.assign, submissionStatus.lastattempt);
        const shouldFetchUnfiltered = yield _services_assign_helper__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignHelper.shouldFetchUnfilteredSubmissionToEdit(_this2.assign, userSubmission);
        if (shouldFetchUnfiltered) {
          submissionStatus = yield _services_assign__WEBPACK_IMPORTED_MODULE_12__.AddonModAssign.getSubmissionStatus(_this2.assign, {
            ...options,
            filter: false
          });
          userSubmission = _services_assign__WEBPACK_IMPORTED_MODULE_12__.AddonModAssign.getSubmissionObjectFromAttempt(_this2.assign, submissionStatus.lastattempt);
        }
        _this2.userSubmission = userSubmission;
        if (!submissionStatus.lastattempt?.canedit) {
          // Can't edit. Reject.
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_4__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('core.nopermissions', {
            $a: _this2.editText
          }));
        }
        submissionStatus = yield _this2.startSubmissionIfNeeded(submissionStatus, options);
        if (filteredSubmissionStatus.assignmentdata?.activity) {
          // There are activity instructions. Make sure to display it with filters applied.
          // Apply a workaround to URLs for sites that don't have MDL-83474 fixed.
          _this2.activityInstructions = filteredSubmissionStatus.assignmentdata?.activity.replace(/mod_assign\/activityattachment\/(?!0\/)/g, 'mod_assign/activityattachment/0/');
        }
        _this2.introAttachments = submissionStatus.assignmentdata?.attachments?.intro ?? _this2.assign.introattachments;
        // If received submission statement is empty, then it's not required.
        if (!_this2.assign.submissionstatement && _this2.assign.submissionstatement !== undefined) {
          _this2.assign.requiresubmissionstatement = 0;
        }
        // Only show submission statement if we are editing our own submission.
        if (_this2.assign.requiresubmissionstatement && !_this2.assign.submissiondrafts && _this2.userId == currentUserId) {
          _this2.submissionStatement = _this2.assign.submissionstatement;
        } else {
          _this2.submissionStatement = undefined;
        }
        if (_this2.assign.timelimit && _this2.userSubmission?.timestarted) {
          _this2.timeLimitEndTime = _services_assign_helper__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignHelper.calculateEndTime(_this2.assign, _this2.userSubmission);
        } else {
          _this2.timeLimitEndTime = 0;
        }
        // Check if there's any offline data for this submission.
        _this2.hasOffline = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_21__.CorePromiseUtils.promiseWorks(_services_assign_offline__WEBPACK_IMPORTED_MODULE_14__.AddonModAssignOffline.getSubmission(_this2.assign.id, _this2.userId));
        _services_analytics__WEBPACK_IMPORTED_MODULE_17__.CoreAnalytics.logEvent({
          type: _services_analytics__WEBPACK_IMPORTED_MODULE_17__.CoreAnalyticsEventType.VIEW_ITEM,
          ws: 'mod_assign_save_submission',
          name: _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_assign.subpagetitle', {
            contextname: _this2.assign.name,
            subpage: _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_assign.editsubmission')
          }),
          data: {
            id: _this2.assign.id,
            category: _constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_ASSIGN_MODNAME
          },
          url: `/mod/assign/view.php?action=editsubmission&id=${_this2.moduleId}`
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_22__.CoreAlerts.showError(error, {
          default: 'Error getting assigment data.'
        });
        // Leave the player.
        _this2.leaveWithoutCheck();
      }
    })();
  }
  /**
   * Start the submission if needed.
   *
   * @param submissionStatus Current submission status.
   * @param options Options.
   * @returns Promise resolved with the new submission status if it changed, original submission status otherwise.
   */
  startSubmissionIfNeeded(submissionStatus, options) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.assign || !_this3.assign.timelimit) {
        // Submission only needs to be started if there's a timelimit.
        return submissionStatus;
      }
      if (_this3.userSubmission && !_services_assign__WEBPACK_IMPORTED_MODULE_12__.AddonModAssign.isNewOrReopenedSubmission(_this3.userSubmission.status)) {
        // There is an ongoing submission, no need to start it.
        return submissionStatus;
      }
      yield _services_assign__WEBPACK_IMPORTED_MODULE_12__.AddonModAssign.startSubmission(_this3.assign.id);
      _static_events__WEBPACK_IMPORTED_MODULE_11__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_ASSIGN_STARTED_EVENT, {
        assignmentId: _this3.assign.id
      }, _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
      // Submission started, update the submission status.
      const newSubmissionStatus = yield _services_assign__WEBPACK_IMPORTED_MODULE_12__.AddonModAssign.getSubmissionStatus(_this3.assign, {
        ...options,
        readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */ // Make sure not to use cache.
      });
      _this3.userSubmission = _services_assign__WEBPACK_IMPORTED_MODULE_12__.AddonModAssign.getSubmissionObjectFromAttempt(_this3.assign, newSubmissionStatus.lastattempt);
      return newSubmissionStatus;
    })();
  }
  /**
   * Get the input data.
   *
   * @returns Input data.
   */
  getInputData() {
    return _static_form__WEBPACK_IMPORTED_MODULE_9__.CoreForms.getDataFromForm(document.forms['addon-mod_assign-edit-form']);
  }
  /**
   * Check if data has changed.
   *
   * @returns Promise resolved with boolean: whether data has changed.
   */
  hasDataChanged() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Usually the hasSubmissionDataChanged call will be resolved inmediately, causing the modal to be shown just an instant.
      // We'll wait a bit before showing it to prevent this "blink".
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_20__.CoreLoadings.show();
      const data = _this4.getInputData();
      return _services_assign_helper__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignHelper.hasSubmissionDataChanged(_this4.assign, _this4.userSubmission, data).finally(() => {
        modal.dismiss();
      });
    })();
  }
  /**
   * Leave the view without checking for changes.
   */
  leaveWithoutCheck() {
    this.forceLeave = true;
    _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
  }
  /**
   * Get data to submit based on the input data.
   *
   * @param inputData The input data.
   * @returns Promise resolved with the data to submit.
   */
  prepareSubmissionData(inputData) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // If there's offline data, always save it in offline.
      _this5.saveOffline = _this5.hasOffline;
      try {
        return yield _services_assign_helper__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignHelper.prepareSubmissionPluginData(_this5.assign, _this5.userSubmission, inputData, _this5.hasOffline);
      } catch (error) {
        if (!_this5.saveOffline && !_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_16__.CoreWSError.isWebServiceError(error)) {
          // Cannot submit in online, prepare for offline usage.
          _this5.saveOffline = true;
          return _services_assign_helper__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignHelper.prepareSubmissionPluginData(_this5.assign, _this5.userSubmission, inputData, true);
        }
        throw error;
      }
    })();
  }
  /**
   * Save the submission.
   */
  save() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Check if data has changed.
      const changed = yield _this6.hasDataChanged();
      if (!changed) {
        // Nothing to save, just go back.
        _this6.leaveWithoutCheck();
        return;
      }
      try {
        yield _this6.saveSubmission();
        _this6.leaveWithoutCheck();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_22__.CoreAlerts.showError(error, {
          default: 'Error saving submission.'
        });
      }
    })();
  }
  /**
   * Save the submission.
   *
   * @returns Promise resolved when done.
   */
  saveSubmission() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const inputData = _this7.getInputData();
      if (_this7.submissionStatement && (!inputData.submissionstatement || inputData.submissionstatement === 'false')) {
        throw _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_assign.acceptsubmissionstatement');
      }
      if (_services_assign_helper__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignHelper.isSubmissionEmptyForEdit(_this7.assign, _this7.userSubmission, inputData)) {
        throw _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_assign.submissionempty');
      }
      let modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_20__.CoreLoadings.show();
      let size = -1;
      // Get size to ask for confirmation.
      try {
        size = yield _services_assign_helper__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignHelper.getSubmissionSizeForEdit(_this7.assign, _this7.userSubmission, inputData);
      } catch {
        // Error calculating size, return -1.
        size = -1;
      }
      modal.dismiss();
      try {
        // Confirm action.
        yield _features_fileuploader_services_fileuploader_helper__WEBPACK_IMPORTED_MODULE_5__.CoreFileUploaderHelper.confirmUploadFile(size, undefined, true);
        modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_20__.CoreLoadings.show('core.sending', true);
        const pluginData = yield _this7.prepareSubmissionData(inputData);
        if (!Object.keys(pluginData).length) {
          // Nothing to save.
          return;
        }
        let sent;
        if (_this7.saveOffline) {
          // Save submission in offline.
          sent = false;
          yield _services_assign_offline__WEBPACK_IMPORTED_MODULE_14__.AddonModAssignOffline.saveSubmission(_this7.assign.id, _this7.courseId, pluginData, _this7.userSubmission.timemodified, !_this7.assign.submissiondrafts, _this7.userId);
        } else {
          // Try to send it to server.
          sent = yield _services_assign__WEBPACK_IMPORTED_MODULE_12__.AddonModAssign.saveSubmission(_this7.assign.id, _this7.courseId, pluginData, _this7.userSubmission.timemodified, !!_this7.assign.submissiondrafts, _this7.userId);
        }
        // Clear temporary data from plugins.
        _services_assign_helper__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignHelper.clearSubmissionPluginTmpData(_this7.assign, _this7.userSubmission, inputData);
        if (sent) {
          _static_events__WEBPACK_IMPORTED_MODULE_11__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_11__.CoreEvents.ACTIVITY_DATA_SENT, {
            module: _constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_ASSIGN_MODNAME
          });
        }
        // Submission saved, trigger events.
        _static_form__WEBPACK_IMPORTED_MODULE_9__.CoreForms.triggerFormSubmittedEvent(_this7.formElement(), sent, _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
        _static_events__WEBPACK_IMPORTED_MODULE_11__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_ASSIGN_SUBMISSION_SAVED_EVENT, {
          assignmentId: _this7.assign.id,
          submissionId: _this7.userSubmission.id,
          userId: _this7.userId
        }, _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
        if (!_this7.assign.submissiondrafts) {
          // No drafts allowed, so it was submitted. Trigger event.
          _static_events__WEBPACK_IMPORTED_MODULE_11__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_ASSIGN_SUBMITTED_FOR_GRADING_EVENT, {
            assignmentId: _this7.assign.id,
            submissionId: _this7.userSubmission.id,
            userId: _this7.userId
          }, _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
        }
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Function called when the time is up.
   */
  timeUp() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this8.timeUpToast = yield _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_19__.CoreToasts.show({
        message: _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('addon.mod_assign.caneditsubmission'),
        duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_19__.ToastDuration.STICKY,
        buttons: [_singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('core.dismiss')],
        cssClass: 'core-danger-toast'
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    this.timeUpToast?.dismiss();
    // Unblock the assignment.
    if (this.assign) {
      _services_sync__WEBPACK_IMPORTED_MODULE_8__.CoreSync.unblockOperation(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_ASSIGN_COMPONENT, this.assign.id);
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignEditPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignEditPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵdefineComponent"]({
    type: AddonModAssignEditPage,
    selectors: [["page-addon-mod-assign-edit"]],
    viewQuery: function AddonModAssignEditPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵqueryAdvance"]();
      }
    },
    decls: 15,
    vars: 11,
    consts: [["editSubmissionForm", ""], ["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], ["fill", "clear", 3, "click"], [3, "hideUntil"], ["timeUpText", "00:00:00", 3, "endTime", "timerText", "align", "timeLeftClassThreshold", "underTimeClassThresholds"], [1, "ion-text-wrap"], [3, "file", "component", "componentId"], ["name", "addon-mod_assign-edit-form"], [3, "assign", "submission", "plugin", "edit", "allowOffline", 4, "ngFor", "ngForOf"], ["timeUpText", "00:00:00", 3, "finished", "endTime", "timerText", "align", "timeLeftClassThreshold", "underTimeClassThresholds"], ["contextLevel", "module", 3, "text", "component", "componentId", "contextInstanceId", "courseId"], [3, "file", "component", "componentId", 4, "ngFor", "ngForOf"], ["name", "submissionstatement", 3, "ngModelChange", "ngModel"], [3, "text", "filter"], ["type", "hidden", "name", "submissionstatement", 3, "ngModel"], [3, "assign", "submission", "plugin", "edit", "allowOffline"]],
    template: function AddonModAssignEditPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](7, "core-format-text", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](8, "ion-buttons", 4)(9, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModAssignEditPage_Template_ion_button_click_9_listener() {
          return ctx.save();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](11, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](12, "ion-content")(13, "core-loading", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](14, AddonModAssignEditPage_Conditional_14_Template, 8, 5, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 7, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.moduleId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](11, 9, "core.save"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx.userSubmission && ctx.userSubmission.plugins && ctx.userSubmission.plugins.length ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_24__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_26__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_27__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_27__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonCheckbox, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonBackButton, _core_components_file_file__WEBPACK_IMPORTED_MODULE_29__.CoreFileComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_30__.CoreLoadingComponent, _core_components_timer_timer__WEBPACK_IMPORTED_MODULE_31__.CoreTimerComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_32__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_33__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_34__.CoreUpdateNonReactiveAttributesDirective, _components_submission_plugin_submission_plugin__WEBPACK_IMPORTED_MODULE_23__.AddonModAssignSubmissionPluginComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_35__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   core-timer.core-timer-under-300[_ngcontent-%COMP%] {\n  --timer-background: var(--danger-tint);\n  --timer-text-color: var(--danger-shade);\n}\n[_nghost-%COMP%]   core-timer.core-timer-under-900[_ngcontent-%COMP%] {\n  --timer-background: var(--warning-tint);\n  --timer-text-color: var(--warning-shade);\n}\n\nion-checkbox[name=submissionstatement][_ngcontent-%COMP%]   core-format-text[_ngcontent-%COMP%] {\n  display: inline;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2Fzc2lnbi9wYWdlcy9lZGl0L2VkaXQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFFUTtFQUNJLHNDQUFBO0VBQ0EsdUNBQUE7QUFEWjtBQUlRO0VBQ0ksdUNBQUE7RUFDQSx3Q0FBQTtBQUZaOztBQU9BO0VBQ0ksZUFBQTtBQUpKIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICAgIGNvcmUtdGltZXIge1xuICAgICAgICAmLmNvcmUtdGltZXItdW5kZXItMzAwIHtcbiAgICAgICAgICAgIC0tdGltZXItYmFja2dyb3VuZDogdmFyKC0tZGFuZ2VyLXRpbnQpO1xuICAgICAgICAgICAgLS10aW1lci10ZXh0LWNvbG9yOiB2YXIoLS1kYW5nZXItc2hhZGUpO1xuICAgICAgICB9XG5cbiAgICAgICAgJi5jb3JlLXRpbWVyLXVuZGVyLTkwMCB7XG4gICAgICAgICAgICAtLXRpbWVyLWJhY2tncm91bmQ6IHZhcigtLXdhcm5pbmctdGludCk7XG4gICAgICAgICAgICAtLXRpbWVyLXRleHQtY29sb3I6IHZhcigtLXdhcm5pbmctc2hhZGUpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5pb24tY2hlY2tib3hbbmFtZT1cInN1Ym1pc3Npb25zdGF0ZW1lbnRcIl0gY29yZS1mb3JtYXQtdGV4dCB7XG4gICAgZGlzcGxheTogaW5saW5lO1xufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_assign_pages_edit_edit_ts.js.map