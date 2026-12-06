"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_siteplugins_components_workshop-assessment-strategy_workshop-assessment-str-da5102"],{

/***/ 56232
/*!***************************************************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/workshop-assessment-strategy/workshop-assessment-strategy.ts ***!
  \***************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsWorkshopAssessmentStrategyComponent: () => (/* binding */ CoreSitePluginsWorkshopAssessmentStrategyComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _addons_mod_workshop_services_assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @addons/mod/workshop/services/assessment-strategy-delegate */ 65964);
/* harmony import */ var _addons_mod_workshop_workshop_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @addons/mod/workshop/workshop.module */ 35192);
/* harmony import */ var _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/compile/components/compile-html/compile-html */ 74978);
/* harmony import */ var _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/siteplugins/classes/compile-init-component */ 69075);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);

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







/**
 * Component that displays a workshop assessment strategy plugin created using a site plugin.
 */
class CoreSitePluginsWorkshopAssessmentStrategyComponent extends _features_siteplugins_classes_compile_init_component__WEBPACK_IMPORTED_MODULE_6__.CoreSitePluginsCompileInitComponent {
  constructor() {
    super(...arguments);
    this.edit = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Pass the input and output data to the component.
      _this.jsData.workshopId = _this.workshopId;
      _this.jsData.assessment = _this.assessment;
      _this.jsData.edit = _this.edit;
      _this.jsData.selectedValues = _this.selectedValues;
      _this.jsData.fieldErrors = _this.fieldErrors;
      _this.jsData.strategy = _this.strategy;
      _this.extraImports = yield (0,_addons_mod_workshop_workshop_module__WEBPACK_IMPORTED_MODULE_4__.getModWorkshopComponentModules)();
      _this.getHandlerData(_addons_mod_workshop_services_assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_3__.AddonWorkshopAssessmentStrategyDelegate.getHandlerName(_this.strategy));
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreSitePluginsWorkshopAssessmentStrategyComponent_BaseFactory;
    return function CoreSitePluginsWorkshopAssessmentStrategyComponent_Factory(__ngFactoryType__) {
      return (ɵCoreSitePluginsWorkshopAssessmentStrategyComponent_BaseFactory || (ɵCoreSitePluginsWorkshopAssessmentStrategyComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetInheritedFactory"](CoreSitePluginsWorkshopAssessmentStrategyComponent)))(__ngFactoryType__ || CoreSitePluginsWorkshopAssessmentStrategyComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreSitePluginsWorkshopAssessmentStrategyComponent,
    selectors: [["core-siteplugins-workshop-assessment-strategy"]],
    inputs: {
      workshopId: "workshopId",
      assessment: "assessment",
      edit: [2, "edit", "edit", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_2__.toBoolean],
      selectedValues: "selectedValues",
      fieldErrors: "fieldErrors",
      strategy: "strategy",
      moduleId: "moduleId",
      courseId: "courseId"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 3,
    consts: [[3, "created", "text", "jsData", "extraImports"]],
    template: function CoreSitePluginsWorkshopAssessmentStrategyComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "core-compile-html", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("created", function CoreSitePluginsWorkshopAssessmentStrategyComponent_Template_core_compile_html_created_0_listener($event) {
          return ctx.componentCreated($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("text", ctx.content)("jsData", ctx.jsData)("extraImports", ctx.extraImports);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_5__.CoreCompileHtmlComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvd29ya3Nob3AtYXNzZXNzbWVudC1zdHJhdGVneS93b3Jrc2hvcC1hc3Nlc3NtZW50LXN0cmF0ZWd5LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLFFBQVEsaUJBQWlCLEVBQUUiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7IGRpc3BsYXk6IGNvbnRlbnRzOyB9Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_siteplugins_components_workshop-assessment-strategy_workshop-assessment-str-da5102.js.map