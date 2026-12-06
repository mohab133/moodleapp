"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_glossary_pages_edit_edit_ts"],{

/***/ 89398
/*!****************************************************!*\
  !*** ./src/addons/mod/glossary/pages/edit/edit.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModGlossaryEditPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @classes/errors/network-error */ 49446);
/* harmony import */ var _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader */ 16082);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _services_glossary__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../services/glossary */ 21113);
/* harmony import */ var _services_glossary_helper__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../services/glossary-helper */ 18674);
/* harmony import */ var _services_glossary_offline__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../services/glossary-offline */ 20119);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../constants */ 59829);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/components/attachments/attachments */ 95638);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_auto_rows__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/directives/auto-rows */ 43952);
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



































const _c0 = ["editFormEl"];
const _c1 = a0 => ({
  header: a0
});
function AddonModGlossaryEditPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelement"](1, "core-format-text", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("text", ctx_r0.glossary.name)("contextInstanceId", ctx_r0.cmId)("courseId", ctx_r0.courseId);
  }
}
function AddonModGlossaryEditPage_Conditional_9_Conditional_12_ion_select_option_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](0, "ion-select-option", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const category_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("value", category_r4.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtextInterpolate1"](" ", category_r4.name, " ");
  }
}
function AddonModGlossaryEditPage_Conditional_9_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](0, "ion-item")(1, "ion-select", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayListener"]("ngModelChange", function AddonModGlossaryEditPage_Conditional_9_Conditional_12_Template_ion_select_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayBindingSet"](ctx_r0.data.categories, $event) || (ctx_r0.data.categories = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtemplate"](6, AddonModGlossaryEditPage_Conditional_9_Conditional_12_ion_select_option_6_Template, 2, 2, "ion-select-option", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.data.categories);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("multiple", true)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](2, 7, "addon.mod_glossary.categories"))("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](3, 9, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpureFunction1"](15, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](4, 11, "addon.mod_glossary.categories")))("label", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](5, 13, "addon.mod_glossary.categories"));
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("ngForOf", ctx_r0.categories);
  }
}
function AddonModGlossaryEditPage_Conditional_9_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-textarea", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayListener"]("ngModelChange", function AddonModGlossaryEditPage_Conditional_9_Conditional_13_Template_ion_textarea_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayBindingSet"](ctx_r0.data.aliases, $event) || (ctx_r0.data.aliases = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.data.aliases);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("core-auto-rows", ctx_r0.data.aliases)("label", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](2, 3, "addon.mod_glossary.aliases"));
  }
}
function AddonModGlossaryEditPage_Conditional_9_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](0, "ion-item-divider")(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](5, "ion-item", 15)(6, "ion-toggle", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayListener"]("ngModelChange", function AddonModGlossaryEditPage_Conditional_9_Conditional_16_Template_ion_toggle_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayBindingSet"](ctx_r0.data.usedynalink, $event) || (ctx_r0.data.usedynalink = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](9, "ion-item", 15)(10, "ion-toggle", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayListener"]("ngModelChange", function AddonModGlossaryEditPage_Conditional_9_Conditional_16_Template_ion_toggle_ngModelChange_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayBindingSet"](ctx_r0.data.casesensitive, $event) || (ctx_r0.data.casesensitive = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](13, "ion-item", 15)(14, "ion-toggle", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayListener"]("ngModelChange", function AddonModGlossaryEditPage_Conditional_9_Conditional_16_Template_ion_toggle_ngModelChange_14_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayBindingSet"](ctx_r0.data.fullmatch, $event) || (ctx_r0.data.fullmatch = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](16, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](4, 9, "addon.mod_glossary.linking"));
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.data.usedynalink);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](8, 11, "addon.mod_glossary.entryusedynalink"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("disabled", !ctx_r0.data.usedynalink);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.data.casesensitive);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](12, 13, "addon.mod_glossary.casesensitive"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("disabled", !ctx_r0.data.usedynalink);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.data.fullmatch);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](16, 15, "addon.mod_glossary.fullmatch"), " ");
  }
}
function AddonModGlossaryEditPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](0, "form", null, 0)(2, "ion-item")(3, "ion-input", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayListener"]("ngModelChange", function AddonModGlossaryEditPage_Conditional_9_Template_ion_input_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayBindingSet"](ctx_r0.data.concept, $event) || (ctx_r0.data.concept = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](6, "ion-item")(7, "ion-label", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](10, "core-rich-text-editor", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵlistener"]("contentChanged", function AddonModGlossaryEditPage_Conditional_9_Template_core_rich_text_editor_contentChanged_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.onDefinitionChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵconditionalCreate"](12, AddonModGlossaryEditPage_Conditional_9_Conditional_12_Template, 7, 17, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵconditionalCreate"](13, AddonModGlossaryEditPage_Conditional_9_Conditional_13_Template, 3, 5, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelement"](14, "core-attachments", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵconditionalCreate"](16, AddonModGlossaryEditPage_Conditional_9_Conditional_16_Template, 17, 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](17, "ion-button", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵlistener"]("click", function AddonModGlossaryEditPage_Conditional_9_Template_ion_button_click_17_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.save());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](19, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](4, 22, "addon.mod_glossary.concept"));
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.data.concept);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](5, 24, "addon.mod_glossary.concept"));
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](9, 26, "addon.mod_glossary.definition"));
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("control", ctx_r0.definitionControl)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](11, 28, "addon.mod_glossary.definition"))("component", ctx_r0.component)("componentId", ctx_r0.cmId)("autoSave", true)("contextInstanceId", ctx_r0.cmId)("draftExtraParams", ctx_r0.editorExtraParams);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵconditional"](ctx_r0.categories.length > 0 ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵconditional"](ctx_r0.showAliases ? 13 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("files", ctx_r0.data.attachments)("component", ctx_r0.component)("componentId", ctx_r0.glossary.coursemodule)("allowOffline", true)("courseId", ctx_r0.courseId)("title", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](15, 30, "addon.mod_glossary.attachment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵconditional"](ctx_r0.glossary.usedynalink ? 16 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("disabled", !ctx_r0.data.concept || !ctx_r0.data.definition);
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](19, 32, "core.save"), " ");
  }
}
/**
 * Page that displays the edit form.
 */
