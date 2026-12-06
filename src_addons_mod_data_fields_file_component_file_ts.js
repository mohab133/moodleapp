"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_fields_file_component_file_ts"],{

/***/ 85473
/*!***********************************************************!*\
  !*** ./src/addons/mod/data/fields/file/component/file.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataFieldFileComponent: () => (/* binding */ AddonModDataFieldFileComponent)
/* harmony export */ });
/* harmony import */ var _addons_mod_data_classes_base_field_plugin_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @addons/mod/data/classes/base-field-plugin-component */ 10093);
/* harmony import */ var _services_file_session__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/file-session */ 24942);
/* harmony import */ var _addons_mod_data_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/mod/data/constants */ 95209);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../../core/components/attachments/attachments */ 95638);
/* harmony import */ var _core_components_files_files__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../../core/components/files/files */ 31498);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
var _staticBlock;











function AddonModDataFieldFileComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "core-input-errors", 2);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("errorText", ctx_r0.error);
  }
}
function AddonModDataFieldFileComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "core-attachments", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](2, AddonModDataFieldFileComponent_Conditional_0_Conditional_2_Template, 1, 1, "core-input-errors", 2);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("files", ctx_r0.files)("maxSize", ctx_r0.maxSizeBytes)("component", ctx_r0.component)("componentId", ctx_r0.componentId)("allowOffline", true)("courseId", ctx_r0.database == null ? null : ctx_r0.database.course)("required", ctx_r0.field.required)("title", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](1, 9, "addon.mod_data_fields_file.fieldtypelabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](ctx_r0.error ? 2 : -1);
  }
}
function AddonModDataFieldFileComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "ion-input", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx_r0.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formControlName", "f_" + ctx_r0.field.id)("placeholder", ctx_r0.field.name);
  }
}
function AddonModDataFieldFileComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "core-files", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("files", ctx_r0.files)("component", ctx_r0.component)("componentId", ctx_r0.componentId)("alwaysDownload", true);
  }
}
/**
 * Component to render data file field.
 */
class AddonModDataFieldFileComponent extends _addons_mod_data_classes_base_field_plugin_component__WEBPACK_IMPORTED_MODULE_0__.AddonModDataFieldPluginBaseComponent {
  constructor() {
    super(...arguments);
    this.files = [];
  }
  /**
   * Get the files from the input value.
   *
   * @param value Input value.
   * @returns List of files.
   */
  getFiles(value) {
    let files = value?.files || [];
    // Reduce to first element.
    if (files.length > 0) {
      files = [files[0]];
    }
    return files;
  }
  /**
   * @inheritdoc
   */
  init() {
    if (this.searchMode) {
      this.addControl(`f_${this.field.id}`);
      return;
    }
    this.component = _addons_mod_data_constants__WEBPACK_IMPORTED_MODULE_2__.ADDON_MOD_DATA_COMPONENT_LEGACY;
    this.componentId = this.database.coursemodule;
    this.updateValue(this.value);
    if (this.editMode) {
      this.maxSizeBytes = parseInt(this.field.param3, 10);
      _services_file_session__WEBPACK_IMPORTED_MODULE_1__.CoreFileSession.setFiles(this.component, `${this.database.id}_${this.field.id}`, this.files);
    }
  }
  /**
   * @inheritdoc
   */
  updateValue(value) {
    this.value = value;
    this.files = this.getFiles(value);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModDataFieldFileComponent_BaseFactory;
    return function AddonModDataFieldFileComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModDataFieldFileComponent_BaseFactory || (ɵAddonModDataFieldFileComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](AddonModDataFieldFileComponent)))(__ngFactoryType__ || AddonModDataFieldFileComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: AddonModDataFieldFileComponent,
    selectors: [["addon-mod-data-field-file"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵInheritDefinitionFeature"]],
    decls: 3,
    vars: 3,
    consts: [[3, "formGroup"], ["maxSubmissions", "1", 3, "files", "maxSize", "component", "componentId", "allowOffline", "courseId", "required", "title"], [3, "errorText"], ["type", "text", 3, "formControlName", "placeholder"], [3, "files", "component", "componentId", "alwaysDownload"]],
    template: function AddonModDataFieldFileComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](0, AddonModDataFieldFileComponent_Conditional_0_Template, 3, 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](1, AddonModDataFieldFileComponent_Conditional_1_Template, 2, 3, "ng-container", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](2, AddonModDataFieldFileComponent_Conditional_2_Template, 2, 4, "div");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](ctx.editMode && ctx.form ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](ctx.searchMode && ctx.form ? 1 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](ctx.displayMode ? 2 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_3__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.TextValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControlName, _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_7__.CoreAttachmentsComponent, _core_components_files_files__WEBPACK_IMPORTED_MODULE_8__.CoreFilesComponent, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_9__.CoreInputErrorsComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_fields_file_component_file_ts.js.map