"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_settings_pages_general_general_ts"],{

/***/ 64502
/*!*****************************************************!*\
  !*** ./src/core/features/editor/services/editor.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreEditorService: () => (/* binding */ CoreEditorService),
/* harmony export */   CoreEditorServiceProvider: () => (/* binding */ CoreEditorServiceProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;


/**
 * Service with features regarding the rich text editor.
 */
class CoreEditorServiceProvider {
  /**
   * Returns the component of the editor implementation.
   *
   * @returns Promise that resolves with the component class.
   */
  getEditorComponentClass() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const module = yield __webpack_require__.e(/*! import() */ "src_core_features_editor_components_classic-editor_classic-editor_ts").then(__webpack_require__.bind(__webpack_require__, /*! @/core/features/editor/components/classic-editor/classic-editor */ 52462));
      return module.CoreEditorClassicEditorComponent;
    })();
  }
  /**
   * Returns the information to include in the licenses page of the app settings.
   *
   * @returns Promise that resolves with the license information.
   */
  getLicenseInformation() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return [];
    })();
  }
  /**
   * Returns the component to include in the general page of the app settings.
   *
   * @returns Promise that resolves with the component class or undefined.
   */
  getSettingsComponentClass() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return undefined;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreEditorServiceProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreEditorServiceProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: CoreEditorServiceProvider,
    factory: CoreEditorServiceProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreEditorService = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(CoreEditorServiceProvider);

/***/ },

/***/ 1026
/*!*************************************************************!*\
  !*** ./src/core/features/settings/pages/general/general.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSettingsGeneralPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _services_config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/config */ 98755);
/* harmony import */ var _services_lang__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/lang */ 72881);
/* harmony import */ var _services_settings_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/settings-helper */ 87455);
/* harmony import */ var _static_iframe__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/iframe */ 24103);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _features_native_services_native__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @features/native/services/native */ 246);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_editor_services_editor__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @features/editor/services/editor */ 64502);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
  header: a0
});
function CoreSettingsGeneralPage_ion_select_option_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "ion-select-option", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const entry_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("value", entry_r1.code);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](entry_r1.name);
  }
}
function CoreSettingsGeneralPage_ion_segment_button_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "ion-segment-button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵlistener"]("click", function CoreSettingsGeneralPage_ion_segment_button_25_Template_ion_segment_button_click_0_listener($event) {
      const zoomLevel_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.zoomLevelChanged($event, zoomLevel_r3.value));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const zoomLevel_r3 = ctx.$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵstyleProp"]("font-size", zoomLevel_r3.style, "px");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("value", zoomLevel_r3.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](3, 6, "core.settings.fontsizecharacter"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵstyleProp"]("font-size", ctx_r3.zoomLevels[ctx_r3.zoomLevels.length - 1].style, "px");
  }
}
function CoreSettingsGeneralPage_Conditional_31_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](2, 1, "core.settings.forcedsetting"));
  }
}
function CoreSettingsGeneralPage_Conditional_31_ion_select_option_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "ion-select-option", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const scheme_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("value", scheme_r6);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](2, 2, "core.settings.colorscheme-" + scheme_r6));
  }
}
function CoreSettingsGeneralPage_Conditional_31_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label", 3)(2, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](4, 1, "core.settings.colorscheme-system-notice"));
  }
}
function CoreSettingsGeneralPage_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "ion-item", 16)(1, "ion-select", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsGeneralPage_Conditional_31_Template_ion_select_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayBindingSet"](ctx_r3.selectedScheme, $event) || (ctx_r3.selectedScheme = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵlistener"]("ionChange", function CoreSettingsGeneralPage_Conditional_31_Template_ion_select_ionChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.colorSchemeChanged($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](4, "div", 18)(5, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditionalCreate"](8, CoreSettingsGeneralPage_Conditional_31_Conditional_8_Template, 3, 3, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtemplate"](9, CoreSettingsGeneralPage_Conditional_31_ion_select_option_9_Template, 3, 4, "ion-select-option", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditionalCreate"](10, CoreSettingsGeneralPage_Conditional_31_Conditional_10_Template, 5, 3, "ion-item", 13);
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayProperty"]("ngModel", ctx_r3.selectedScheme);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](2, 8, "core.cancel"))("disabled", ctx_r3.colorSchemeDisabled)("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpureFunction1"](14, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](3, 10, "core.settings.colorscheme")));
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](7, 12, "core.settings.colorscheme"));
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditional"](ctx_r3.colorSchemeDisabled ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("ngForOf", ctx_r3.colorSchemes);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditional"](ctx_r3.selectedScheme === "system" && ctx_r3.isAndroid ? 10 : -1);
  }
}
function CoreSettingsGeneralPage_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label")(2, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](5, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](8, "ion-button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵlistener"]("click", function CoreSettingsGeneralPage_Conditional_33_Template_ion_button_click_8_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r7);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.openNativeSettings($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](4, 3, "core.settings.ioscookies"));
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](7, 5, "core.settings.ioscookiesdescription"));
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](10, 7, "core.opensettings"), " ");
  }
}
function CoreSettingsGeneralPage_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](5, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](8, "ion-toggle", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsGeneralPage_Conditional_42_Template_ion_toggle_ngModelChange_8_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r8);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayBindingSet"](ctx_r3.analyticsEnabled, $event) || (ctx_r3.analyticsEnabled = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵlistener"]("ionChange", function CoreSettingsGeneralPage_Conditional_42_Template_ion_toggle_ionChange_8_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r8);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.analyticsEnabledChanged($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](4, 3, "core.settings.enableanalytics"));
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](7, 5, "core.settings.enableanalyticsdescription"));
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayProperty"]("ngModel", ctx_r3.analyticsEnabled);
  }
}
/**
 * Page that displays the general settings.
 */