class AddonModGlossaryEditPage {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('editFormEl', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.component = _constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_GLOSSARY_COMPONENT_LEGACY;
    this.loaded = false;
    this.definitionControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(null);
    this.categories = [];
    this.showAliases = true;
    this.editorExtraParams = {};
    this.data = {
      concept: '',
      definition: '',
      timecreated: 0,
      attachments: [],
      categories: [],
      aliases: '',
      usedynalink: false,
      casesensitive: false,
      fullmatch: false
    };
    this.isDestroyed = false;
    this.saved = false;
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_4__.ActivatedRoute);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const entrySlug = _services_navigator__WEBPACK_IMPORTED_MODULE_9__.CoreNavigator.getRouteParam('entrySlug');
        _this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_9__.CoreNavigator.getRequiredRouteNumberParam('cmId');
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_9__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        if (entrySlug?.startsWith('new-')) {
          const timecreated = Number(entrySlug.slice(4));
          _this.editorExtraParams.timecreated = timecreated;
          _this.handler = new AddonModGlossaryOfflineFormHandler(_this, timecreated);
        } else if (entrySlug) {
          // Get the entry content unfiltered to edit it.
          const {
            entry
          } = yield _services_glossary__WEBPACK_IMPORTED_MODULE_17__.AddonModGlossary.getEntry(Number(entrySlug), {
            readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
            filter: false
          });
          _this.entry = entry;
          _this.editorExtraParams.timecreated = entry.timecreated;
          _this.handler = new AddonModGlossaryOnlineFormHandler(_this, entry);
        } else {
          _this.handler = new AddonModGlossaryNewFormHandler(_this);
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_9__.CoreNavigator.back();
        return;
      }
      _this.fetchData();
    })();
  }
  /**
   * Fetch required data.
   *
   * @returns Promise resolved when done.
   */
  fetchData() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this2.glossary = yield _services_glossary__WEBPACK_IMPORTED_MODULE_17__.AddonModGlossary.getGlossary(_this2.courseId, _this2.cmId);
        yield _this2.handler.loadData(_this2.glossary);
        _this2.loaded = true;
        if (_this2.handler instanceof AddonModGlossaryOfflineFormHandler) {
          return;
        }
        _services_analytics__WEBPACK_IMPORTED_MODULE_20__.CoreAnalytics.logEvent({
          type: _services_analytics__WEBPACK_IMPORTED_MODULE_20__.CoreAnalyticsEventType.VIEW_ITEM,
          ws: 'mod_glossary_get_glossaries_by_courses',
          name: _this2.glossary.name,
          data: {
            id: _this2.glossary.id,
            category: 'glossary'
          },
          url: '/mod/glossary/edit.php' + (_this2.entry ? `?cmid=${_this2.cmId}&id=${_this2.entry.id}` : '')
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_14__.Translate.instant('addon.mod_glossary.errorloadingglossary')
        });
        _services_navigator__WEBPACK_IMPORTED_MODULE_9__.CoreNavigator.back();
      }
    })();
  }
  /**
   * Reset the form data.
   */
  resetForm() {
    this.originalData = undefined;
    this.data.concept = '';
    this.data.definition = '';
    this.data.timecreated = 0;
    this.data.categories = [];
    this.data.aliases = '';
    this.data.usedynalink = false;
    this.data.casesensitive = false;
    this.data.fullmatch = false;
    this.data.attachments.length = 0; // Empty the array.
    this.definitionControl.setValue('');
  }
  /**
   * Definition changed.
   *
   * @param text The new text.
   */
  onDefinitionChange(text) {
    this.data.definition = text ?? '';
  }
  /**
   * Check if we can leave the page or not.
   *
   * @returns Resolved if we can leave it, rejected if not.
   */
  canLeave() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this3.saved) {
        return true;
      }
      if (_this3.hasDataChanged()) {
        // Show confirmation if some data has been modified.
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.confirmLeaveWithChanges();
      }
      // Delete the local files from the tmp folder.
      _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.clearTmpFiles(_this3.data.attachments);
      _static_form__WEBPACK_IMPORTED_MODULE_16__.CoreForms.triggerFormCancelledEvent(_this3.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_11__.CoreSites.getCurrentSiteId());
      return true;
    })();
  }
  /**
   * Save the entry.
   */
  save() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.data.concept || !_this4.data.definition) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_14__.Translate.instant('addon.mod_glossary.fillfields'));
        return;
      }
      if (!_this4.glossary) {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_22__.CoreLoadings.show('core.sending', true);
      try {
        const savedOnline = yield _this4.handler.save(_this4.glossary);
        _this4.saved = true;
        _static_form__WEBPACK_IMPORTED_MODULE_16__.CoreForms.triggerFormSubmittedEvent(_this4.formElement(), savedOnline, _services_sites__WEBPACK_IMPORTED_MODULE_11__.CoreSites.getCurrentSiteId());
        _services_navigator__WEBPACK_IMPORTED_MODULE_9__.CoreNavigator.back();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_14__.Translate.instant('addon.mod_glossary.cannoteditentry')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Check if the form data has changed.
   *
   * @returns True if data has changed, false otherwise.
   */
  hasDataChanged() {
    if (!this.originalData || this.originalData.concept === undefined) {
      // There is no original data.
      return !!(this.data.definition || this.data.concept || this.data.attachments.length > 0);
    }
    if (this.originalData.definition != this.data.definition || this.originalData.concept != this.data.concept) {
      return true;
    }
    return _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.areFileListDifferent(this.data.attachments, this.originalData.attachments);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModGlossaryEditPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModGlossaryEditPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵdefineComponent"]({
    type: AddonModGlossaryEditPage,
    selectors: [["page-addon-mod-glossary-edit"]],
    viewQuery: function AddonModGlossaryEditPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵqueryAdvance"]();
      }
    },
    decls: 10,
    vars: 6,
    consts: [["editFormEl", ""], ["slot", "start"], [3, "text"], [3, "hideUntil"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["labelPlacement", "stacked", "type", "text", "name", "concept", 3, "ngModelChange", "placeholder", "ngModel", "label"], ["position", "stacked"], ["name", "addon_mod_glossary_edit", "contextLevel", "module", "elementId", "definition_editor", 3, "contentChanged", "control", "placeholder", "component", "componentId", "autoSave", "contextInstanceId", "draftExtraParams"], ["lines", "none"], [3, "files", "component", "componentId", "allowOffline", "courseId", "title"], ["expand", "block", 1, "ion-margin", 3, "click", "disabled"], ["labelPlacement", "stacked", "interface", "action-sheet", "name", "categories", 3, "ngModelChange", "ngModel", "multiple", "placeholder", "cancelText", "interfaceOptions", "label"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], ["labelPlacement", "stacked", "rows", "1", "name", "aliases", 3, "ngModelChange", "ngModel", "core-auto-rows", "label"], [1, "ion-text-wrap"], ["name", "usedynalink", 3, "ngModelChange", "ngModel"], ["name", "casesensitive", 3, "ngModelChange", "disabled", "ngModel"], ["name", "fullmatch", 3, "ngModelChange", "disabled", "ngModel"]],
    template: function AddonModGlossaryEditPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵconditionalCreate"](6, AddonModGlossaryEditPage_Conditional_6_Template, 2, 3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementStart"](7, "ion-content")(8, "core-loading", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵconditionalCreate"](9, AddonModGlossaryEditPage_Conditional_9_Template, 20, 34, "form");
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵpipeBind1"](4, 4, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵconditional"](ctx.glossary ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_26__["ɵɵconditional"](ctx.glossary ? 9 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_25__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_27__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonTextarea, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.TextValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonBackButton, _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_29__.CoreAttachmentsComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_30__.CoreLoadingComponent, _core_directives_auto_rows__WEBPACK_IMPORTED_MODULE_31__.CoreAutoRowsDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_32__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_33__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_34__.CoreUpdateNonReactiveAttributesDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_24__.CoreEditorRichTextEditorComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_35__.TranslatePipe],
    encapsulation: 2
  })))();
}
/**
 * Helper to manage form data.
 */
