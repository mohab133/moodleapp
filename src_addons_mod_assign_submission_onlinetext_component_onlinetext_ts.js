"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_assign_submission_onlinetext_component_onlinetext_ts"],{

/***/ 12027
/*!*****************************************************************************!*\
  !*** ./src/addons/mod/assign/submission/onlinetext/component/onlinetext.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignSubmissionOnlineTextComponent: () => (/* binding */ AddonModAssignSubmissionOnlineTextComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_mod_assign_classes_base_submission_plugin_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/mod/assign/classes/base-submission-plugin-component */ 57102);
/* harmony import */ var _addons_mod_assign_services_assign__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/mod/assign/services/assign */ 5505);
/* harmony import */ var _addons_mod_assign_services_assign_offline__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @addons/mod/assign/services/assign-offline */ 4175);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _addons_mod_assign_constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @addons/mod/assign/constants */ 66016);
/* harmony import */ var _features_viewer_services_viewer__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/viewer/services/viewer */ 69534);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../../core/directives/format-text */ 50302);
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

















const _c0 = a0 => ({
  "$a": a0
});
const _c1 = a0 => ({
  userid: a0,
  action: "editsubmission"
});
function AddonModAssignSubmissionOnlineTextComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](2, 1, "addon.mod_assign.numwords", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction1"](4, _c0, ctx_r1.words)));
  }
}
function AddonModAssignSubmissionOnlineTextComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonModAssignSubmissionOnlineTextComponent_Conditional_0_Template_ion_item_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r1.open($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "ion-label")(2, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](4, AddonModAssignSubmissionOnlineTextComponent_Conditional_0_Conditional_4_Template, 3, 6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](6, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r1.plugin.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r1.words ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.assign.cmid)("text", ctx_r1.text)("contextInstanceId", ctx_r1.assign.cmid)("courseId", ctx_r1.assign.course)("sanitize", !ctx_r1.isSent);
  }
}
function AddonModAssignSubmissionOnlineTextComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label")(2, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.wordlimit"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](7, 4, "core.numwords", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction1"](7, _c0, ctx_r1.words + " / " + ctx_r1.wordLimit)));
  }
}
function AddonModAssignSubmissionOnlineTextComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div")(1, "ion-item-divider", 5)(2, "ion-label")(3, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](5, AddonModAssignSubmissionOnlineTextComponent_Conditional_1_Conditional_5_Template, 8, 9, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "ion-item", 5)(7, "ion-label", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "core-rich-text-editor", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("contentChanged", function AddonModAssignSubmissionOnlineTextComponent_Conditional_1_Template_core_rich_text_editor_contentChanged_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r1.onChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r1.plugin.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r1.wordLimitEnabled && ctx_r1.words >= 0 ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r1.plugin.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("control", ctx_r1.control)("placeholder", ctx_r1.plugin.name)("component", ctx_r1.component)("componentId", ctx_r1.assign.cmid)("autoSave", true)("contextInstanceId", ctx_r1.assign.cmid)("draftExtraParams", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction1"](10, _c1, ctx_r1.currentUserId));
  }
}
/**
 * Component to render an onlinetext submission plugin.
 */
class AddonModAssignSubmissionOnlineTextComponent extends _addons_mod_assign_classes_base_submission_plugin_component__WEBPACK_IMPORTED_MODULE_1__.AddonModAssignSubmissionPluginBaseComponent {
  constructor() {
    super();
    this.words = 0;
    this.component = _addons_mod_assign_constants__WEBPACK_IMPORTED_MODULE_9__.ADDON_MOD_ASSIGN_COMPONENT_LEGACY;
    this.text = '';
    this.loaded = false;
    this.wordLimitEnabled = false;
    this.wordLimit = 0;
    this.isSent = false;
    this.fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder);
    this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteUserId();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get the text. Check if we have anything offline.
      const offlineData = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(_addons_mod_assign_services_assign_offline__WEBPACK_IMPORTED_MODULE_3__.AddonModAssignOffline.getSubmission(_this.assign.id), undefined);
      _this.wordLimitEnabled = !!parseInt(_this.configs?.wordlimitenabled || '0', 10);
      _this.wordLimit = parseInt(_this.configs?.wordlimit || '0');
      try {
        if (offlineData?.plugindata.onlinetext_editor) {
          // Offline submission, get text if submission is not removed.
          _this.text = _services_file_helper__WEBPACK_IMPORTED_MODULE_13__.CoreFileHelper.replacePluginfileUrls(offlineData.plugindata.onlinetext_editor.text, _this.plugin.fileareas?.[0]?.files ?? []);
          _this.isSent = false;
        } else {
          // No offline data found, return online text.
          _this.text = _addons_mod_assign_services_assign__WEBPACK_IMPORTED_MODULE_2__.AddonModAssign.getSubmissionPluginText(_this.plugin);
          _this.isSent = true;
        }
        if (_this.edit) {
          // Create and add the control.
          _this.control = _this.fb.control(_this.text, {
            nonNullable: true
          });
        }
        // Calculate initial words.
        if (_this.wordLimitEnabled) {
          _this.words = _static_text__WEBPACK_IMPORTED_MODULE_7__.CoreText.countWords(_this.text);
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
    // Not editing, see full text when clicked.
    e.preventDefault();
    e.stopPropagation();
    // Open a new state with the interpolated contents.
    _features_viewer_services_viewer__WEBPACK_IMPORTED_MODULE_10__.CoreViewer.viewText(this.plugin.name, this.text, {
      component: this.component,
      componentId: this.assign.cmid,
      filter: true,
      contextLevel: "module" /* ContextLevel.MODULE */,
      instanceId: this.assign.cmid,
      courseId: this.assign.course
    });
  }
  /**
   * Text changed.
   *
   * @param text The new text.
   */
  onChange(text) {
    // Count words if needed.
    if (this.wordLimitEnabled) {
      // Cancel previous wait.
      clearTimeout(this.wordCountTimeout);
      // Wait before calculating, if the user keeps inputing we won't calculate.
      // This is to prevent slowing down devices, this calculation can be slow if the text is long.
      this.wordCountTimeout = window.setTimeout(() => {
        this.words = _static_text__WEBPACK_IMPORTED_MODULE_7__.CoreText.countWords(text);
      }, 1500);
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignSubmissionOnlineTextComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignSubmissionOnlineTextComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: AddonModAssignSubmissionOnlineTextComponent,
    selectors: [["addon-mod-assign-submission-online-text"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵInheritDefinitionFeature"]],
    decls: 2,
    vars: 2,
    consts: [["button", "", 1, "ion-text-wrap", 3, "detail"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], [1, "item-heading"], [1, "collapse-content"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId", "sanitize"], [1, "ion-text-wrap"], [1, "sr-only"], ["name", "onlinetext_editor_text", "contextLevel", "module", "elementId", "onlinetext_editor", 3, "contentChanged", "control", "placeholder", "component", "componentId", "autoSave", "contextInstanceId", "draftExtraParams"]],
    template: function AddonModAssignSubmissionOnlineTextComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionOnlineTextComponent_Conditional_0_Template, 7, 9, "ion-item", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionOnlineTextComponent_Conditional_1_Template, 10, 12, "div");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!ctx.edit && ctx.text ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.edit && ctx.loaded ? 1 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonLabel, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_16__.CoreFormatTextDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_11__.CoreEditorRichTextEditorComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_assign_submission_onlinetext_component_onlinetext_ts.js.map