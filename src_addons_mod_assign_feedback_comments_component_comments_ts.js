"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_assign_feedback_comments_component_comments_ts"],{

/***/ 51180
/*!***********************************************************************!*\
  !*** ./src/addons/mod/assign/feedback/comments/component/comments.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignFeedbackCommentsComponent: () => (/* binding */ AddonModAssignFeedbackCommentsComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _addons_mod_assign_services_assign__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @addons/mod/assign/services/assign */ 5505);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _addons_mod_assign_services_assign_offline__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/mod/assign/services/assign-offline */ 4175);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _addons_mod_assign_classes_base_feedback_plugin_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @addons/mod/assign/classes/base-feedback-plugin-component */ 95867);
/* harmony import */ var _addons_mod_assign_constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @addons/mod/assign/constants */ 66016);
/* harmony import */ var _features_viewer_services_viewer__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/viewer/services/viewer */ 69534);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _addons_mod_assign_services_assign_helper__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @addons/mod/assign/services/assign-helper */ 20218);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../../core/directives/format-text */ 50302);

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
  userid: a0,
  action: "grade"
});
function AddonModAssignFeedbackCommentsComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function AddonModAssignFeedbackCommentsComponent_Conditional_0_Template_ion_item_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.open($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "ion-label")(2, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "p", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "core-format-text", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.plugin.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.assign.cmid)("text", ctx_r1.text)("contextInstanceId", ctx_r1.assign.cmid)("courseId", ctx_r1.assign.course)("sanitize", !ctx_r1.isSent);
  }
}
function AddonModAssignFeedbackCommentsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item", 1)(1, "ion-label", 6)(2, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "core-rich-text-editor", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.plugin.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("control", ctx_r1.control)("placeholder", ctx_r1.plugin.name)("component", ctx_r1.component)("componentId", ctx_r1.assign.cmid)("autoSave", true)("contextInstanceId", ctx_r1.assign.cmid)("draftExtraParams", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction1"](8, _c0, ctx_r1.userId));
  }
}
/**
 * Component to render a comments feedback plugin.
 */
class AddonModAssignFeedbackCommentsComponent extends _addons_mod_assign_classes_base_feedback_plugin_component__WEBPACK_IMPORTED_MODULE_8__.AddonModAssignFeedbackPluginBaseComponent {
  constructor() {
    super(...arguments);
    this.component = _addons_mod_assign_constants__WEBPACK_IMPORTED_MODULE_9__.ADDON_MOD_ASSIGN_COMPONENT_LEGACY;
    this.text = '';
    this.isSent = false;
    this.loaded = false;
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_2__.ElementRef).nativeElement;
    this.fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.text = yield _this.getText();
        if (_this.edit) {
          _this.control = _this.fb.control(_this.text, {
            nonNullable: true
          });
        }
      } finally {
        _this.loaded = true;
      }
    })();
  }
  /**
   * Open the text in a modal.
   *
   * @param e Event.
   */
  open(e) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Not editing, see full text when clicked.
      e.preventDefault();
      e.stopPropagation();
      const text = yield _this2.getExpandedText();
      // Open a new state with the interpolated contents.
      _features_viewer_services_viewer__WEBPACK_IMPORTED_MODULE_10__.CoreViewer.viewText(_this2.plugin.name, text, {
        component: _this2.component,
        componentId: _this2.assign.cmid,
        filter: true,
        contextLevel: "module" /* ContextLevel.MODULE */,
        instanceId: _this2.assign.cmid,
        courseId: _this2.assign.course
      });
    })();
  }
  /**
   * Get the expanded text including multiple markers.
   *
   * @param showTitles Whether to show titles for multiple markers.
   * @returns Promise resolved with the expanded text including multiple markers.
   */
  getExpandedText() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (showTitles = true) {
      return _addons_mod_assign_services_assign_helper__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignHelper.getPluginExpandedText(_this3.plugin, {
        markerFeedbacks: _this3.markerFeedbacks(),
        translations: showTitles ? {
          markerTranslationKey: 'addon.mod_assign_feedback_comments.markercomment',
          hiddenMarkerTranslationKey: 'addon.mod_assign_feedback_comments.markercomment1',
          overallTranslationKey: 'addon.mod_assign_feedback_comments.overallcomment'
        } : undefined
      });
    }).apply(this, arguments);
  }
  /**
   * Get the text for the plugin.
   *
   * @returns Promise resolved with the text.
   */
  getText() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Check if we have anything offline.
      const offlineData = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(_addons_mod_assign_services_assign_offline__WEBPACK_IMPORTED_MODULE_6__.AddonModAssignOffline.getSubmissionGrade(_this4.assign.id, _this4.userId), undefined);
      if (offlineData?.plugindata?.assignfeedbackcomments_editor) {
        const pluginData = offlineData.plugindata;
        _this4.isSent = false;
        return _this4.replacePluginfileUrls(pluginData.assignfeedbackcomments_editor.text);
      }
      // No offline data found, return online text.
      _this4.isSent = true;
      const text = _addons_mod_assign_services_assign__WEBPACK_IMPORTED_MODULE_4__.AddonModAssign.getSubmissionPluginText(_this4.plugin);
      if (!text) {
        // Show only if there is no overall feedback.
        return _this4.getExpandedText(false);
      }
      return text;
    })();
  }
  /**
   * Replace @@PLUGINFILE@@ wildcards with the real URL of embedded files.
   *
   * @param text Text to treat.
   * @returns Treated text.
   */
  replacePluginfileUrls(text) {
    const files = this.plugin.fileareas && this.plugin.fileareas[0] && this.plugin.fileareas[0].files;
    return _services_file_helper__WEBPACK_IMPORTED_MODULE_5__.CoreFileHelper.replacePluginfileUrls(text, files || []);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModAssignFeedbackCommentsComponent_BaseFactory;
    return function AddonModAssignFeedbackCommentsComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModAssignFeedbackCommentsComponent_BaseFactory || (ɵAddonModAssignFeedbackCommentsComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](AddonModAssignFeedbackCommentsComponent)))(__ngFactoryType__ || AddonModAssignFeedbackCommentsComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonModAssignFeedbackCommentsComponent,
    selectors: [["addon-mod-assign-feedback-comments"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵInheritDefinitionFeature"]],
    decls: 2,
    vars: 2,
    consts: [["button", "", 1, "ion-text-wrap", 3, "detail"], [1, "ion-text-wrap"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], [1, "item-heading"], [1, "collapse-content"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId", "sanitize"], ["position", "stacked"], ["name", "assignfeedbackcomments_editor", "contextLevel", "module", "elementId", "assignfeedbackcomments_editor", 3, "control", "placeholder", "component", "componentId", "autoSave", "contextInstanceId", "draftExtraParams"]],
    template: function AddonModAssignFeedbackCommentsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](0, AddonModAssignFeedbackCommentsComponent_Conditional_0_Template, 6, 8, "ion-item", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](1, AddonModAssignFeedbackCommentsComponent_Conditional_1_Template, 5, 10, "ion-item", 1);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.text && !ctx.edit ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.edit && ctx.loaded ? 1 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonLabel, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_15__.CoreFormatTextDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_11__.CoreEditorRichTextEditorComponent],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_assign_feedback_comments_component_comments_ts.js.map