class CoreSettingsGeneralPage {
  constructor() {
    this.languages = [];
    this.selectedLanguage = '';
    this.zoomLevels = [];
    this.selectedZoomLevel = "none" /* CoreZoomLevel.NONE */;
    this.pinchToZoom = false;
    this.debugDisplay = false;
    this.analyticsAvailable = false;
    this.analyticsSettingVisible = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "analyticsSettingVisible"
    }] : []));
    this.analyticsEnabled = false;
    this.colorSchemes = [];
    this.selectedScheme = "light" /* CoreColorScheme.LIGHT */;
    this.colorSchemeDisabled = false;
    this.isAndroid = false;
    this.displayIframeHelp = false;
    this.asyncInit();
  }
  /**
   * Async part of the constructor.
   */
  asyncInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get the supported languages.
      const languages = _core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.CONFIG.languages;
      for (const code in languages) {
        _this.languages.push({
          code: code,
          name: languages[code]
        });
      }
      // Sort them by name.
      _this.languages.sort((a, b) => a.name.localeCompare(b.name));
      _this.selectedLanguage = yield _services_lang__WEBPACK_IMPORTED_MODULE_4__.CoreLang.getCurrentLanguage();
      // Configure color schemes.
      if (!_core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.CONFIG.forceColorScheme) {
        _this.colorSchemeDisabled = _services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.isColorSchemeDisabledInSite();
        if (_this.colorSchemeDisabled) {
          _this.colorSchemes.push("light" /* CoreColorScheme.LIGHT */);
          _this.selectedScheme = _this.colorSchemes[0];
        } else {
          _this.isAndroid = _services_platform__WEBPACK_IMPORTED_MODULE_11__.CorePlatform.isAndroid();
          _this.colorSchemes = _services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.getAllowedColorSchemes();
          _this.selectedScheme = yield _services_config__WEBPACK_IMPORTED_MODULE_3__.CoreConfig.get(_core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConfigSettingKey.COLOR_SCHEME, "light" /* CoreColorScheme.LIGHT */);
        }
      }
      _this.selectedZoomLevel = yield _services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.getZoomLevel();
      _this.zoomLevels = Object.keys(_core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.CONFIG.zoomlevels).map(value => ({
        value,
        // Absolute pixel size based on 1.4rem body text when this size is selected.
        style: Math.round(_core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.CONFIG.zoomlevels[value] * 16 / 100),
        selected: value === _this.selectedZoomLevel
      }));
      _this.pinchToZoom = yield _services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.getPinchToZoom();
      _this.editorSettingsComponentClass = yield _features_editor_services_editor__WEBPACK_IMPORTED_MODULE_16__.CoreEditorService.getSettingsComponentClass();
      _this.debugDisplay = yield _services_config__WEBPACK_IMPORTED_MODULE_3__.CoreConfig.get(_core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConfigSettingKey.DEBUG_DISPLAY, false);
      _this.analyticsAvailable = yield _services_analytics__WEBPACK_IMPORTED_MODULE_12__.CoreAnalytics.isAnalyticsAvailable();
      _this.analyticsSettingVisible.set(_this.analyticsAvailable && (_services_analytics__WEBPACK_IMPORTED_MODULE_12__.CoreAnalytics.enabledByDefault() || _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.isLoggedIn()));
      if (_this.analyticsSettingVisible()) {
        _this.analyticsEnabled = yield _services_analytics__WEBPACK_IMPORTED_MODULE_12__.CoreAnalytics.isAnalyticsEnabled();
      }
      _this.displayIframeHelp = _static_iframe__WEBPACK_IMPORTED_MODULE_6__.CoreIframe.shouldDisplayHelp();
    })();
  }
  /**
   * Called when a new language is selected.
   *
   * @param ev Event
   */
  languageChanged(ev) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      ev.stopPropagation();
      ev.preventDefault();
      const previousLanguage = yield _services_lang__WEBPACK_IMPORTED_MODULE_4__.CoreLang.getCurrentLanguage();
      if (_this2.selectedLanguage === previousLanguage) {
        // Prevent opening again.
        return;
      }
      const previousLanguageCancel = _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.cancel');
      try {
        yield _services_lang__WEBPACK_IMPORTED_MODULE_4__.CoreLang.changeCurrentLanguage(_this2.selectedLanguage);
      } finally {
        const langName = _this2.languages.find(lang => lang.code === _this2.selectedLanguage)?.name;
        const buttons = [{
          text: previousLanguageCancel,
          role: 'cancel',
          handler: () => {
            clearTimeout(timeout);
            _this2.selectedLanguage = previousLanguage;
            _services_lang__WEBPACK_IMPORTED_MODULE_4__.CoreLang.changeCurrentLanguage(_this2.selectedLanguage);
          }
        }, {
          text: _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.settings.changelanguage', {
            $a: langName
          }),
          cssClass: 'timed-button',
          handler: () => {
            clearTimeout(timeout);
            _this2.applyLanguageAndRestart();
          }
        }];
        const alert = yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.show({
          message: _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.settings.changelanguagealert'),
          buttons
        });
        const timeout = window.setTimeout(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
          yield alert.dismiss();
          _this2.applyLanguageAndRestart();
        }), 10000);
      }
    })();
  }
  /**
   * Apply language changes and restart the app.
   *
   * IMPORTANT NOTE: If for any reason we decide to remove this method,
   * we'll need to listen to lang change on Slides to change direction.
   */
  applyLanguageAndRestart() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Invalidate cache for all sites to get the content in the right language.
      const sites = yield _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getSitesInstances();
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__.CorePromiseUtils.ignoreErrors(Promise.all(sites.map(site => site.invalidateWsCache())));
      _services_navigator__WEBPACK_IMPORTED_MODULE_10__.CoreNavigator.navigate('/reload', {
        reset: true
      });
    })();
  }
  /**
   * Called when a new zoom level is selected.
   *
   * @param ev Event
   * @param value New value
   */
  zoomLevelChanged(ev, value) {
    ev.stopPropagation();
    ev.preventDefault();
    this.selectedZoomLevel = value;
    this.zoomLevels = this.zoomLevels.map(fontSize => {
      fontSize.selected = fontSize.value === this.selectedZoomLevel;
      return fontSize;
    });
    _services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.applyZoomLevel(this.selectedZoomLevel);
    _services_config__WEBPACK_IMPORTED_MODULE_3__.CoreConfig.set(_core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConfigSettingKey.ZOOM_LEVEL, this.selectedZoomLevel);
  }
  /**
   * Called when pinch-to-zoom is enabled or disabled.
   *
   * @param ev Event
   */
  pinchToZoomChanged(ev) {
    ev.stopPropagation();
    ev.preventDefault();
    _services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.applyPinchToZoom(this.pinchToZoom);
    _services_config__WEBPACK_IMPORTED_MODULE_3__.CoreConfig.set(_core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConfigSettingKey.PINCH_TO_ZOOM, this.pinchToZoom ? 1 : 0);
  }
  /**
   * Called when a new color scheme is selected.
   *
   * @param ev Event
   */
  colorSchemeChanged(ev) {
    ev.stopPropagation();
    ev.preventDefault();
    _services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.setColorScheme(this.selectedScheme);
    _services_config__WEBPACK_IMPORTED_MODULE_3__.CoreConfig.set(_core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConfigSettingKey.COLOR_SCHEME, this.selectedScheme);
  }
  /**
   * Called when the debug display setting is enabled or disabled.
   *
   * @param ev Event
   */
  debugDisplayChanged(ev) {
    ev.stopPropagation();
    ev.preventDefault();
    _services_config__WEBPACK_IMPORTED_MODULE_3__.CoreConfig.set(_core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConfigSettingKey.DEBUG_DISPLAY, this.debugDisplay ? 1 : 0);
    _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.setDebugDisplay(this.debugDisplay);
  }
  /**
   * Called when the analytics setting is enabled or disabled.
   *
   * @param ev Event
   */
  analyticsEnabledChanged(ev) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      ev.stopPropagation();
      ev.preventDefault();
      yield _services_analytics__WEBPACK_IMPORTED_MODULE_12__.CoreAnalytics.enableAnalytics(_this3.analyticsEnabled, true);
    })();
  }
  /**
   * Open native settings.
   *
   * @param ev Event
   */
  openNativeSettings(ev) {
    ev.stopPropagation();
    ev.preventDefault();
    _features_native_services_native__WEBPACK_IMPORTED_MODULE_13__.CoreNative.plugin('diagnostic')?.switchToSettings();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSettingsGeneralPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSettingsGeneralPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵdefineComponent"]({
    type: CoreSettingsGeneralPage,
    selectors: [["page-core-app-settings-general"]],
    decls: 43,
    vars: 39,
    consts: [["slot", "start"], [3, "text"], [1, "list-item-limited-width"], [1, "ion-text-wrap"], ["interface", "action-sheet", 3, "ngModelChange", "ionChange", "ngModel", "cancelText", "interfaceOptions"], ["slot", "label", 1, "item-heading", "ion-text-wrap"], [3, "value", 4, "ngFor", "ngForOf"], ["lines", "none", 1, "ion-text-wrap", "core-settings-general-font-size", "item-interactive"], [1, "item-heading", "ion-text-wrap"], ["color", "primary", 3, "ngModelChange", "ngModel"], [3, "value", "font-size", "click", 4, "ngFor", "ngForOf"], [3, "ngModelChange", "ionChange", "ngModel"], [3, "component"], ["lines", "none"], [3, "value"], [3, "click", "value"], [1, "ion-text-wrap", "core-settings-general-color-scheme"], ["interface", "action-sheet", 3, "ngModelChange", "ionChange", "ngModel", "cancelText", "disabled", "interfaceOptions"], ["slot", "label"], [1, "text-danger"], ["expand", "block", 3, "click"], ["slot", "end", 3, "ngModelChange", "ionChange", "ngModel"]],
    template: function CoreSettingsGeneralPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](9, "ion-content")(10, "ion-list", 2)(11, "ion-item", 3)(12, "ion-select", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsGeneralPage_Template_ion_select_ngModelChange_12_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayBindingSet"](ctx.selectedLanguage, $event) || (ctx.selectedLanguage = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵlistener"]("ionChange", function CoreSettingsGeneralPage_Template_ion_select_ionChange_12_listener($event) {
          return ctx.languageChanged($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](15, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](16);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](17, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtemplate"](18, CoreSettingsGeneralPage_ion_select_option_18_Template, 2, 2, "ion-select-option", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](19, "ion-item", 7)(20, "ion-label")(21, "p", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](22);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](23, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](24, "ion-segment", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsGeneralPage_Template_ion_segment_ngModelChange_24_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayBindingSet"](ctx.selectedZoomLevel, $event) || (ctx.selectedZoomLevel = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtemplate"](25, CoreSettingsGeneralPage_ion_segment_button_25_Template, 5, 8, "ion-segment-button", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](26, "ion-item")(27, "ion-toggle", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsGeneralPage_Template_ion_toggle_ngModelChange_27_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayBindingSet"](ctx.pinchToZoom, $event) || (ctx.pinchToZoom = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵlistener"]("ionChange", function CoreSettingsGeneralPage_Template_ion_toggle_ionChange_27_listener($event) {
          return ctx.pinchToZoomChanged($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](28, "p", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](29);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](30, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditionalCreate"](31, CoreSettingsGeneralPage_Conditional_31_Template, 11, 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](32, "core-dynamic-component", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditionalCreate"](33, CoreSettingsGeneralPage_Conditional_33_Template, 11, 9, "ion-item", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](34, "ion-item")(35, "ion-toggle", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsGeneralPage_Template_ion_toggle_ngModelChange_35_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayBindingSet"](ctx.debugDisplay, $event) || (ctx.debugDisplay = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵlistener"]("ionChange", function CoreSettingsGeneralPage_Template_ion_toggle_ionChange_35_listener($event) {
          return ctx.debugDisplayChanged($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](36, "p", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](37);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](38, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](39, "p", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](40);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipe"](41, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditionalCreate"](42, CoreSettingsGeneralPage_Conditional_42_Template, 9, 7, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](4, 19, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](8, 21, "core.settings.general"));
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayProperty"]("ngModel", ctx.selectedLanguage);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](13, 23, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpureFunction1"](37, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](14, 25, "core.settings.language")));
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](17, 27, "core.settings.language"));
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("ngForOf", ctx.languages);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](23, 29, "core.settings.fontsize"));
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayProperty"]("ngModel", ctx.selectedZoomLevel);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("ngForOf", ctx.zoomLevels);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayProperty"]("ngModel", ctx.pinchToZoom);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](30, 31, "core.settings.enablepinchtozoom"));
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditional"](ctx.colorSchemes.length > 0 ? 31 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("component", ctx.editorSettingsComponentClass);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditional"](ctx.displayIframeHelp ? 33 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtwoWayProperty"]("ngModel", ctx.debugDisplay);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](38, 33, "core.settings.debugdisplay"));
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵpipeBind1"](41, 35, "core.settings.debugdisplaydescription"));
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditional"](ctx.analyticsSettingVisible() ? 42 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_15__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_18__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonSegment, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonSegmentButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonBackButton, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_21__.CoreDynamicComponent, _directives_content__WEBPACK_IMPORTED_MODULE_22__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_23__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .core-settings-general-font-size[_ngcontent-%COMP%]   ion-segment[_ngcontent-%COMP%] {\n  max-width: 250px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NldHRpbmdzL3BhZ2VzL2dlbmVyYWwvZ2VuZXJhbC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNJO0VBQ0ksZ0JBQUE7QUFBUiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICAuY29yZS1zZXR0aW5ncy1nZW5lcmFsLWZvbnQtc2l6ZSBpb24tc2VnbWVudCB7XG4gICAgICAgIG1heC13aWR0aDogMjUwcHg7XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_settings_pages_general_general_ts.js.map