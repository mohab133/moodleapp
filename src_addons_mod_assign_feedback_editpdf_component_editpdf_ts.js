"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_assign_feedback_editpdf_component_editpdf_ts"],{

/***/ 98678
/*!*********************************************************************!*\
  !*** ./src/addons/mod/assign/feedback/editpdf/component/editpdf.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignFeedbackEditPdfComponent: () => (/* binding */ AddonModAssignFeedbackEditPdfComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_mod_assign_classes_base_feedback_plugin_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/mod/assign/classes/base-feedback-plugin-component */ 95867);
/* harmony import */ var _addons_mod_assign_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/mod/assign/constants */ 66016);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _addons_mod_assign_services_assign_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @addons/mod/assign/services/assign-helper */ 20218);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_file_file__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../../core/components/file/file */ 6128);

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








const _forTrack0 = ($index, $item) => $item.position;
function AddonModAssignFeedbackEditPdfComponent_Conditional_0_For_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const markerFile_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](markerFile_r1.title);
  }
}
function AddonModAssignFeedbackEditPdfComponent_Conditional_0_For_5_core_file_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "core-file", 3);
  }
  if (rf & 2) {
    const file_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("file", file_r2)("component", ctx_r2.component)("componentId", ctx_r2.assign.cmid)("alwaysDownload", true);
  }
}
function AddonModAssignFeedbackEditPdfComponent_Conditional_0_For_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](0, AddonModAssignFeedbackEditPdfComponent_Conditional_0_For_5_Conditional_0_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, AddonModAssignFeedbackEditPdfComponent_Conditional_0_For_5_core_file_1_Template, 1, 4, "core-file", 2);
  }
  if (rf & 2) {
    const markerFile_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](markerFile_r1.title ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", markerFile_r1.files);
  }
}
function AddonModAssignFeedbackEditPdfComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-label")(2, "p", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrepeaterCreate"](4, AddonModAssignFeedbackEditPdfComponent_Conditional_0_For_5_Template, 2, 2, null, null, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.plugin.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrepeater"](ctx_r2.markerFiles);
  }
}
/**
 * Component to render a edit pdf feedback plugin.
 */
class AddonModAssignFeedbackEditPdfComponent extends _addons_mod_assign_classes_base_feedback_plugin_component__WEBPACK_IMPORTED_MODULE_1__.AddonModAssignFeedbackPluginBaseComponent {
  constructor() {
    super(...arguments);
    this.component = _addons_mod_assign_constants__WEBPACK_IMPORTED_MODULE_2__.ADDON_MOD_ASSIGN_COMPONENT_LEGACY;
    this.markerFiles = [];
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.plugin) {
        return;
      }
      _this.markerFiles = yield _addons_mod_assign_services_assign_helper__WEBPACK_IMPORTED_MODULE_4__.AddonModAssignHelper.getPluginAttachmentsWithMarkerTitles(_this.plugin, _this.markerFeedbacks(), {
        markerTranslationKey: 'addon.mod_assign_feedback_editpdf.markerfeedback',
        hiddenMarkerTranslationKey: 'addon.mod_assign_feedback_editpdf.markernumberfeedback',
        overallTranslationKey: 'addon.mod_assign_feedback_editpdf.overallfeedback'
      }, {
        overallFileAreas: ['download'],
        markerFileAreas: ['download_marker']
      });
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModAssignFeedbackEditPdfComponent_BaseFactory;
    return function AddonModAssignFeedbackEditPdfComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModAssignFeedbackEditPdfComponent_BaseFactory || (ɵAddonModAssignFeedbackEditPdfComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetInheritedFactory"](AddonModAssignFeedbackEditPdfComponent)))(__ngFactoryType__ || AddonModAssignFeedbackEditPdfComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: AddonModAssignFeedbackEditPdfComponent,
    selectors: [["addon-mod-assign-feedback-edit-pdf"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 1,
    consts: [[1, "ion-text-wrap"], [1, "item-heading"], [3, "file", "component", "componentId", "alwaysDownload", 4, "ngFor", "ngForOf"], [3, "file", "component", "componentId", "alwaysDownload"]],
    template: function AddonModAssignFeedbackEditPdfComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](0, AddonModAssignFeedbackEditPdfComponent_Conditional_0_Template, 6, 1, "ion-item", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx.markerFiles && ctx.markerFiles.length ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_3__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonLabel, _core_components_file_file__WEBPACK_IMPORTED_MODULE_8__.CoreFileComponent],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_assign_feedback_editpdf_component_editpdf_ts.js.map