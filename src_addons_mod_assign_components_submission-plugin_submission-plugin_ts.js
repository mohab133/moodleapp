"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_assign_components_submission-plugin_submission-plugin_ts"],{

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

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_assign_components_submission-plugin_submission-plugin_ts.js.map