_staticBlock();
class AddonModGlossaryFormHandler {
  constructor(page) {
    this.page = page;
  }
  /**
   * Load form categories.
   *
   * @param glossary Glossary.
   */
  loadCategories(glossary) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this5.page.categories = yield _services_glossary__WEBPACK_IMPORTED_MODULE_17__.AddonModGlossary.getAllCategories(glossary.id, {
        cmId: _this5.page.cmId
      });
    })();
  }
  /**
   * Upload attachments online.
   *
   * @param glossary Glossary.
   * @returns Uploaded attachments item id, undefined if nothing to upload or change.
   */
  uploadAttachments(glossary) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = _this6.page.data;
      const itemId = yield _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.uploadOrReuploadFiles(data.attachments, _constants__WEBPACK_IMPORTED_MODULE_21__.ADDON_MOD_GLOSSARY_COMPONENT_LEGACY, glossary.id);
      return itemId;
    })();
  }
  /**
   * Store attachments offline.
   *
   * @param glossary Glossary.
   * @param timecreated Entry time created.
   * @returns Storage result.
   */
  storeAttachments(glossary, timecreated) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = _this7.page.data;
      const result = yield _services_glossary_helper__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossaryHelper.storeFiles(glossary.id, data.concept, timecreated, data.attachments);
      return result;
    })();
  }
  /**
   * Make sure that the new entry won't create any duplicates.
   *
   * @param glossary Glossary.
   */
  checkDuplicates(glossary) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (glossary.allowduplicatedentries) {
        return;
      }
      const data = _this8.page.data;
      const isUsed = yield _services_glossary__WEBPACK_IMPORTED_MODULE_17__.AddonModGlossary.isConceptUsed(glossary.id, data.concept, {
        timeCreated: data.timecreated,
        cmId: _this8.page.cmId
      });
      if (isUsed) {
        // There's a entry with same name, reject with error message.
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_14__.Translate.instant('addon.mod_glossary.errconceptalreadyexists'));
      }
    })();
  }
  /**
   * Get additional options to save an entry.
   *
   * @param glossary Glossary.
   * @returns Options.
   */
  getSaveOptions(glossary) {
    const data = this.page.data;
    const options = {};
    if (this.page.showAliases) {
      options.aliases = data.aliases;
    }
    if (this.page.categories.length > 0) {
      options.categories = data.categories.join(',');
    }
    if (glossary.usedynalink) {
      options.usedynalink = data.usedynalink ? 1 : 0;
      if (data.usedynalink) {
        options.casesensitive = data.casesensitive ? 1 : 0;
        options.fullmatch = data.fullmatch ? 1 : 0;
      }
    }
    return options;
  }
}
/**
 * Helper to manage the form data for an offline entry.
 */
