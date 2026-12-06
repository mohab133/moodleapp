"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_assign_components_edit-feedback-plugin-modal_edit-feedback-plugin-modal_ts"],{

/***/ 75251
/*!***************************************************************************************************!*\
  !*** ./src/addons/mod/assign/components/edit-feedback-plugin-modal/edit-feedback-plugin-modal.ts ***!
  \***************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignEditPluginFeedbackModalComponent: () => (/* binding */ AddonModAssignEditPluginFeedbackModalComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_feedback_delegate__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/feedback-delegate */ 62007);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _feedback_plugin_feedback_plugin__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../feedback-plugin/feedback-plugin */ 29905);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
















const _c0 = ["editFeedbackForm"];
function AddonModAssignEditPluginFeedbackModalComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "form", 4, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](2, "addon-mod-assign-feedback-plugin", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "ion-button", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModAssignEditPluginFeedbackModalComponent_Conditional_10_Template_ion_button_click_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.done($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("assign", ctx_r1.assign)("submission", ctx_r1.submission)("userId", ctx_r1.userId)("plugin", ctx_r1.plugin)("edit", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 6, "core.done"));
  }
}
/**
 * Modal that allows editing a feedback plugin.
 *
 * @deprecated since 5.0.0. Use inline forms instead.
 */
class AddonModAssignEditPluginFeedbackModalComponent {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('editFeedbackForm', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
  }
  /**
   * Close modal checking if there are changes first.
   */
  closeModal() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const changed = yield _this.hasDataChanged();
      if (changed) {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.confirmLeaveWithChanges();
      }
      _static_form__WEBPACK_IMPORTED_MODULE_3__.CoreForms.triggerFormCancelledEvent(_this.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteId());
      _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss();
    })();
  }
  /**
   * Done editing.
   *
   * @param e Click event.
   */
  done(e) {
    e.preventDefault();
    e.stopPropagation();
    _static_form__WEBPACK_IMPORTED_MODULE_3__.CoreForms.triggerFormSubmittedEvent(this.formElement(), false, _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteId());
    // Close the modal, sending the input data.
    _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss(this.getInputData());
  }
  /**
   * Get the input data.
   *
   * @returns Object with the data.
   */
  getInputData() {
    return _static_form__WEBPACK_IMPORTED_MODULE_3__.CoreForms.getDataFromForm(document.forms['addon-mod_assign-edit-feedback-plugin-form']);
  }
  /**
   * Check if data has changed.
   *
   * @returns Promise resolved with boolean: whether the data has changed.
   */
  hasDataChanged() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const changed = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__.CorePromiseUtils.ignoreErrors(_services_feedback_delegate__WEBPACK_IMPORTED_MODULE_6__.AddonModAssignFeedbackDelegate.hasPluginDataChanged(_this2.assign, _this2.submission, _this2.plugin, _this2.getInputData(), _this2.userId), true);
      return !!changed;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignEditPluginFeedbackModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignEditPluginFeedbackModalComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: AddonModAssignEditPluginFeedbackModalComponent,
    selectors: [["addon-mod-assign-edit-feedback-plugin-modal"]],
    viewQuery: function AddonModAssignEditPluginFeedbackModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      assign: "assign",
      submission: "submission",
      plugin: "plugin",
      userId: "userId"
    },
    decls: 11,
    vars: 5,
    consts: [["editFeedbackForm", ""], ["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-xmark", "aria-hidden", "true"], ["name", "addon-mod_assign-edit-feedback-plugin-form"], [3, "assign", "submission", "userId", "plugin", "edit"], ["expand", "block", 3, "click"]],
    template: function AddonModAssignEditPluginFeedbackModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "ion-buttons", 1)(6, "ion-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModAssignEditPluginFeedbackModalComponent_Template_ion_button_click_6_listener() {
          return ctx.closeModal();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](8, "ion-icon", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "ion-content");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](10, AddonModAssignEditPluginFeedbackModalComponent_Conditional_10_Template, 6, 8, "form", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx.plugin.name);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 3, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.userId && ctx.plugin ? 10 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_7__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_12__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_12__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonToolbar, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__.CoreFaIconDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_15__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_16__.CoreUpdateNonReactiveAttributesDirective, _feedback_plugin_feedback_plugin__WEBPACK_IMPORTED_MODULE_9__.AddonModAssignFeedbackPluginComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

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

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_assign_components_edit-feedback-plugin-modal_edit-feedback-plugin-modal_ts.js.map