class AddonModGlossaryOfflineFormHandler extends AddonModGlossaryFormHandler {
  constructor(page, timecreated) {
    super(page);
    this.timecreated = timecreated;
  }
  /**
   * @inheritdoc
   */
  loadData(glossary) {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = _this9.page.data;
      const entry = yield _services_glossary_offline__WEBPACK_IMPORTED_MODULE_19__.AddonModGlossaryOffline.getOfflineEntry(glossary.id, _this9.timecreated);
      data.concept = entry.concept || '';
      data.definition = entry.definition || '';
      data.timecreated = entry.timecreated;
      if (entry.options) {
        data.categories = (entry.options.categories?.split(',') ?? []).map(id => Number(id));
        data.aliases = entry.options.aliases ?? '';
        data.usedynalink = !!entry.options.usedynalink;
        if (data.usedynalink) {
          data.casesensitive = !!entry.options.casesensitive;
          data.fullmatch = !!entry.options.fullmatch;
        }
      }
      // Treat offline attachments if any.
      if (entry.attachments?.offline) {
        data.attachments = yield _services_glossary_helper__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossaryHelper.getStoredFiles(glossary.id, entry.concept, entry.timecreated);
      }
      _this9.page.originalData = {
        concept: data.concept,
        definition: data.definition,
        attachments: data.attachments.slice(),
        timecreated: data.timecreated,
        categories: data.categories.slice(),
        aliases: data.aliases,
        usedynalink: data.usedynalink,
        casesensitive: data.casesensitive,
        fullmatch: data.fullmatch
      };
      _this9.page.definitionControl.setValue(data.definition);
      yield _this9.loadCategories(glossary);
    })();
  }
  /**
   * @inheritdoc
   */
  save(glossary) {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const originalData = _this0.page.data;
      const data = _this0.page.data;
      // Upload attachments first if any.
      let offlineAttachments = undefined;
      if (data.attachments.length) {
        offlineAttachments = yield _this0.storeAttachments(glossary, data.timecreated);
      }
      if (originalData.concept !== data.concept) {
        yield _services_glossary_helper__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossaryHelper.deleteStoredFiles(glossary.id, originalData.concept, data.timecreated);
      }
      // Save entry data.
      yield _this0.updateOfflineEntry(glossary, offlineAttachments);
      // Delete the local files from the tmp folder.
      _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.clearTmpFiles(data.attachments);
      return false;
    })();
  }
  /**
   * Update an offline entry.
   *
   * @param glossary Glossary.
   * @param uploadedAttachments Uploaded attachments.
   */
  updateOfflineEntry(glossary, uploadedAttachments) {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const originalData = _this1.page.originalData;
      const data = _this1.page.data;
      const options = _this1.getSaveOptions(glossary);
      const definition = _static_text__WEBPACK_IMPORTED_MODULE_12__.CoreText.formatHtmlLines(data.definition);
      if (!originalData) {
        return;
      }
      yield _this1.checkDuplicates(glossary);
      yield _services_glossary_offline__WEBPACK_IMPORTED_MODULE_19__.AddonModGlossaryOffline.updateOfflineEntry({
        glossaryid: glossary.id,
        courseid: _this1.page.courseId,
        concept: originalData.concept,
        timecreated: originalData.timecreated
      }, data.concept, definition, options, uploadedAttachments);
    })();
  }
}
/**
 * Helper to manage the form data for creating a new entry.
 */
class AddonModGlossaryNewFormHandler extends AddonModGlossaryFormHandler {
  /**
   * @inheritdoc
   */
  loadData(glossary) {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this10.loadCategories(glossary);
    })();
  }
  /**
   * @inheritdoc
   */
  save(glossary) {
    var _this11 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = _this11.page.data;
      const timecreated = Date.now();
      // Upload attachments first if any.
      let onlineAttachments = undefined;
      let offlineAttachments = undefined;
      if (data.attachments.length) {
        try {
          onlineAttachments = yield _this11.uploadAttachments(glossary);
        } catch (error) {
          if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_13__.CoreWSError.isWebServiceError(error)) {
            throw error;
          }
          offlineAttachments = yield _this11.storeAttachments(glossary, timecreated);
        }
      }
      // Save entry data.
      const entryId = offlineAttachments ? yield _this11.createOfflineEntry(glossary, timecreated, offlineAttachments) : yield _this11.createOnlineEntry(glossary, timecreated, onlineAttachments, !data.attachments.length);
      // Delete the local files from the tmp folder.
      _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.clearTmpFiles(data.attachments);
      if (entryId) {
        // Data sent to server, delete stored files (if any).
        _services_glossary_helper__WEBPACK_IMPORTED_MODULE_18__.AddonModGlossaryHelper.deleteStoredFiles(glossary.id, data.concept, timecreated);
        _static_events__WEBPACK_IMPORTED_MODULE_15__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_15__.CoreEvents.ACTIVITY_DATA_SENT, {
          module: 'glossary'
        });
      }
      return !!entryId;
    })();
  }
  /**
   * Create an offline entry.
   *
   * @param glossary Glossary.
   * @param timecreated Time created.
   * @param uploadedAttachments Uploaded attachments.
   */
  createOfflineEntry(glossary, timecreated, uploadedAttachments) {
    var _this12 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = _this12.page.data;
      const options = _this12.getSaveOptions(glossary);
      const definition = _static_text__WEBPACK_IMPORTED_MODULE_12__.CoreText.formatHtmlLines(data.definition);
      yield _this12.checkDuplicates(glossary);
      yield _services_glossary_offline__WEBPACK_IMPORTED_MODULE_19__.AddonModGlossaryOffline.addOfflineEntry(glossary.id, data.concept, definition, _this12.page.courseId, timecreated, options, uploadedAttachments, undefined, undefined);
    })();
  }
  /**
   * Create an online entry.
   *
   * @param glossary Glossary.
   * @param timecreated Time created.
   * @param uploadedAttachmentsId Id of the uploaded attachments.
   * @param allowOffline Allow falling back to creating the entry offline.
   * @returns Entry id.
   */
  createOnlineEntry(glossary, timecreated, uploadedAttachmentsId, allowOffline) {
    var _this13 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = _this13.page.data;
      const options = _this13.getSaveOptions(glossary);
      const definition = _static_text__WEBPACK_IMPORTED_MODULE_12__.CoreText.formatHtmlLines(data.definition);
      const entryId = yield _services_glossary__WEBPACK_IMPORTED_MODULE_17__.AddonModGlossary.addEntry(glossary.id, data.concept, definition, _this13.page.courseId, options, uploadedAttachmentsId, {
        timeCreated: timecreated,
        allowOffline: allowOffline,
        checkDuplicates: !glossary.allowduplicatedentries
      });
      return entryId;
    })();
  }
}
/**
 * Helper to manage the form data for an online entry.
 */
class AddonModGlossaryOnlineFormHandler extends AddonModGlossaryFormHandler {
  constructor(page, entry) {
    super(page);
    this.entry = entry;
  }
  /**
   * @inheritdoc
   */
  loadData() {
    var _this14 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = _this14.page.data;
      data.concept = _this14.entry.concept;
      data.definition = _services_file_helper__WEBPACK_IMPORTED_MODULE_8__.CoreFileHelper.replacePluginfileUrls(_this14.entry.definition, _this14.entry.definitioninlinefiles || []);
      data.timecreated = _this14.entry.timecreated;
      data.usedynalink = _this14.entry.usedynalink;
      if (data.usedynalink) {
        data.casesensitive = _this14.entry.casesensitive;
        data.fullmatch = _this14.entry.fullmatch;
      }
      data.attachments = (_this14.entry.attachments ?? []).slice();
      _this14.page.originalData = {
        concept: data.concept,
        definition: data.definition,
        attachments: data.attachments.slice(),
        timecreated: data.timecreated,
        categories: data.categories.slice(),
        aliases: data.aliases,
        usedynalink: data.usedynalink,
        casesensitive: data.casesensitive,
        fullmatch: data.fullmatch
      };
      _this14.page.definitionControl.setValue(data.definition);
      _this14.page.showAliases = false;
    })();
  }
  /**
   * @inheritdoc
   */
  save(glossary) {
    var _this15 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_services_network__WEBPACK_IMPORTED_MODULE_10__.CoreNetwork.isOnline()) {
        throw new _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_6__.CoreNetworkError();
      }
      const data = _this15.page.data;
      const options = _this15.getSaveOptions(glossary);
      const definition = _static_text__WEBPACK_IMPORTED_MODULE_12__.CoreText.formatHtmlLines(_services_file_helper__WEBPACK_IMPORTED_MODULE_8__.CoreFileHelper.restorePluginfileUrls(data.definition, _this15.entry.definitioninlinefiles || []));
      // Upload attachments, if any.
      const attachmentsId = yield _this15.uploadAttachments();
      // Save entry data.
      yield _services_glossary__WEBPACK_IMPORTED_MODULE_17__.AddonModGlossary.updateEntry(glossary.id, _this15.entry.id, data.concept, definition, options, attachmentsId);
      // Delete the local files from the tmp folder.
      _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.clearTmpFiles(data.attachments);
      _static_events__WEBPACK_IMPORTED_MODULE_15__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_15__.CoreEvents.ACTIVITY_DATA_SENT, {
        module: 'glossary'
      });
      return true;
    })();
  }
  /**
   * Upload attachments online.
   *
   * @returns Uploaded attachments item id, undefined if nothing to upload or change.
   */
  uploadAttachments() {
    var _this16 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = _this16.page.data;
      if (!_features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.areFileListDifferent(data.attachments, _this16.entry.attachments ?? [])) {
        return;
      }
      const {
        attachmentsid: attachmentsId
      } = yield _services_glossary__WEBPACK_IMPORTED_MODULE_17__.AddonModGlossary.prepareEntryForEdition(_this16.entry.id);
      const removedFiles = _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.getFilesToDelete(_this16.entry.attachments ?? [], data.attachments);
      if (removedFiles.length) {
        yield _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.deleteDraftFiles(attachmentsId, removedFiles);
      }
      yield _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_7__.CoreFileUploader.uploadFiles(attachmentsId, data.attachments);
      return attachmentsId;
    })();
  }
}

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_glossary_pages_edit_edit_ts.js.map